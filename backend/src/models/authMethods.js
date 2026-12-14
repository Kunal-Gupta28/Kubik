const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Token and password helpers shared by the user and captain schemas
module.exports = (schema) => {
  schema.methods.generateAuthToken = function () {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in the environment variables.");
    }

    return jwt.sign(
      { _id: this._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: "1d" } // Set token to expire in 1 day
    );
  };

  schema.methods.comparePassword = async function (inputPassword) {
    return await bcrypt.compare(inputPassword, this.password);
  };

  schema.statics.hashedPassword = async function (password) {
    return await bcrypt.hash(password, 10);
  };
};
