const router = require("express").Router();
const mapController = require("../controllers/map.controller");
const { authUser, authByUserType } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const rules = require("../validators/map.validator");

// Address into coordinates, used by riders and captains
router.get("/getAddressCoordinates", rules.addressCoordinates, authByUserType, validate("error"), mapController.getAddressCoordinate);

// Current coordinates into an address
router.get("/getReverseGeocode", rules.reverseGeocode, authUser, validate("error"), mapController.getReverseGeocode);

router.get("/get-distance-time", rules.distanceTime, authUser, validate("error"), mapController.getDistanceTime);
router.get("/get-suggestion", rules.suggestion, authUser, validate(), mapController.getAutoCompleteSuggestion);

module.exports = router;
