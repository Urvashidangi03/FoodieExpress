import { Link } from 'react-router-dom';
import '../styles/theme.css';
import '../styles/auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserRegister = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullName = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;

    try {
      console.log('Sending registration data:', { fullName, email, password });
      const response = await axios.post('http://localhost:3000/api/auth/user/register', {
        fullName,
        email,
        password
      }, {
        withCredentials: true // This is needed to handle cookies
      });
      console.log('Registration successful:', response.data);
      navigate("/");
    } catch (error) {
      console.error('Registration error:', error.response?.data || error.message);
      // You might want to show this error to the user in the UI
    }
  }
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">User Registration</h1>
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
              placeholder="Enter your email"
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
            Register
          </button>
        </form>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
          <Link to="/user/login" className="auth-link">
            Already have an account? Login here
          </Link>
          <Link to="/food-partner/register" className="auth-link">
            Want to register as a Food Partner?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
