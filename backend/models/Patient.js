const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  patientId: String,
  name: String,
  age: Number,
  gender: String,
  phone: String,
  disease: String,
  doctor: String,
  admissionDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Patient", PatientSchema);