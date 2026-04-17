// amazonq-ignore-next-lineconst mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  sleepHours: Number,
  workHours: Number,
  mood: String
});

module.exports = mongoose.model("User", UserSchema);