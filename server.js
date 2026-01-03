const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const parkingRoutes = require("./routes/parkingRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/smart_parking")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/parking", parkingRoutes);

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
