import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const FloatingLabelInput = ({
  type = "text",
  name,
  value,
  onChange,
  label,
  required = false,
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
  </div>
);

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`https://jeevaloop.onrender.com/auth/forgot-password`, { email });
      setMessage('If your email is registered, you will receive a reset link shortly.');
    } catch (err) {
      setMessage('Error sending reset link.');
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
      <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-4xl font-semibold text-center mb-2 text-gray-800">Forgot Password</h2>
        <p className="text-center text-gray-600 mb-8">
          Enter your email to receive a password reset link.
        </p>

        <FloatingLabelInput
          type="email"
          label="Email Address"
          name="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <button type="submit" className="w-full bg-teal-500 text-white font-semibold py-3 rounded-xl hover:bg-teal-600 transition-colors" onClick={handleSubmit}>
          Send Reset Link
        </button>

        {message && <p className="text-center text-sm font-medium mt-4 text-red-500">{message}</p>}

        <div className="text-center text-gray-600 mt-6">
          <Link to="/login" className="text-teal-600 font-medium hover:underline">
            Back to Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
