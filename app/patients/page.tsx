"use client";
import Header from "@/components/Header";
import { useState } from "react";

export default function PatientsPage() {
     const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      setStatus("Name is required");
      return;
    }

    try {
      const res = await fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, notes }),
      });

      if (res.ok) {
        setStatus("Patient saved successfully!");
        setName("");
        setPhone("");
        setEmail("");
        setNotes("");
      } else {
        setStatus("Failed to save patient");
      }
    } catch (err) {
      console.error(err);
      setStatus("Error saving patient");
    }
  };


    return (
        <>
        <Header />
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 space-y-4">
      <h2 className="text-xl font-bold">Add New Patient</h2>

      <div>
        <label className="block font-semibold">Name *</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div>
        <label className="block font-semibold">Phone</label>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label className="block font-semibold">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label className="block font-semibold">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Save Patient
      </button>

      {status && <p className="mt-2 text-sm text-gray-700">{status}</p>}
    </form>
        </>
    );
}