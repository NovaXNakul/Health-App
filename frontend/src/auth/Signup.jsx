import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import show from "../assets/show.svg";
import unshow from "../assets/disable.svg";

// --- FloatingLabelInput ---
const FloatingLabelInput = ({
  type = "text",
  name,
  value,
  onChange,
  label,
  required = false,
  rightIcon,
  onRightIconClick,
  as,
  children,
  ...rest
}) => (
  <div className="relative mb-6">
    {as === 'select' ? (
      <select
        required={required}
        name={name}
        className="block w-full h-12 bg-white border border-gray-300 rounded-lg px-4 pt-4 pb-1 text-gray-800 focus:outline-none focus:border-teal-500 peer appearance-none"
        value={value}
        onChange={onChange}
        {...rest}
      >
        {children}
      </select>
    ) : (
      <input
        required={required}
        type={type}
        name={name}
        className="block w-full h-12 bg-white border border-gray-300 rounded-lg px-4 pt-4 pb-1 text-gray-800 focus:outline-none focus:border-teal-500 peer"
        value={value}
        onChange={onChange}
        autoComplete="off"
        {...rest}
      />
    )}
    <label className="absolute top-3 left-4 text-gray-500 text-base transition-all duration-300 peer-focus:text-teal-500 peer-focus:text-sm peer-focus:-top-2 peer-focus:bg-white peer-focus:px-1 peer-valid:text-sm peer-valid:-top-2 peer-valid:bg-white peer-valid:px-1">
      {label}
    </label>
    {rightIcon && !as &&
      <span className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer z-10" onClick={onRightIconClick}>
        {rightIcon}
      </span>
    }
  </div>
);

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'doctor',
  });
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`https://jeevaloop.onrender.com/auth/signup`, formData, {
        headers: { 'Content-Type': 'application/json' }
      });
      alert('Signup successful!');
      navigate("/login");
      console.log('Response:', res.data);
    } catch (err) {
      console.error('Signup error:', err);
      alert(err.response?.data?.msg || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center contact-section-bg">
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
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-4xl font-semibold text-center mb-2 text-gray-800">Create an Account</h2>
        <div className="text-center text-gray-600 mb-8">
          Join our <span className="text-teal-500 font-semibold">healthcare platform</span> to connect with doctors, nurses, and patients.
        </div>
        <form onSubmit={handleSubmit}>

          <FloatingLabelInput
            type="text"
            name="name"
            label="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <FloatingLabelInput
            type="email"
            name="email"
            label="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <FloatingLabelInput
            type={showPassword ? 'text' : 'password'}
            name="password"
            label="Password"
            value={formData.password}
            onChange={handleChange}
            required
            rightIcon={
              <img
                src={showPassword ? show : unshow}
                alt={showPassword ? "Hide password" : "Show password"}
                className="w-6 h-6"
              />
            }
            onRightIconClick={togglePasswordVisibility}
          />

          <FloatingLabelInput
            as="select"
            name="role"
            label="Role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="doctor">Doctor</option>
            <option value="caregiver">Care Giver</option>
            <option value="patient">Patient</option>
          </FloatingLabelInput>

          <button type="submit" className="w-full bg-teal-500 text-white font-semibold py-3 rounded-xl hover:bg-teal-600 transition-colors">
            Sign Up
          </button>

          <div className="text-center text-gray-600 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-teal-600 font-medium hover:underline">
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;

