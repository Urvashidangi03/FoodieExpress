import { Link } from 'react-router-dom';
import { useState } from 'react';
import '../styles/theme.css';
import '../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserLogin = () => {

  const navigate = useNavigate();
 
  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target[0].value;
    const password = e.target[1].value;

    const response = await axios.post('http://localhost:3000/api/auth/user/login', {
      email,
      password
    }, {
      withCredentials: true
    });
    console.log(response.data);

    navigate("/");
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">User Login</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="auth-button">
            Login
          </button>
        </form>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
          <Link to="/user/register" className="auth-link">
            Don't have an account? Register here
          </Link>
          <Link to="/food-partner/login" className="auth-link">
            Login as Food Partner
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
