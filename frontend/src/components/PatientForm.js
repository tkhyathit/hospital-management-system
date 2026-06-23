import React, { useEffect, useState } from "react";
import { addPatient, updatePatient } from "../services/patientService";

function PatientForm({ editPatient, setEditPatient }) {
  const [patient, setPatient] = useState({
    patientId: "",
    name: "",
    age: "",
    disease: ""
  });

  useEffect(() => {
    if (editPatient) {
      setPatient({
        patientId: editPatient.patientId,
        name: editPatient.name,
        age: editPatient.age,
        disease: editPatient.disease
      });
    }
  }, [editPatient]);

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editPatient) {
        await updatePatient(editPatient._id, patient);
        alert("Patient Updated Successfully");
        setEditPatient(null);
      } else {
        await addPatient(patient);
        alert("Patient Added Successfully");
      }

      setPatient({
        patientId: "",
        name: "",
        age: "",
        disease: ""
      });

      window.location.reload();
    } catch (error) {
      console.log("Form error:", error.response?.data || error.message);
      alert("Error saving patient");
    }
  };

  return (
    <div>
      <h2>{editPatient ? "Update Patient" : "Add Patient"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="patientId"
          placeholder="Patient ID"
          value={patient.patientId}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="name"
          placeholder="Patient Name"
          value={patient.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={patient.age}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="disease"
          placeholder="Disease"
          value={patient.disease}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">
          {editPatient ? "Update Patient" : "Add Patient"}
        </button>
      </form>
    </div>
  );
}

export default PatientForm;