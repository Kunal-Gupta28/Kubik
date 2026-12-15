const { setAuthCookie, clearAuthCookie } = require("../config/cookie.config");
const { register, login } = require("../services/user.service");
const blacklistTokenModel = require("../models/blacklistToken.model");

// register
module.exports.registerUser = async (req, res, next) => {
  const { fullname, email, password } = req.body;
  const user = await register(fullname, email, password);

    // Generate authentication token
    const token = user.generateAuthToken();

    setAuthCookie(res, token);
  res.status(201).json({ user });
};

// login logic
module.exports.loginUser = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await login(email, password);
  res.status(200).json({ user });
};

module.exports.getUserProfile = async (req, res, next) => {
  res.status(200).json(req.user);
};

module.exports.updateProfile = async (req, res, next) => {
  const { name, profilePicture } = req.body;
  const userId = req.user._id;
  try {
    const updatedUser = await userService.updateProfile({
      name,
      profilePicture,
      userId,
    });
    res
      .status(200)
      .json({ message: "Profile updated successfully", user: updatedUser });
  } catch (error) {
    console.error("Error updating user profile:", error);
    next(error);
  }
};

module.exports.logoutUser = async (req, res, next) => {
  const { token } = req.cookies;
  clearAuthCookie(res);
  try {
    if (token) {
      await blacklistTokenModel.updateOne(
        { token },
        { token },
        { upsert: true },
      );
    }
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    next(error);
  }
};

exports.uploadImage = async (req, res) => {
  const userId = req.user._id;
  const file = req.file;
  if (!file || !userId) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  try {
    const updateProfileImage = await userService.updateProfileImage(
      userId,
      file,
    );

    if (!updateProfileImage) {
      return res
        .status(400)
        .json({ message: "Failed to update profile image" });
    }

    res.status(200).json({
      message: "Image uploaded successfully",
      url: file.path,
      public_id: file.filename,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
