"use client";

export default function PatientTable({ patients, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 shadow-md rounded-lg overflow-hidden">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-medium uppercase">Name</th>
            <th className="px-4 py-2 text-left text-sm font-medium uppercase">Gender</th>
            <th className="px-4 py-2 text-left text-sm font-medium uppercase">DOB</th>
            <th className="px-4 py-2 text-left text-sm font-medium uppercase">Email</th>
            <th className="px-4 py-2 text-left text-sm font-medium uppercase">Phone</th>
            <th className="px-4 py-2 text-left text-sm font-medium uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {patients.map(p => (
            <tr key={p.patient_id} className="hover:bg-gray-100 transition">
              <td className="px-4 py-2">{p.full_name}</td>
              <td className="px-4 py-2">{p.gender}</td>
              <td className="px-4 py-2">{p.date_of_birth}</td>
              <td className="px-4 py-2">{p.email}</td>
              <td className="px-4 py-2">{p.phone}</td>
              <td className="px-4 py-2 space-x-2">
                <button
                  onClick={() => onEdit(p)}
                  className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(p.patient_id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
