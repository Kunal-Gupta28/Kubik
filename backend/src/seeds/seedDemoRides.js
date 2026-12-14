const mongoose = require("mongoose");
const rideModel = require("../models/ride.model");

const CONNAUGHT = "Connaught Place, New Delhi";
const INDIA_GATE = "India Gate, New Delhi";
const AIRPORT = "IGI Airport Terminal 3, New Delhi";
const CYBER_CITY = "Cyber City, DLF Phase 2, Gurugram";
const SAKET = "Select CITYWALK, Saket, New Delhi";
const DTU = "Delhi Technological University, Shahbad Daulatpur, Delhi";
const KASHMERE = "Kashmere Gate Metro Station, Delhi";
const HAUZ_KHAS = "Hauz Khas Village, New Delhi";

// [days ago, hour, pickup, destination, km, minutes, status, payment]
const RIDES = [
  [0, 9, CONNAUGHT, INDIA_GATE, 3.1, 12, "complete", "By UPI"],
  [1, 18, CYBER_CITY, CONNAUGHT, 27.4, 58, "complete", "By Card"],
  [2, 8, DTU, KASHMERE, 16.2, 39, "complete", "By Cash"],
  [4, 22, SAKET, HAUZ_KHAS, 5.6, 17, "cancel", "By Cash"],
  [5, 6, CONNAUGHT, AIRPORT, 17.8, 41, "complete", "By UPI"],
  [7, 19, HAUZ_KHAS, SAKET, 5.4, 16, "complete", "By UPI"],
  [9, 13, INDIA_GATE, DTU, 22.9, 52, "complete", "By Card"],
  [12, 10, KASHMERE, CONNAUGHT, 6.3, 21, "complete", "By Cash"],
  [15, 21, AIRPORT, CYBER_CITY, 14.1, 29, "cancel", "By Cash"],
  [20, 17, DTU, CYBER_CITY, 42.7, 81, "complete", "By UPI"],
];

// Ride history between the two demo accounts. Fixed ids keep re-runs from adding copies.
async function seedDemoRides(rider, captain) {
  const operations = RIDES.map(([daysAgo, hour, pickup, destination, km, minutes, status, paymentMethod], index) => {
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - daysAgo);
    createdAt.setHours(hour, (index * 7) % 60, 0, 0);
    if (createdAt > new Date()) createdAt.setTime(Date.now() - 60 * 60 * 1000);

    return {
      updateOne: {
        filter: { _id: new mongoose.Types.ObjectId(`de${String(index + 1).padStart(22, "0")}`) },
        update: {
          $setOnInsert: {
            user: rider._id,
            captain: captain._id,
            pickup,
            destination,
            distance: `${km} km`,
            duration: `${minutes} mins`,
            fare: Math.round(100 + km * 10), // same formula as KUberGo fares
            status,
            paymentMethod,
            otp: String(100000 + index * 7919),
            createdAt,
            updatedAt: createdAt,
          },
        },
        upsert: true,
      },
    };
  });

  const { upsertedCount } = await rideModel.bulkWrite(operations, { timestamps: false });
  if (upsertedCount) console.log(`✅ Seeded ${upsertedCount} demo rides`);
}

module.exports = seedDemoRides;
