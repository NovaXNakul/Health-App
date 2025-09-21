import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10 px-6 md:px-16 lg:px-24 xl:px-32">
      <style>
        {`
          .footer-title {
            font-family: 'Poppins', sans-serif;
          }
          .footer-text {
            font-family: 'Poppins', sans-serif;
          }
        `}
      </style>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Brand */}
        <div className="md:col-span-1">
          <h2 className="text-2xl font-bold text-teal-400 footer-title">
            HealthApp
          </h2>
          <p className="mt-2 text-gray-400 footer-text text-sm md:text-base max-w-sm mx-auto md:mx-0">
            Empowering families with smart digital health solutions for
            coordinated care, seamless scheduling, and proactive wellness
            management.
          </p>
        </div>

        {/* Platform (not clickable anymore) */}
        <div>
          <h3 className="text-lg font-semibold mb-3 footer-title">Platform</h3>
          <ul className="space-y-2 text-gray-400 footer-text text-sm md:text-base">
            <li>Dashboard</li>
            <li>Patient Records</li>
            <li>Appointments</li>
            <li>Analytics</li>
          </ul>
        </div>

        {/* Support (not clickable anymore) */}
        <div>
          <h3 className="text-lg font-semibold mb-3 footer-title">Support</h3>
          <ul className="space-y-2 text-gray-400 footer-text text-sm md:text-base">
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Contact Support</li>
          </ul>
        </div>
      </div>

      {/* Bottom line */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm footer-text">
        © {new Date().getFullYear()} HealthApp — All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
