const { body } = require("express-validator");

module.exports.register = [
  body("email").isEmail().withMessage("Invalid Email"),
  body("fullname.firstname")
    .isLength({ min: 3 })
    .withMessage("First name must be at least 3 characters long"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
  body("vehicle.color")
    .isLength({ min: 3 })
    .withMessage("Vehicle color must be at least 3 characters long"),
  body("vehicle.plate")
    .isLength({ min: 3 })
    .withMessage("Vehicle plate must be at least 3 characters long")
    .matches(/^[A-Za-z0-9]+$/)
    .withMessage("Vehicle plate can only contain letters and numbers"),
  body("vehicle.capacity")
    .isInt({ min: 1 })
    .withMessage("Vehicle capacity must be a positive number"),
  body("vehicle.vehicleType")
    .isIn(["KUberAuto", "KUberGo", "Premier", "MOTO"])
    .withMessage("Invalid vehicle type"),
];

module.exports.login = [
  body("email").isEmail().withMessage("Invalid Email"),
  body("password").isLength({ min: 6 }).withMessage("Password must be 6 characters long"),
];
