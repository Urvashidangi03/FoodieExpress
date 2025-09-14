import { Link } from 'react-router-dom';
import '../styles/theme.css';
import '../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PartnerRegister = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = e.target[0].value;  // Owner/Partner name
    const email = e.target[1].value;
    const phoneNo = e.target[2].value;
    const password = e.target[3].value;

    try {
      console.log('Sending registration data:', { name, email, phoneNo, password });
      const response = await axios.post('http://localhost:3000/api/auth/foodpartner/register', {
        name,
        email,
        phoneNo,
        password
      }, {
        withCredentials: true
      });
      console.log('Registration successful:', response.data);
      navigate('/create-food');
    } catch (error) {
      console.error('Registration error:', error.response?.data || error.message);
      alert(error.response?.data?.message || 'Registration failed. Please try again.');
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Partner Registration</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter your full name"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter business email"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              className="form-input"
              placeholder="Enter phone number"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Create a password"
            />
          </div>
          <button type="submit" className="auth-button">
            Register as Partner
          </button>
        </form>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
          <Link to="/food-partner/login" className="auth-link">
            Already a partner? Login here
          </Link>
          <Link to="/user/register" className="auth-link">
            Switch to User Registration
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PartnerRegister;
