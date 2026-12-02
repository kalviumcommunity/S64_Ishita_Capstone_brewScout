
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const cafeRouter = require("./routes/cafes");
const userRoutes = require("./routes/users");
const reviewRouter = require("./routes/reviews");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("☕ brewScout API is running...");
});

// API routes
app.use("/api/cafes", cafeRouter);
app.use("/api/users", userRoutes);
app.use("/api/reviews", reviewRouter);

// Connect database and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then((data) => {
    console.log(`✅ MongoDB connected: ${data.connection.host}`);

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });
