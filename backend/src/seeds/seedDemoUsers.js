const userModel = require("../models/user.model");
const captainModel = require("../models/captain.model");
const seedDemoRides = require("./seedDemoRides");

async function seedDemoUsers() {
  try {
    // 1. Seed Demo Rider / User
    const demoRiderEmail = "demo.rider@kubik.com";
    const existingRider = await userModel.findOne({ email: demoRiderEmail });

    if (!existingRider) {
      const hashedPassword = await userModel.hashedPassword("password123");
      await userModel.create({
        fullname: {
          firstname: "Demo",
          lastname: "Rider",
        },
        email: demoRiderEmail,
        password: hashedPassword,
      });
      console.log("✅ Seeded Demo Rider: demo.rider@kubik.com");
    }

    // 2. Seed Demo Captain / Driver
    const demoCaptainEmail = "demo.captain@kubik.com";
    const existingCaptain = await captainModel.findOne({ email: demoCaptainEmail });

    if (!existingCaptain) {
      const hashedPassword = await captainModel.hashedPassword("password123");
      await captainModel.create({
        fullname: {
          firstname: "Alex",
          lastname: "Captain",
        },
        email: demoCaptainEmail,
        password: hashedPassword,
        status: "active",
        vehicle: {
          color: "Matte Black",
          plate: "KA-01-KB-2026",
          capacity: 4,
          vehicleType: "KUberGo",
        },
        location: {
          ltd: 12.9716,
          lng: 77.5946,
        },
      });
      console.log("✅ Seeded Demo Captain: demo.captain@kubik.com");
    }

    // 3. Ride history for the two demo accounts
    const rider = await userModel.findOne({ email: demoRiderEmail });
    const captain = await captainModel.findOne({ email: demoCaptainEmail });
    await seedDemoRides(rider, captain);
  } catch (error) {
    console.error("⚠️ Failed to seed demo users:", error.message);
  }
}

module.exports = seedDemoUsers;
