import { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import toast from 'react-hot-toast';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getUsers({ limit: 50 }),
      ]);
      setStats(statsRes.data.data.stats);
      setUsers(usersRes.data.data.users);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await adminAPI.updateUserRole(userId, newRole);
      toast.success('User role updated');
      loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update role');
    }
  };

  const handleDeactivate = async (userId) => {
    if (!confirm('Are you sure you want to deactivate this user?')) return;
    try {
      await adminAPI.deactivateUser(userId);
      toast.success('User deactivated');
      loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to deactivate user');
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="admin-panel" id="admin-page">
      <div className="admin-header">
        <h1>Admin Panel 🛡️</h1>
        <p>Manage users, view system statistics, and monitor activity</p>
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={`admin-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users ({users.length})
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && stats && (
        <div>
          <div className="stats-grid">
            <div className="stat-card stat-blue">
              <div className="stat-icon">👥</div>
              <div className="stat-value">{stats.totalUsers}</div>
              <div className="stat-label">Total Users</div>
            </div>
            <div className="stat-card stat-green">
              <div className="stat-icon">✓</div>
              <div className="stat-value">{stats.activeUsers}</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-card stat-peach">
              <div className="stat-icon">📋</div>
              <div className="stat-value">{stats.totalTasks}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
          </div>

          <div className="stats-grid" style={{ marginTop: '1rem' }}>
            <div className="stat-card stat-yellow">
              <div className="stat-icon">⏳</div>
              <div className="stat-value">{stats.tasksByStatus?.pending || 0}</div>
              <div className="stat-label">Pending Tasks</div>
            </div>
            <div className="stat-card stat-blue">
              <div className="stat-icon">🔄</div>
              <div className="stat-value">{stats.tasksByStatus?.['in-progress'] || 0}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-card stat-green">
              <div className="stat-icon">✅</div>
              <div className="stat-value">{stats.tasksByStatus?.completed || 0}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div style={{ overflowX: 'auto' }}>
          <table className="user-table" id="admin-user-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                    {u.name}
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`role-badge ${u.role}`}>{u.role}</span>
                  </td>
                  <td>
                    <span className={u.isActive ? 'status-active' : 'status-inactive'}>
                      {u.isActive ? '● Active' : '● Inactive'}
                    </span>
                  </td>
                  <td>{formatDate(u.createdAt)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() =>
                          handleRoleChange(
                            u._id,
                            u.role === 'admin' ? 'user' : 'admin'
                          )
                        }
                        title={`Make ${u.role === 'admin' ? 'User' : 'Admin'}`}
                      >
                        {u.role === 'admin' ? '→ User' : '→ Admin'}
                      </button>
                      {u.isActive && (
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeactivate(u._id)}
                          title="Deactivate"
                        >
                          Deactivate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
