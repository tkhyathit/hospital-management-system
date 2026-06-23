import axios from "axios";

const API = "http://localhost:5000/api/patients";

export const addPatient = (patient) => axios.post(API, patient);
export const getPatients = () => axios.get(API);
export const deletePatient = (id) => axios.delete(`${API}/${id}`);
export const updatePatient = (id, patient) => axios.put(`${API}/${id}`, patient);