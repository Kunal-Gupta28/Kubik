const { setAuthCookie, clearAuthCookie } = require('../config/cookie.config');
const captainModel = require('../models/captain.model');
const captainService = require('../services/captain.service');
const blacklistTokenModel = require('../models/blacklistToken.model');

module.exports.registerCaptain = async (req, res, next) => {
    const { fullname, email, password, vehicle } = req.body;


    try {
        const isCaptainAlreadyExists = await captainModel.findOne({email});

        if(isCaptainAlreadyExists){
            return res.status(400).json({message:'captain already exists'});
        }
    
        const hashedPassword = await captainModel.hashedPassword(password);

        const captain = await captainService.createCaptain({
            firstname: fullname.firstname,
            lastname: fullname.lastname,
            email ,
            password: hashedPassword,
            color: vehicle.color,
            plate: vehicle.plate,
            capacity: vehicle.capacity,
            vehicleType: vehicle.vehicleType,
        });

        // Generate authentication token
        const token = captain.generateAuthToken();

        setAuthCookie(res, token);
        res.status(201).json({ captain });
    } catch (error) {

        next(error);
    }
};
 
module.exports.loginCaptain = async (req, res, next) => {
 
    const { email, password } = req.body;

    const captain = await captainModel.findOne({ email }).select('+password');

    if (!captain) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await captain.comparePassword(password);

    if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = captain.generateAuthToken();

    setAuthCookie(res, token);

    res.status(200).json({ captain });
}

module.exports.uploadImage = async (req, res) => {
    const file = req.file;
    const captainId = req.captain._id;

    if (!file) {
        return res.status(400).json({ message: 'No image file provided' });
    }
    
    try {
      const updatedCaptain = await captainService.updateProfileImage(captainId, file);
      if (!updatedCaptain) {
        return res.status(404).json({ message: 'Captain not found' });
      }
      res.json({ image: updatedCaptain.image });
    } catch (error) {
      console.error('Error uploading profile image:', error);
      res.status(500).json({ message: 'Failed to upload profile image' });
    }
  }

module.exports.getCaptainProfile = async (req, res, next) => {
    try {
        if (!req.captain) {
            return res.status(404).json({ message: 'Captain profile not found' });
        }
        res.status(200).json(req.captain);
    } catch (error) {
        next(error);
    }
};

module.exports.updatateProfile = async (req, res, next) => {
    try {
        const updates = {};
        for (const key of ["firstname", "lastname"]) {
            if (req.body.fullname?.[key] !== undefined) updates["fullname." + key] = req.body.fullname[key];
        }
        if (req.body.phone !== undefined) updates.phone = req.body.phone;
        for (const key of ["plate", "color", "capacity", "vehicleType", "model"]) {
            if (req.body.vehicle?.[key] !== undefined) updates["vehicle." + key] = req.body.vehicle[key];
        }
        const captain = await captainModel.findByIdAndUpdate(req.captain._id, { $set: updates }, {
            new: true, runValidators: true, select: "-password"
        });
        if (!captain) return res.status(404).json({ message: "Captain not found" });
        res.json(captain);
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ message: "Please check your profile details.", error: error.message });
        }
        next(error);
    }
};


module.exports.logoutCaptain = async (req, res, next) => {
    try {
        const { token } = req.cookies; // authCaptain already checked it
        await blacklistTokenModel.updateOne({ token }, { token }, { upsert: true });
        clearAuthCookie(res);
        res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {

        next(error);
    }
};
