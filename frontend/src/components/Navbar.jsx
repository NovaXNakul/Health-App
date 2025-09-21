import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    console.log("Logout clicked");
    logout();
    setShowDropdown(false);
  };

  const buttonClass = "flex items-center justify-center gap-2 w-[120px] h-[40px] font-semibold rounded-full text-white bg-gradient-to-b from-teal-500 to-teal-600 shadow-[1px_3px_0px_#2c9d8e] active:translate-x-[2px] active:shadow-[0px_1px_0px_#2c9d8e] transition duration-300";

  return (
    <nav className="h-[70px] relative w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between z-20 bg-gray-900 text-gray-200 shadow-md transition-all">
      <style>
        {`
        .contact-section-bg {
          background-color: #091732; /* fallback color */
          background-image:
              linear-gradient(rgba(255,255,255,0.05) 2px, transparent 2px),
              linear-gradient(90deg, rgba(255,255,255,0.05) 2px, transparent 2px);
          background-size: 40px 40px;
          background-blend-mode: overlay;
        }
        .navbar-brand {
          font-family: 'Poppins', sans-serif;
        }
        .nav-link {
          font-family: 'Poppins', sans-serif;
        }
        `}
      </style>
      <Link to="/" className="text-2xl font-bold text-teal-400 navbar-brand">
        HealthApp
      </Link>

      <div className="hidden md:flex space-x-8">
        <Link to="/" className="text-gray-400 hover:text-white transition-colors nav-link">Home 🏠</Link>
        <Link
  to={user?.role === "doctor" ? "/dashboard" : "/patientdashboard"}
  className="text-gray-400 hover:text-white transition-colors nav-link"
>
  Dashboard 📊
</Link>

        <Link to="/appointments" className="text-gray-400 hover:text-white transition-colors nav-link">Appointments 🗓️</Link>
       

        <Link to="/contact" className="text-gray-400 hover:text-white transition-colors nav-link">Contact 📧</Link>
      </div>

      <div className="flex space-x-4">
        {!user ? (
          <>
            <Link to="/login">
              <button className={buttonClass}>Login</button>
            </Link>
            <Link to="/register">
              <button className={buttonClass}>Register</button>
            </Link>
          </>
        ) : (
          <div className="relative">
            <button
              className="flex items-center space-x-2 focus:outline-none"
              onClick={() => setShowDropdown(prev => !prev)}
            >
              <img
                src={user.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`}
                alt="Profile"
                className="w-8 h-8 rounded-full"
              />
            </button>
            {showDropdown && (
              <div
                className="absolute right-0 mt-3 z-10 bg-gray-800 divide-y divide-gray-700 rounded-lg shadow-lg w-44"
                onMouseLeave={() => setShowDropdown(false)}
              >
                <div className="py-2">
                  <span className="block px-4 py-2 text-gray-200 break-words">
                    {user.name}
                  </span>
                  <span className="block px-4 py-2 text-sm text-gray-400 break-words">
                    {user.role}
                  </span>
                </div>
                <div className="py-1">
                  <button
                    className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-gray-700"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
