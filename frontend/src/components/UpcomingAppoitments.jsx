import { Link } from "react-router-dom";

export default function UpcomingAppointments() {
  const appointments = [
    { id: "A001", patientName: "Rahul Sharma", time: "09:00 AM", type: "Consultation", status: "Confirmed" },
    { id: "A002", patientName: "Priya Singh", time: "10:30 AM", type: "Follow-up", status: "Pending" },
    { id: "A003", patientName: "Arjun Reddy", time: "02:00 PM", type: "Surgery", status: "Confirmed" },
    { id: "A004", patientName: "Neha Gupta", time: "03:30 PM", type: "Check-up", status: "Confirmed" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Confirmed": return "bg-emerald-100 text-emerald-800";
      case "Pending": return "bg-yellow-100 text-yellow-800";
      case "Cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 w-full">
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900">
          Upcoming Appointments
        </h2>
        <Link
          to="/appointments"
          className="text-teal-600 hover:text-teal-700 text-sm font-medium"
        >
          View All
        </Link>
      </div>

      {/* Appointment List */}
      {appointments.map((appointment) => (
        <div
          key={appointment.id}
          className="p-6 flex items-center justify-between border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
        >
          <div>
            <h3 className="font-semibold text-gray-900">
              {appointment.patientName}
            </h3>
            <p className="text-sm text-gray-600">{appointment.type}</p>
            <p className="text-sm font-medium text-teal-600">
              {appointment.time}
            </p>
          </div>
          <span
            className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(
              appointment.status
            )}`}
          >
            {appointment.status}
          </span>
        </div>
      ))}
      
    </div>
  );
}
