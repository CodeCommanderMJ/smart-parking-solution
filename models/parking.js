const mongoose = require("mongoose");

const ParkingSchema = new mongoose.Schema({
  parkingId: String,
  location: String,
  allowedCapacity: Number,
  currentCount: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Parking", ParkingSchema);
