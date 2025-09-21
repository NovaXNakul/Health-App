import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import show from "../assets/show.svg";
import unshow from "../assets/disable.svg";

const FloatingLabelInput = ({
  type = "text",
  name,
  value,
  onChange,
  label,
  required = false,
  rightIcon,
  onRightIconClick,
  ...rest
}) => (
  <div className="relative mb-6">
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
    <label className="absolute top-3 left-4 text-gray-500 text-base transition-all duration-300 peer-focus:text-teal-500 peer-focus:text-sm peer-focus:-top-2 peer-focus:bg-white peer-focus:px-1 peer-valid:text-sm peer-valid:-top-2 peer-valid:bg-white peer-valid:px-1">
      {label}
    </label>
    {rightIcon && (
      <span className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer z-10" onClick={onRightIconClick}>
        {rightIcon}
      </span>
    )}
  </div>
);

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }
    try {
      await axios.post(`https://jeevaloop.onrender.com/auth/reset-password/${token}`, { password });
      setMessage('Password reset successful, redirecting to login...');
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Invalid or expired token');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 contact-section-bg">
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
      <form onSubmit={handleReset} className="bg-white p-8 md:p-12 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-4xl font-semibold text-center mb-2 text-gray-800">Reset Password</h2>

        <FloatingLabelInput
          type={showPassword1 ? 'text' : 'password'}
          label="New Password"
          name="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          rightIcon={
            <img
              src={showPassword1 ? show : unshow}
              alt={showPassword1 ? 'Hide password' : 'Show password'}
              className="w-6 h-6"
            />
          }
          onRightIconClick={() => setShowPassword1((v) => !v)}
        />

        <FloatingLabelInput
          type={showPassword2 ? 'text' : 'password'}
          label="Confirm Password"
          name="confirmPassword"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          rightIcon={
            <img
              src={showPassword2 ? show : unshow}
              alt={showPassword2 ? 'Hide password' : 'Show password'}
              className="w-6 h-6"
            />
          }
          onRightIconClick={() => setShowPassword2((v) => !v)}
        />

        <button type="submit" className="w-full bg-teal-500 text-white font-semibold py-3 rounded-xl hover:bg-teal-600 transition-colors">
          Reset Password
        </button>

        {message && <p className="text-center text-sm font-medium mt-4 text-red-500">{message}</p>}
      </form>
    </div>
  );
};

export default ResetPassword;
