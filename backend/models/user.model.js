const mongoose = require("mongoose");
const authMethods = require("./authMethods");

const userSchema = new mongoose.Schema({
  fullname: {
    firstname: {
      type: String,
      required: true,
      minlength: [3, "Name must be at least 3 characters long"],
    },
    lastname: {
      type: String,
    },
  },
  image:{
    type:String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: [13, "Email should contain at least 13 characters"],
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  socketId: {
    type: String,
  },
});

userSchema.plugin(authMethods);

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;
