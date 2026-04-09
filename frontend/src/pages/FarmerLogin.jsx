import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import GlassCard from '../components/GlassCard';

export default function FarmerLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    identifier: '',
    password: ''
  });

  useEffect(() => {
    // Auto-fill if data is saved in localStorage (simplified for glassmorphism layout)
    const savedData = {
      identifier: localStorage.getItem('farmer-identifier') || '',
      password: '' // Never cache passwords
    };
    setFormData(savedData);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save data to localStorage on form submit
    localStorage.setItem('farmer-identifier', formData.identifier);
    
    // Redirect to home after 'login'
    navigate('/');
  };

  return (
    <>
      <Navbar />
      <div className="login-wrapper">
        <GlassCard className="login-box">
          <h2>Farmer Login</h2>
          <p>Access your portal with email or mobile.</p>
          <form onSubmit={handleSubmit} className="vertical-form">
            <div className="input-group">
                <label htmlFor="identifier">Email or Mobile Number</label>
                <input type="text" id="identifier" name="identifier" value={formData.identifier} onChange={handleChange} placeholder="Enter email or mobile" required className="skeuo-input" />
            </div>

            <div className="input-group">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" required className="skeuo-input" />
            </div>

            <button type="submit" className="login-button skeuo-button">Login</button>
          </form>

          <div className="extras">
              <p>New farmer? <Link to="/register">Register here</Link></p>
          </div>
        </GlassCard>
      </div>
    </>
  );
}
