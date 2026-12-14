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
  query("userCoordinates")
    .isString()
    .withMessage("userCoordinates must be a string like 'latitude,longitude'"),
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
