// Import required packages
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const csrf = require("csurf");
const userRoutes = require("./routes/userRoutes");
// Initialize app
const app = express();
const csrfProtection = csrf({ cookie: true });

// Middleware
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/api/users", userRoutes(csrfProtection));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Basic route
app.get("/", (req, res) => {
  res.send("Eka Care Backend Running");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});