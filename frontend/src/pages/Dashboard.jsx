import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { taskAPI } from '../services/api';
import TaskModal from '../components/TaskModal';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: '',
    page: 1,
  });
  const [pagination, setPagination] = useState(null);

  const fetchTasks = useCallback(async () => {
    try {
      const params = { page: filters.page, limit: 10 };
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search) params.search = filters.search;

      const res = await taskAPI.getAll(params);
      setTasks(res.data.data.tasks);
      setPagination(res.data.pagination);
    } catch (error) {
      toast.error('Failed to load tasks');
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await taskAPI.getStats();
      setStats(res.data.data.stats);
    } catch (error) {
      console.error('Stats error:', error);
    }
  }, []);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchTasks(), fetchStats()]);
      setLoading(false);
    };
    loadData();
  }, [fetchTasks, fetchStats]);

  const handleSaveTask = async (formData, taskId) => {
    if (taskId) {
      await taskAPI.update(taskId, formData);
    } else {
      await taskAPI.create(formData);
    }
    fetchTasks();
    fetchStats();
  };

  const handleDeleteTask = async (taskId) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      await taskAPI.delete(taskId);
      toast.success('Task deleted');
      fetchTasks();
      fetchStats();
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  const handleEditTask = (task) => {
    setEditTask(task);
    setModalOpen(true);
  };

  const handleNewTask = () => {
    setEditTask(null);
    setModalOpen(true);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const statusBadgeClass = (status) => {
    const map = {
      pending: 'badge-pending',
      'in-progress': 'badge-in-progress',
      completed: 'badge-completed',
    };
    return `task-badge ${map[status] || ''}`;
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="dashboard" id="dashboard-page">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name} 👋</h1>
        <p>Here's an overview of your tasks</p>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="stats-grid">
          <div className="stat-card stat-blue">
            <div className="stat-icon">📊</div>
            <div className="stat-value">{stats.total || 0}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-card stat-yellow">
            <div className="stat-icon">⏳</div>
            <div className="stat-value">{stats.pending || 0}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card stat-peach">
            <div className="stat-icon">🔄</div>
            <div className="stat-value">{stats.inProgress || 0}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card stat-green">
            <div className="stat-icon">✅</div>
            <div className="stat-value">{stats.completed || 0}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card stat-red">
            <div className="stat-icon">🔥</div>
            <div className="stat-value">{stats.highPriority || 0}</div>
            <div className="stat-label">High Priority</div>
          </div>
        </div>
      )}

      {/* Task Controls */}
      <div className="task-controls">
        <div className="task-filters">
          <button
            className={`filter-btn ${!filters.status ? 'active' : ''}`}
            onClick={() => handleFilterChange('status', '')}
          >
            All
          </button>
          <button
            className={`filter-btn ${filters.status === 'pending' ? 'active' : ''}`}
            onClick={() => handleFilterChange('status', 'pending')}
          >
            Pending
          </button>
          <button
            className={`filter-btn ${filters.status === 'in-progress' ? 'active' : ''}`}
            onClick={() => handleFilterChange('status', 'in-progress')}
          >
            In Progress
          </button>
          <button
            className={`filter-btn ${filters.status === 'completed' ? 'active' : ''}`}
            onClick={() => handleFilterChange('status', 'completed')}
          >
            Completed
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <input
            type="text"
            className="search-input"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            id="task-search"
          />
          <button
            className="btn btn-primary"
            onClick={handleNewTask}
            id="new-task-btn"
          >
            + New Task
          </button>
        </div>
      </div>

      {/* Task List */}
      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No tasks yet</h3>
            <p>Create your first task to get started</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="task-card"
              id={`task-${task._id}`}
            >
              <div className={`task-priority-indicator ${task.priority}`}></div>
              <div className="task-content">
                <div className="task-title">{task.title}</div>
                {task.description && (
                  <div className="task-description">{task.description}</div>
                )}
              </div>
              <div className="task-meta">
                <span className={statusBadgeClass(task.status)}>
                  {task.status}
                </span>
                {task.dueDate && (
                  <span className="task-due">
                    Due: {formatDate(task.dueDate)}
                  </span>
                )}
              </div>
              <div className="task-actions">
                <button
                  className="btn-icon"
                  title="Edit"
                  onClick={() => handleEditTask(task)}
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  title="Delete"
                  onClick={() => handleDeleteTask(task._id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={!pagination.hasPrev}
            onClick={() =>
              setFilters((prev) => ({ ...prev, page: prev.page - 1 }))
            }
          >
            ← Previous
          </button>
          <span className="page-info">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            disabled={!pagination.hasNext}
            onClick={() =>
              setFilters((prev) => ({ ...prev, page: prev.page + 1 }))
            }
          >
            Next →
          </button>
        </div>
      )}

      {/* Task Modal */}
      {modalOpen && (
        <TaskModal
          task={editTask}
          onClose={() => {
            setModalOpen(false);
            setEditTask(null);
          }}
          onSave={handleSaveTask}
        />
      )}
    </div>
  );
};

export default Dashboard;
