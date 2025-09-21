import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Appointment() {
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({
    appointmentDate: "",
    doctor: "",
    reason: ""
  });
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const isPatientOrcaregiver = user.role === "patient" || user.role === "caregiver";
  const isDoctor = user.role === "doctor";

  const API_BASE = "https://jeevaloop.onrender.com/appointments";
  const USERS_BASE = "https://jeevaloop.onrender.com/users";

  // Fetch appointments
  const fetchAppointments = async () => {
    if (!token) return setAppointments([]);
    try {
      setLoading(true);
      const res = await axios.get(API_BASE, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(res.data || []);
    } catch {
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch doctors for patient/nurse dropdown
  const fetchDoctors = async () => {
    if (!token) return;
    try {
      const res = await axios.get(`${USERS_BASE}?role=doctor`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDoctors(res.data || []);
    } catch {
      setDoctors([]);
    }
  };

  useEffect(() => {
    if (token) {
      fetchAppointments();
      if (isPatientOrcaregiver) fetchDoctors();
    }
    // eslint-disable-next-line
  }, [token]);

  // Create appointment
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!formData.doctor || !formData.appointmentDate)
      return alert("Please select a doctor and date/time.");

    try {
      await axios.post(
        API_BASE,
        {
          patient: user._id,
          doctor: formData.doctor,
          appointmentDate: formData.appointmentDate,
          reason: formData.reason
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setFormData({ appointmentDate: "", doctor: "", reason: "" });
      setShowForm(false);
      fetchAppointments();
    } catch (err) {
      alert(err.response?.data?.msg || "Error creating appointment");
    }
  };

  // Update status
  const handleUpdateStatus = async (id, status) => {
    try {
      await axios.put(
        `${API_BASE}/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchAppointments();
    } catch (err) {
      alert(err.response?.data?.msg || "Error updating status");
    }
  };

  // Delete appointment
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAppointments();
    } catch (err) {
      alert(err.response?.data?.msg || "Error deleting appointment");
    }
  };

  // Filter: for doctors, show only their appointments
  const filteredAppointments = isDoctor
    ? appointments.filter(appt => appt.doctor?._id === user._id)
    : appointments;

  // Map status to color classes
  const statusClass = (status) => {
    if (status === "confirmed") return "bg-blue-100 text-blue-700";
    if (status === "pending") return "bg-yellow-100 text-yellow-700";
    if (status === "completed") return "bg-green-100 text-green-700";
    return "bg-gray-200 text-gray-600";
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50 contact-section-bg">
      <style>
        {`
        .contact-section-bg {
          background-color: #e0f2f1;
          background-image:
              linear-gradient(rgba(255,255,255,0.6) 2px, transparent 2px),
              linear-gradient(90deg, rgba(255,255,255,0.6) 2px, transparent 2px);
          background-size: 40px 40px;
          background-blend-mode: overlay;
        }
        `}
      </style>
      <div className="max-w-4xl mx-auto py-6">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">Appointments</h1>

        {/* Book Appointment for Patients/Nurses */}
        {isPatientOrcaregiver && !showForm && (
          <button
            className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-xl font-semibold shadow transition mb-6"
            onClick={() => setShowForm(true)}
          >
            Book Appointment
          </button>
        )}

        {isPatientOrcaregiver && showForm && (
          <form onSubmit={handleCreate}
            className="mb-6 p-8 rounded-2xl shadow-xl bg-white"
          >
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Book an Appointment</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date &amp; Time:
              </label>
              <input
                type="datetime-local"
                value={formData.appointmentDate}
                onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                className="border border-gray-300 rounded-lg p-3 w-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Doctor:
              </label>
              <select
                value={formData.doctor}
                onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                className="border border-gray-300 rounded-lg p-3 w-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                required
              >
                <option value="">Select Doctor</option>
                {doctors.length === 0 ? (
                  <option value="">No doctors found</option>
                ) : (
                  doctors.map((doc) => (
                    <option key={doc._id} value={doc._id}>
                      {doc.name}
                    </option>
                  ))
                )}
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reason:
              </label>
              <textarea
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="border border-gray-300 rounded-lg p-3 w-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              ></textarea>
            </div>
            <div className="flex gap-4 mt-6">
              <button type="submit" className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold">
                Submit
              </button>
              <button
                type="button"
                className="flex-1 bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg font-semibold"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Appointment List */}
        {loading ? (
          <p className="text-gray-600 text-center text-lg">Loading...</p>
        ) : (
          <div className="space-y-4">
            {filteredAppointments.length === 0 ? (
              <p className="text-gray-500 text-center text-lg">No appointments found.</p>
            ) : (
              filteredAppointments.map((appt) => (
                <div
                  key={appt._id}
                  className="p-6 rounded-2xl shadow-xl bg-white flex flex-col sm:flex-row justify-between items-start sm:items-center"
                >
                  <div className="flex-1 mb-4 sm:mb-0">
                    <p className="font-semibold text-lg text-gray-800">
                      <span className="text-gray-600 font-normal">Date:</span>{" "}
                      {appt.appointmentDate
                        ? new Date(appt.appointmentDate).toLocaleString()
                        : "N/A"}
                    </p>
                    <p className="text-gray-600">
                      <strong className="text-gray-800 font-normal">Doctor:</strong>{" "}
                      {appt.doctor?.name || "Unknown"}
                    </p>
                    <p className="text-gray-600">
                      <strong className="text-gray-800 font-normal">Patient:</strong>{" "}
                      {appt.patient?.name || "Unknown"}
                    </p>
                    <p className="text-gray-600">
                      <strong className="text-gray-800 font-normal">Patient Email:</strong>{" "}
                      {appt.patient?.email || "N/A"}
                    </p>
                    <p className="text-gray-600">
                      <strong className="text-gray-800 font-normal">Patient Age/Gender:</strong>{" "}
                      {appt.patient?.age ? `${appt.patient.age} yrs` : "N/A"} {appt.patient?.gender || ""}
                    </p>
                    {appt.reason && (
                      <p className="text-gray-600 mt-1">
                        <strong className="text-gray-800 font-normal">Reason:</strong> {appt.reason}
                      </p>
                    )}
                    <span
                      className={`inline-block mt-3 px-3 py-1 text-sm rounded-full font-medium ${statusClass(appt.status)}`}
                    >
                      {appt.status}
                    </span>
                  </div>
                  {/* Action buttons for doctor/admin */}
                  <div className="flex gap-2 mt-4 sm:mt-0">
                    {isDoctor && appt.status === "pending" && (
                      <button
                        onClick={() => handleUpdateStatus(appt._id, "confirmed")}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm"
                      >
                        Approve
                      </button>
                    )}
                    {isDoctor && appt.status === "confirmed" && (
                      <button
                        onClick={() => handleUpdateStatus(appt._id, "completed")}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm"
                      >
                        Complete
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(appt._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
