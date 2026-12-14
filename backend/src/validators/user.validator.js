const { body } = require("express-validator");

module.exports.register = [
  body("email").isEmail().withMessage("Invalid Email"),
  body("fullname.firstname").isLength({ min: 3 }).withMessage("First name atleast 3 characters long"),
  body("password").isLength({ min: 6 }).withMessage("Password must be 6 characters long"),
];

module.exports.login = [
  body("email").isEmail().withMessage("Invalid Email"),
  body("password").isLength({ min: 6 }).withMessage("Password must be 6 characters long"),
];
