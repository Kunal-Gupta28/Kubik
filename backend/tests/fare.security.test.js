/**
 * SECURITY TEST — BUGS.md #2: "Fare browser se aata hai."
 *
 * The bug: createRide stores whatever `fare` the client sends. The server
 * never recomputes it, so a rider can book a ride for Rs.1.
 *
 * This test pins down the correct behaviour: a ride must never be persisted
 * with a fare below what the server itself would charge for the cheapest
 * vehicle on that route. It FAILS today (that is the point) and should PASS
 * once createRide/createRideModel recomputes the fare server-side and ignores
 * the client's number.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

// CommonJS modules: default import gives the module.exports object itself,
// the same reference ride.service uses internally via require(). So spying
// on these objects is seen by the code under test.
import mapService from "../src/services/map.service.js";
import rideModel from "../src/models/ride.model.js";
import rideService from "../src/services/ride.service.js";

describe("fare integrity (BUGS.md #2)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    // Deterministic distance so the server fare does not need Google Maps.
    vi.spyOn(mapService, "getDistanceTime").mockResolvedValue({
      distance: "5 km",
      duration: "10 mins",
    });
    // Capture the DB write instead of touching MongoDB.
    vi.spyOn(rideModel, "create").mockImplementation(async (doc) => ({
      _id: "ride1",
      ...doc,
    }));
  });

  it("must not persist a client fare below the server-computed fare", async () => {
    const pickup = "MG Road, Bengaluru";
    const destination = "Indiranagar, Bengaluru";

    // What the server itself says the ride is worth.
    const { fares } = await rideService.getFare(pickup, destination);
    const cheapestServerFare = Math.min(...fares.map((f) => f.fare));

    // A tampered request: rider claims the ride costs Rs.1.
    const tamperedClientFare = 1;
    const validUserId = "507f1f77bcf86cd799439011";

    await rideService.createRideModel(
      validUserId,
      pickup,
      destination,
      tamperedClientFare,
      "5 km",
      "10 mins"
    );

    const persistedFare = rideModel.create.mock.calls[0][0].fare;

    // The server must charge at least its own cheapest fare, never the Rs.1.
    expect(persistedFare).toBeGreaterThanOrEqual(cheapestServerFare);
  });
});
