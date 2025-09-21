import React from 'react';
import { Link } from 'react-router-dom';

export default function RecentPatients() {
  const patients = [
    { id: "P001", name: "Anjali Sharma", age: 45, condition: "Hypertension", lastVisit: "2024-01-15", status: "Stable", doctor: "Dr. Rohan Kumar" },
    { id: "P002", name: "Vikram Singh", age: 32, condition: "Diabetes Type 2", lastVisit: "2024-01-14", status: "Follow-up Required", doctor: "Dr. Priya Mehta" },
    { id: "P003", name: "Pooja Desai", age: 58, condition: "Cardiac Arrhythmia", lastVisit: "2024-01-13", status: "Critical", doctor: "Dr. Rohan Kumar" },
    { id: "P004", name: "Amit Patel", age: 28, condition: "Asthma", lastVisit: "2024-01-12", status: "Improving", doctor: "Dr. James Miller" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Stable": return "bg-emerald-100 text-emerald-800";
      case "Critical": return "bg-red-100 text-red-800";
      case "Follow-up Required": return "bg-yellow-100 text-yellow-800";
      case "Improving": return "bg-teal-100 text-teal-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 w-full">
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900">
          Recent Patients
        </h2>
        <Link
          to="/patients"
          className="text-teal-600 hover:text-teal-700 text-sm font-medium"
        >
          View All
        </Link>
      </div>

      {/* Patient List */}
      {patients.map((patient) => (
        <div
          key={patient.id}
          className="p-6 flex items-center justify-between border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
              <i className="ri-user-line text-teal-600 text-2xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">
                {patient.name}
              </h3>
              <p className="text-sm text-gray-600">
                ID: {patient.id} • Age: {patient.age}
              </p>
              <p className="text-sm text-gray-600">
                Condition: {patient.condition}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span
              className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                patient.status
              )}`}
            >
              {patient.status}
            </span>
            <p className="text-sm text-gray-600 mt-1">
              Last visit: {patient.lastVisit}
            </p>
          </div>
        </div>
      ))}
     
    </div>
  );
}
