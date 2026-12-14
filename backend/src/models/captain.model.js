const mongoose = require("mongoose");
const authMethods = require("./authMethods");
const { image } = require("../config/cloudinary.config");

const captainSchema = new mongoose.Schema({
  fullname: {
    firstname: {
      type: String,
      required: true,
      minlength: [3, "Name must be at least 3 characters long"],
    },
    lastname: {
        type: String,
        minlength: [3, "Surname must be at least 3 characters long"],
    },
  },
  image: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true, 
    minlength: [13, "Email should contain at least 13 characters"],
    match: [/\S+@\S+\.\S+/, "Please enter a valid email"],
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  phone: { type: String, trim: true, maxlength: 25 },
  socketId: {
    type: String,
  },
  status:{
    type: String,
    enum: ["active", "inactive"],
    default: "active",
  },
  vehicle:{
    model: { type: String, trim: true, maxlength: 80 },
    color:{
      type: String,
      required: true,
      minlength: [3, "Color must be at least 3 characters long"],
    },
    plate:{
      type: String,
      required: true,
      minlength: [3, "Plate must be at least 3 characters long"],
    },
    capacity:{
      type: Number,
      required: true,
      min: [1, "Capacity must be at least 1"],
    },
    vehicleType:{
      type: String,
      required: true,
      enum: ["KUberAuto", "KUberGo", "Premier", "MOTO"],
  }
},
  location:{
    ltd: {
      type: Number,
    },
    lng: {
      type: Number,
    },
}
});

captainSchema.plugin(authMethods);

const captain = mongoose.model("Captain", captainSchema);

module.exports = captain;
