const mongoose = require("mongoose");

const LogSchema = new mongoose.Schema({
  parkingId: String,
  count: Number,
  timestamp: String,
  hash: String,
  violation: Boolean
});

module.exports = mongoose.model("Log", LogSchema);
