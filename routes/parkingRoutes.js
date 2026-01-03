const express = require("express");
const crypto = require("crypto");

const Parking = require("../models/parking");
const Log = require("../models/log");

const router = express.Router();

// Create parking lot
router.post("/create", async (req, res) => {
  const parking = new Parking(req.body);
  await parking.save();
  res.json({ message: "Parking created" });
});

// Update vehicle count
router.post("/update-count", async (req, res) => {
  const { parkingId, newCount } = req.body;

  const parking = await Parking.findOne({ parkingId });
  if (!parking) return res.status(404).json({ error: "Not found" });

  parking.currentCount = newCount;
  await parking.save();

  const violation = newCount > parking.allowedCapacity;
  const timestamp = new Date().toISOString();

  const hash = crypto
    .createHash("sha256")
    .update(parkingId + newCount + timestamp)
    .digest("hex");

  await new Log({
    parkingId,
    count: newCount,
    timestamp,
    hash,
    violation
  }).save();

  res.json({ violation, newCount });
});

// Get parking status
router.get("/status/:id", async (req, res) => {
  const parking = await Parking.findOne({ parkingId: req.params.id });
  res.json(parking);
});

module.exports = router;
