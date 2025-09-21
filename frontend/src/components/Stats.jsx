import React from "react";

export default function Stats() {
  const stats = [
    {
      number: '5,000+',
      label: 'Patients Managed',
      icon: 'ri-user-heart-line'
    },
    {
      number: '99.9%',
      label: 'System Uptime',
      icon: 'ri-shield-check-line'
    },
    {
      number: '150+',
      label: 'Healthcare Facilities',
      icon: 'ri-hospital-line'
    },
    {
      number: '24/7',
      label: 'Technical Support',
      icon: 'ri-customer-service-line'
    }
  ];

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Trusted Healthcare App
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join hundreds of healthcare facilities that trust our platform to manage there Health Status and Live a Longer & Beautyfull Life .
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`${stat.icon} text-3xl text-teal-600`}></i>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-lg text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
