const mapService = require("../services/map.service");
const asyncHandler = require("../utils/asyncHandler");

module.exports.getAddressCoordinate = asyncHandler(async (req, res) => {
  const { pickup, destination } = req.query;

  if (!pickup && !destination) {
    return res.status(400).json({ message: "No address provided" });
  }

  const result = {};
  if (pickup) result.pickup = await mapService.getAddressCoordinates(pickup);
  if (destination) result.destination = await mapService.getAddressCoordinates(destination);

  res.status(200).json(result);
});

module.exports.getReverseGeocode = asyncHandler(async (req, res) => {
  const { lat, lng } = req.query;
  const place = await mapService.getReverseGeocode(parseFloat(lat), parseFloat(lng));
  res.status(200).json({ address: place });
});

module.exports.getDistanceTime = asyncHandler(async (req, res) => {
  const { pickupPoint, destination } = req.query;
  const distance_time = await mapService.getDistanceTime(pickupPoint, destination);
  res.status(200).json(distance_time);
});

module.exports.getAutoCompleteSuggestion = asyncHandler(async (req, res) => {
  const suggestion = await mapService.getAutoCompleteSuggestion(req.query.input);
  res.status(200).json(suggestion);
});
