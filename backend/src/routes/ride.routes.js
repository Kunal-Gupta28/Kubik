const router = require("express").Router();
const rideController = require("../controllers/ride.controller");
const { authUser, authCaptain } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const rules = require("../validators/ride.validator");

// Rider
router.get("/get-fare", authUser, rules.getFare, rideController.getFare);
router.post("/create", authUser, rules.create, validate("error"), rideController.createRide);
router.post("/cancel", authUser, rules.rideId, validate("error"), rideController.cancelRide);
router.get("/user-history", authUser, rideController.getUserRideHistory);

// Captain
router.post("/confirm", authCaptain, rules.rideId, validate("error"), rideController.confirmRide);
router.get("/start-ride", authCaptain, rules.startRide, validate("error"), rideController.startRide);
router.post("/end-ride", authCaptain, rules.rideId, validate("error"), rideController.endRide);
router.get("/captain-history", authCaptain, rideController.getCaptainRideHistory);

module.exports = router;
