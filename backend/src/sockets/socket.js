const socket = require("socket.io");
const userModel = require("../models/user.model");
const captainModel = require("../models/captain.model");

let io;
// Saves a reported location and tells the other clients about it
function onLocationUpdate(socket, event, model, broadcastEvent, idKey) {
  socket.on(event, async ({ userId, ltd, lng }) => {
    if (!userId || !ltd || !lng) {
      return socket.emit("error", { message: "Invalid location data" });
    }

    await model.findByIdAndUpdate(userId, { location: { ltd, lng } });

    socket.broadcast.emit(broadcastEvent, { [idKey]: userId, location: { ltd, lng } });
  });
}

function initializingSocket(server) {
  io = socket(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", async (socket) => {
    socket.on("join", async (data) => {
      const { userId, userType } = data;

      if (userType === "user") {
        await userModel.findByIdAndUpdate(userId, { socketId: socket.id });
      } else if (userType === "captain") {
        await captainModel.findByIdAndUpdate(userId, { socketId: socket.id });
      }
    });

    onLocationUpdate(socket, "update-location-captain", captainModel, "captain-location-updated", "captainId");
    onLocationUpdate(socket, "update-location-user", userModel, "user-location-updated", "userId");

    socket.on("disconnect", async () => {
      await userModel.updateMany({ socketId: socket.id }, { socketId: null });
      await captainModel.updateMany({ socketId: socket.id }, { socketId: null });
    });
  });
}

function sendMessageToSocketId(socketId, messageObject) {
  if (io) {
    io.to(socketId).emit(messageObject.event, messageObject.data);
  } else {
    console.log("socket.io is not initialized");
  }
}

module.exports = { initializingSocket, sendMessageToSocketId };
   