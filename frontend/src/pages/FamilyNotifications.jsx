import React from "react";

const FamilyNotifications = () => {
  return (
    <div className="font-sans antialiased bg-[#f8fafc] text-gray-800 min-h-screen pt-24">
      <section className="hero-section text-white py-16 bg-gradient-to-r from-teal-500 to-green-400">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-semibold mb-4">Family Notifications 🔔</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Alerts for missed meds, abnormal vitals, appointments, and emergency SOS with live location.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-semibold mb-4 text-gray-800">What’s Included</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li>Real-time push alerts to family members</li>
            <li>Customizable notification settings</li>
            <li>Live GPS tracking in emergencies</li>
            <li>Integrated with patient’s health data</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default FamilyNotifications;
