const Patient = require("../models/Patient");

exports.addPatient = async (req, res) => {
  try {
    console.log("Received patient data:", req.body);

    const patient = await Patient.create(req.body);

    res.status(201).json(patient);
  } catch (error) {
    console.error("Error adding patient:", error);
    res.status(500).json({
      message: "Failed to add patient",
      error: error.message
    });
  }
};

exports.getPatients = async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (error) {
    console.error("Error fetching patients:", error);
    res.status(500).json({ message: error.message });
  }
};

exports.updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(patient);
  } catch (error) {
    console.error("Error updating patient:", error);
    res.status(500).json({ message: error.message });
  }
};

exports.deletePatient = async (req, res) => {
  try {
    await Patient.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted Successfully" });
  } catch (error) {
    console.error("Error deleting patient:", error);
    res.status(500).json({ message: error.message });
  }
};