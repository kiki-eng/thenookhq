import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BrandLink } from './Layout';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="site-nav">
      <div className="container">
        <BrandLink to="/" />
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>

          {isAuthenticated ? (
            <>
              {user.role === 'admin' ? (
                <li><Link to="/admin">Admin</Link></li>
              ) : (
                <>
                  <li><Link to="/dashboard">Dashboard</Link></li>
                  <li><Link to="/programs">Programs</Link></li>
                </>
              )}
              <li>
                <button type="button" className="link-button" onClick={handleLogout}>
                  Sign Out
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/signup">Register</Link></li>
              <li><Link to="/login">Sign In</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
