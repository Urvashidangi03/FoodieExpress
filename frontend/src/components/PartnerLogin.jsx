import { Link } from 'react-router-dom';
import '../styles/theme.css';
import '../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PartnerLogin = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target[0].value;
    const password = e.target[1].value;

    const response = await axios.post('http://localhost:3000/api/auth/foodpartner/login', {
      email,
      password
    },{withCredentials: true})
    .then((response) => {
      console.log(response.data);
      navigate('/create-food');
    }).catch((error) => {
      console.error('There was an error!', error);
      alert('Login failed. Please try again.');
    });
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Partner Login</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Business Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your business email"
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
          <Link to="/food-partner/register" className="auth-link">
            Want to become a partner? Register here
          </Link>
          <Link to="/user/login" className="auth-link">
            Switch to User Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PartnerLogin;
