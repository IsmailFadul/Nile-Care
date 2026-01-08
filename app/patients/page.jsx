"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import PatientForm from "./PatientForm";
import PatientTable from "./PatientTable";
import Header from "@/components/Header";

export default function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const loadPatients = async () => {
    const res = await axios.get("/api/patients");
    setPatients(res.data);
    setSelectedPatient(null);
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const deletePatient = async id => {
   await axios.delete(`/api/patients?id=${id}`);
    loadPatients();
  };

  return (
    <>
    <Header />
    <div className="mb-5">
 <PatientForm
        selectedPatient={selectedPatient}
        onSuccess={loadPatients}
      />
    </div>
     

      <PatientTable
        patients={patients}
        onEdit={setSelectedPatient}
        onDelete={deletePatient}
      />
    </>
  );
}
