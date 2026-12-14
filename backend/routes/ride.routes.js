const express = require("express");
const router = express.Router();
const { body, query } = require("express-validator");
const rideController = require("../controllers/ride.controller");
const validate = require("../middlewares/validate.middleware");
const authMiddleware = require("../middlewares/auth.middlewares");

router.post(
  "/create",
  authMiddleware.authUser,
  body("pickupPoint")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid pickup point"),
  body("destination")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid destination"),
  body('fare')
    .isNumeric()
    .withMessage('fare is a required'),
  body('distance')
    .isString()
    .withMessage("distacne is required"),
  body('duration')
    .isString()
    .withMessage("duration is required"),
  validate("error"), rideController.createRide
);

router.get(
  "/get-fare",
  authMiddleware.authUser,
  query("pickupPoint")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid pickup point"),
  query("destination")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid destination"),
  rideController.getFare
);

router.post(
  "/cancel",
  authMiddleware.authUser,
  body("rideId").isMongoId().withMessage("Invalid ride id"),
  validate("error"), rideController.cancelRide
);

router.post(
  "/confirm",
  authMiddleware.authCaptain,
  body("rideId").isMongoId().withMessage("Invalid ride id"),
  validate("error"), rideController.confirmRide
);

router.get('/start-ride',authMiddleware.authCaptain,
  query('rideId').isMongoId().withMessage('Invalid ride id'),
  query('otp').isString().isLength({min:6,max:6}).withMessage('Invalid OTP'),
  validate("error"), rideController.startRide
)

router.post('/end-ride',authMiddleware.authCaptain,
  body('rideId').isMongoId().withMessage('Invalid ride id'),
  validate("error"), rideController.endRide
)

router.get("/user-history", authMiddleware.authUser, rideController.getUserRideHistory);
router.get("/captain-history", authMiddleware.authCaptain, rideController.getCaptainRideHistory);

module.exports = router; 