"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function PatientForm({ selectedPatient, onSuccess }) {
  const [form, setForm] = useState({
    full_name: "",
    gender: "Male",
    date_of_birth: "",
    email: "",
    phone: ""
  });

  useEffect(() => {
    if (selectedPatient) setForm(selectedPatient);
  }, [selectedPatient]);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();

    if (selectedPatient) {
      await axios.put(`/api/patients?id=${selectedPatient.patient_id}`, form);
    } else {
      await axios.post("/api/patients", form);
    }

    setForm({
      full_name: "",
      gender: "Male",
      date_of_birth: "",
      email: "",
      phone: ""
    });

    onSuccess();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 space-y-4 max-w-md mx-auto"
    >
      <h2 className="text-xl font-semibold text-gray-700">
        {selectedPatient ? "Edit Patient" : "Add Patient"}
      </h2>

      <input
        name="full_name"
        value={form.full_name}
        onChange={handleChange}
        placeholder="Full Name"
        className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none transition"
        required
      />

      <select
        name="gender"
        value={form.gender}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none transition"
      >
        <option>Male</option>
        <option>Female</option>
      </select>

      <input
        type="date"
        name="date_of_birth"
        value={form.date_of_birth}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none transition"
        required
      />

      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        type="email"
        className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none transition"
        required
      />

      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Phone"
        type="tel"
        className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none transition"
        required
      />

      <button
        type="submit"
        className={`w-full py-2 px-4 ${
          selectedPatient ? "bg-yellow-400 hover:bg-yellow-500" : "bg-blue-600 hover:bg-blue-700"
        } text-white font-semibold rounded transition`}
      >
        {selectedPatient ? "Update Patient" : "Add Patient"}
      </button>
    </form>
  );
}
