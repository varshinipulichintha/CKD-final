const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  name: String,
  specialization: String,
  email: { type: String, unique: true },
  phone: String,
  license: String,
}, { timestamps: true });

module.exports = mongoose.model("Doctor", DoctorSchema);