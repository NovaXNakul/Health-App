import React from 'react';

const features = [
  {
    icon: '🧑‍⚕️',
    title: 'Doctor Management',
    description: 'Easily manage doctor schedules, availability, and appointments.',
  },
  {
    icon: '📋',
    title: 'Digital Medical Records',
    description: 'Securely store and access patient history and health reports.',
  },
  {
    icon: '🏥',
    title: 'Room & Ward Allocation',
    description: 'Automate room and bed assignments for streamlined patient flow.',
  },
  {
    icon: '📱',
    title: 'Remote Patient Monitoring',
    description: 'Monitor patient vitals and alerts from anywhere, anytime.',
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-gray-50 contact-section-bg">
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Key Features</h2>
        <p className="text-lg text-gray-600 mb-12">
          Empower your hospital with smart, scalable, and secure solutions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
            >
              <div className="mb-4 flex justify-center text-4xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
