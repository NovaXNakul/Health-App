import React from "react";
import { Link } from "react-router-dom";
import {
  FaPills,
  FaCalendarCheck,
  FaHeartbeat,
  FaUsers,
  FaChartLine,
  FaLightbulb,
} from "react-icons/fa";

const features = [
  {
    icon: <FaPills className="text-teal-500 text-4xl mx-auto" />,
    title: "Medication Reminders",
    description:
      "Smart scheduling of medication times, dosage instructions, and adaptive alerts if a dose is missed.",
    link: "/medication-reminders",
  },
  {
    icon: <FaCalendarCheck className="text-teal-500 text-4xl mx-auto" />,
    title: "Appointments Tracking",
    description:
      "Automated appointment reminders, navigation support, and storage of post-appointment notes.",
    link: "/appointments", // will go to Appointments.jsx
  },
  {
    icon: <FaHeartbeat className="text-teal-500 text-4xl mx-auto" />,
    title: "Vital Monitoring",
    description:
      "Real-time tracking of heart rate, BP, glucose, SpO₂, and temperature with AI alerts for unsafe levels.",
    link: "/patients", // will go to Patients.jsx
  },
  {
    icon: <FaUsers className="text-teal-500 text-4xl mx-auto" />,
    title: "Family Notifications",
    description:
      "Alerts for missed meds, abnormal vitals, appointments, and emergency SOS with live location.",
    link: "/family-notifications",
  },
  {
    icon: <FaChartLine className="text-teal-500 text-4xl mx-auto" />,
    title: "Wellness & Compliance",
    description:
      "Adherence tracking, gamified wellness goals, personalized health tips, and pharmacy integration.",
    link: "/wellness-compliance",
  },
  {
    icon: <FaLightbulb className="text-teal-500 text-4xl mx-auto" />,
    title: "Personalized Insights",
    description:
      "AI-powered recommendations for preventive care and lifestyle improvement based on user data.",
    link: "/personalized-insights",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
        Features <span className="text-yellow-500">⚡</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
        {features.map((feature, index) => {
          // one single card layout
          const Card = (
            <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300">
              {feature.icon}
              <h3 className="text-xl font-semibold mt-4">{feature.title}</h3>
              <p className="text-gray-600 mt-2">{feature.description}</p>
            </div>
          );

          // wrap with Link if link exists
          return feature.link ? (
            <Link to={feature.link} key={index} className="cursor-pointer">
              {Card}
            </Link>
          ) : (
            <div key={index}>{Card}</div>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturesSection;
