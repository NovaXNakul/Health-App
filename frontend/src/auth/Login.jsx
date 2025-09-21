import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import show from "../assets/show.svg";
import unshow from "../assets/disable.svg";
import { useAuth } from '../context/AuthContext';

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

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('patient'); // Default role

  const navigate = useNavigate();
  const { login } = useAuth();

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`https://jeevaloop.onrender.com/auth/login`, { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.user.role);
      login(res.data.user);
      alert('Login successful!');
      if (role === 'patient') {
        navigate('/patient-dashboard');
      } else {
        navigate('/doctor-dashboard');
      }
      
    } catch (err) {
      console.error(err);
      alert('Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleLogin} className="bg-white p-8 md:p-12 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-4xl font-semibold text-center mb-2 text-gray-800">Login</h2>
        <p className="text-center text-gray-600 mb-8">
          Welcome back! Log in to access your{' '}
          <span className="text-teal-500 font-semibold">healthcare dashboard</span>.
        </p>

        <FloatingLabelInput
          type="email"
          label="Email Address"
          name="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <FloatingLabelInput
          type={showPassword ? 'text' : 'password'}
          label="Password"
          name="password"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
          rightIcon={
            <img
              src={showPassword ? show : unshow}
              alt={showPassword ? "Hide password" : "Show password"}
              className="w-6 h-6"
            />
          }
          onRightIconClick={togglePasswordVisibility}
        />

        <div className="flex justify-end mb-6">
          <Link to="/forgot-password" className="text-teal-600 hover:underline text-sm font-medium">Forgot password?</Link>
        </div>

        <button type="submit" className="w-full bg-teal-500 text-white font-semibold py-3 rounded-xl hover:bg-teal-600 transition-colors">
          Login
        </button>

        <div className="text-center text-gray-600 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-teal-600 font-medium hover:underline">
            Register here
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
