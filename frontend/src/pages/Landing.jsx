import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <section className="landing" id="landing-page">
      <span className="landing-badge">🚀 Built for Scale</span>

      <h1>
        Task Management
        <br />
        <span className="gradient-text">Reimagined</span>
      </h1>

      <p className="landing-subtitle">
        A secure, scalable REST API with JWT authentication, role-based access
        control, and a beautiful dashboard. Built with modern best practices.
      </p>

      <div className="landing-buttons">
        <Link to="/register" className="btn btn-primary btn-lg" id="landing-get-started">
          Get Started Free
        </Link>
        <a
          href="/api-docs"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-lg"
          id="landing-api-docs"
        >
          Explore API Docs
        </a>
      </div>

      <div className="landing-features">
        <div className="feature-card">
          <div
            className="feature-icon"
            style={{ background: 'rgba(137, 180, 250, 0.15)', color: 'var(--accent-primary)' }}
          >
            🔐
          </div>
          <h3>JWT Authentication</h3>
          <p>
            Secure user registration and login with bcrypt password hashing
            and token-based authentication.
          </p>
        </div>

        <div className="feature-card">
          <div
            className="feature-icon"
            style={{ background: 'rgba(203, 166, 247, 0.15)', color: 'var(--accent-secondary)' }}
          >
            👥
          </div>
          <h3>Role-Based Access</h3>
          <p>
            Granular permissions with user and admin roles. Admins can manage
            users and view all resources.
          </p>
        </div>

        <div className="feature-card">
          <div
            className="feature-icon"
            style={{ background: 'rgba(166, 227, 161, 0.15)', color: 'var(--accent-green)' }}
          >
            📋
          </div>
          <h3>Full CRUD Operations</h3>
          <p>
            Complete task management with filtering, pagination, search, and
            real-time statistics.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Landing;
