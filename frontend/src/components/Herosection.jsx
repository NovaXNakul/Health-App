import React from 'react';
import { Link } from 'react-router-dom';

const Herosection = () => {
  return (
    <section className="full-bleed min-h-screen flex items-center"
             style={{ background: 'linear-gradient(135deg, #4dc0b5, #66cc99)' }}>
      {/* inner container still keeps content centered and constrained */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
          <div className="text-left">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-black">
              <span className="text-black">Transforming</span> Healthcare &amp; Wellness
            </h1>
            <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed">
              An intelligent platform for personalized medication reminders, health appointment tracking,
              vital monitoring, and family wellness management.<br/>Smarter. Safer. More Connected.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/dashboard">
                <button className="bg-white text-emerald-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-200 transition-colors duration-200">
                  Get Started
                </button>
              </Link>
              <Link to="/appointments">
                <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-emerald-500 transition-colors duration-200">
                  Book an Appointment
                </button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <img
              src="/health_mobile.png"
              alt="health mobile"
              className="hero-img"
              style={{ display: 'block', maxWidth: '480px' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Herosection;
