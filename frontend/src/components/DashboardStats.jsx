import React from "react";

export default function DashboardStats() {
  const stats = [
    { title: "Total Patients", value: "1,247", change: "+12%", changeType: "positive", icon: "ri-user-heart-line" },
    { title: "Today's Appointments", value: "23", change: "+5%", changeType: "positive", icon: "ri-calendar-check-line" },
    { title: "Pending Reports", value: "8", change: "-15%", changeType: "negative", icon: "ri-file-text-line" },
    { title: "Available Beds", value: "45", change: "0%", changeType: "neutral", icon: "ri-hotel-bed-line" },
  ];

  const fetchPatients = async () => {
    try {
      const response = await fetch("https://jeevaloop.onrender.com/patients");
      // Handle data here if needed
    } catch (error) {
      console.error(error);
    }
  };

  const getChangeColor = (changeType) => {
    switch (changeType) {
      case "positive": return "text-green-600";
      case "negative": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl cursor-pointer"
        >
          {/* Top Section */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600">{stat.title}</p>
              <p className="text-3xl font-bold text-gray-900">
                {stat.value}
              </p>
            </div>
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center transition-colors duration-300">
              <i className={`${stat.icon} text-xl text-teal-600`}></i>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex items-center">
            <span
              className={`text-sm font-medium ${getChangeColor(stat.changeType)}`}
            >
              {stat.change}
            </span>
            <span className="text-sm text-gray-600 ml-2">
              from last month
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
