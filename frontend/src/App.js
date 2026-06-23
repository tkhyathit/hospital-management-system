import React, { useState } from "react";
import PatientForm from "./components/PatientForm";
import PatientList from "./components/PatientList";

function App() {
  const [editPatient, setEditPatient] = useState(null);

  return (
    <div>
      <h1>Hospital Patient Management System</h1>
      <PatientForm editPatient={editPatient} setEditPatient={setEditPatient} />
      <PatientList setEditPatient={setEditPatient} />
    </div>
  );
}

export default App;