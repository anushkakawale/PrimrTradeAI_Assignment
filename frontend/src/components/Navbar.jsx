import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="navbar" id="main-navbar">
      <Link to="/" className="navbar-brand">
        <span className="logo-icon">PT</span>
        <span>PrimeTrade</span>
      </Link>

      <div className="navbar-links">
        {isAuthenticated ? (
          <>
            <div className="nav-user-info">
              <div className="nav-user-avatar">{getInitials(user?.name)}</div>
              <div>
                <div className="nav-user-name">{user?.name}</div>
                <span className={`nav-user-role ${user?.role}`}>
                  {user?.role}
                </span>
              </div>
            </div>
            <Link
              to="/dashboard"
              className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
              id="nav-dashboard"
            >
              Dashboard
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
                id="nav-admin"
              >
                Admin
              </Link>
            )}
            <a
              href="/api-docs"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
              id="nav-api-docs"
            >
              API Docs
            </a>
            <button
              className="nav-btn nav-btn-ghost"
              onClick={handleLogout}
              id="nav-logout"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="nav-btn nav-btn-ghost"
              id="nav-login"
              style={{ textDecoration: 'none', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="nav-btn nav-btn-primary"
              id="nav-register"
              style={{ textDecoration: 'none' }}
            >
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
