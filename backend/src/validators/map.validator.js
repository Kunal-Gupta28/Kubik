const { query } = require("express-validator");

module.exports.addressCoordinates = [
  query("pickup")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Pickup address must be at least 3 characters long"),
  query("destination")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Destination address must be at least 3 characters long"),
];

module.exports.reverseGeocode = [
  query("lat")
    .notEmpty().withMessage("lat is required")
    .isFloat({ min: -90, max: 90 }).withMessage("lat must be a number between -90 and 90"),
  query("lng")
    .notEmpty().withMessage("lng is required")
    .isFloat({ min: -180, max: 180 }).withMessage("lng must be a number between -180 and 180"),
];

module.exports.distanceTime = [
  query("pickupPoint")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Pickup point must be at least 3 characters long"),
  query("destination")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Destination must be at least 3 characters long"),
];

module.exports.suggestion = [
  query("input")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Input query must be at least 3 characters long"),
];
