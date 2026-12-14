const { body, query } = require("express-validator");

const rideId = body("rideId").isMongoId().withMessage("Invalid ride id");

module.exports.create = [
  body("pickupPoint").isString().isLength({ min: 3 }).withMessage("Invalid pickup point"),
  body("destination").isString().isLength({ min: 3 }).withMessage("Invalid destination"),
  body("fare").isNumeric().withMessage("fare is a required"),
  body("distance").isString().withMessage("distacne is required"),
  body("duration").isString().withMessage("duration is required"),
];

module.exports.getFare = [
  query("pickupPoint").isString().isLength({ min: 3 }).withMessage("Invalid pickup point"),
  query("destination").isString().isLength({ min: 3 }).withMessage("Invalid destination"),
];

// cancel, confirm and end ride all take just the ride id
module.exports.rideId = [rideId];

module.exports.startRide = [
  query("rideId").isMongoId().withMessage("Invalid ride id"),
  query("otp").isString().isLength({ min: 6, max: 6 }).withMessage("Invalid OTP"),
];
