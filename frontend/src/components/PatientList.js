import React, { useEffect, useState } from "react";
import { getPatients, deletePatient } from "../services/patientService";

function PatientList({ setEditPatient }) {
  const [patients, setPatients] = useState([]);

  const loadPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res.data);
    } catch (error) {
      console.log("Error loading patients:", error);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deletePatient(id);
      alert("Patient Deleted Successfully");
      loadPatients();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  return (
    <div>
      <h2>Patient List</h2>

      {patients.length === 0 ? (
        <p>No patients found</p>
      ) : (
        patients.map((patient) => (
          <div key={patient._id}>
            <p><b>Patient ID:</b> {patient.patientId}</p>
            <p><b>Name:</b> {patient.name}</p>
            <p><b>Age:</b> {patient.age}</p>
            <p><b>Disease:</b> {patient.disease}</p>

            <button onClick={() => setEditPatient(patient)}>Edit</button>
            <button onClick={() => handleDelete(patient._id)}>Delete</button>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default PatientList;