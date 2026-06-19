import React, { useState, useEffect, useCallback } from 'react';
import { Plus, ClipboardList, AlertCircle, RefreshCw } from 'lucide-react';
import { api } from './utils/api';
import StatsPanel from './components/StatsPanel';
import FilterPanel from './components/FilterPanel';
import TaskCard from './components/TaskCard';
import TaskFormModal from './components/TaskFormModal';

function App() {
  // 1. Task lists and stats state
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0, overdue: 0 });

  // 2. Filters and sorting state
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('all');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('due_date_asc');

  // 3. UI feedback states
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 4. Modal/Form operations state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [backendErrors, setBackendErrors] = useState(null);

  // API Call: Fetch stats
  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const res = await api.getStats();
      if (res.success) {
        setStats(res.stats);
      }
    } catch (err) {
      console.error('Error fetching task statistics:', err);
      // We don't block the main tasks list if stats fail, just log it.
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // API Call: Fetch tasks
  const loadTasks = useCallback(async (searchQuery = search) => {
    setLoading(true);
    try {
      const res = await api.getTasks({
        search: searchQuery,
        priority,
        status,
        sort
      });
      if (res.success) {
        setTasks(res.data);
        setError(null);
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError(err.message || 'Failed to load tasks. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  }, [priority, status, sort]);

  // Debounced search trigger to limit API calls on rapid typing
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      loadTasks(search);
    }, 350);

    return () => clearTimeout(delayDebounce);
  }, [search, loadTasks]);

  // Trigger stats load and task load on mount or layout updates
  useEffect(() => {
    loadStats();
  }, [tasks.length, loadStats]);

  // Force re-fetch helper
  const handleRefresh = () => {
    loadTasks(search);
    loadStats();
  };

  // CRUD operation: Toggle completion
  const handleToggleStatus = async (id, nextStatus) => {
    try {
      const res = await api.updateTask(id, { status: nextStatus });
      if (res.success) {
        // Optimize UI state update immediately without refetching the whole list
        setTasks(prevTasks =>
          prevTasks.map(t => (t._id === id ? { ...t, status: nextStatus } : t))
        );
        loadStats();
      }
    } catch (err) {
      setError(`Failed to update status: ${err.message}`);
    }
  };

  // CRUD operation: Delete task
  const handleDeleteTask = async (id) => {
    try {
      const res = await api.deleteTask(id);
      if (res.success) {
        setTasks(prevTasks => prevTasks.filter(t => t._id !== id));
        loadStats();
      }
    } catch (err) {
      setError(`Failed to delete task: ${err.message}`);
    }
  };

  // CRUD operation: Open Form for editing
  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setBackendErrors(null);
    setIsModalOpen(true);
  };

  // CRUD operation: Open Form for creation
  const handleOpenCreate = () => {
    setEditingTask(null);
    setBackendErrors(null);
    setIsModalOpen(true);
  };

  // CRUD operation: Submit (Post or Put)
  const handleFormSubmit = async (taskData) => {
    try {
      let res;
      if (editingTask) {
        res = await api.updateTask(editingTask._id, taskData);
      } else {
        res = await api.createTask(taskData);
      }

      if (res.success) {
        setIsModalOpen(false);
        setEditingTask(null);
        setBackendErrors(null);
        // Refresh tasks and stats
        loadTasks(search);
        loadStats();
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      if (err.errors) {
        setBackendErrors(err.errors);
      } else {
        setError(`Failed to save task: ${err.message}`);
      }
    }
  };

  return (
    <main className="app-container">
      {/* Top Header */}
      <header className="app-header">
        <div className="brand-section">
          <span className="brand-logo" role="img" aria-label="Graduate Cap logo">🎓</span>
          <div>
            <h1 className="app-title">Academic Task Tracker</h1>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              Manage study loads, track deadlines, and crush your academic goals.
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            className="btn btn-secondary" 
            onClick={handleRefresh}
            title="Refresh database"
            aria-label="Refresh tasks data"
          >
            <RefreshCw size={18} />
          </button>
          <button 
            className="btn btn-primary header-add-btn" 
            onClick={handleOpenCreate}
            aria-label="Add a new academic task"
          >
            <Plus size={18} />
            <span>New Task</span>
          </button>
        </div>
      </header>

      {/* Global Error Banner */}
      {error && (
        <div className="error-banner" role="alert">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
          <button 
            className="error-close-btn" 
            onClick={() => setError(null)}
            aria-label="Dismiss error"
          >
            &times;
          </button>
        </div>
      )}

      {/* Stats Counter Section */}
      <StatsPanel stats={stats} loading={statsLoading} />

      {/* Filter and Query Section */}
      <FilterPanel
        search={search}
        setSearch={setSearch}
        priority={priority}
        setPriority={setPriority}
        status={status}
        setStatus={setStatus}
        sort={sort}
        setSort={setSort}
      />

      {/* Main Task List Panel */}
      <section aria-label="Tasks list">
        <div className="task-list-header">
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Tasks</h2>
          <span className="task-list-count">
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} found
          </span>
        </div>

        {loading ? (
          /* Loading Indicator State */
          <div className="state-panel glass-panel">
            <div className="loading-spinner" aria-hidden="true"></div>
            <p className="state-message">Fetching study scheduler details...</p>
          </div>
        ) : tasks.length === 0 ? (
          /* Empty List State */
          <div className="state-panel glass-panel">
            <ClipboardList className="state-icon" aria-hidden="true" />
            <h3 className="state-title">No tasks match your filters</h3>
            <p className="state-message">
              Great job! Your academic schedule is clear, or you can try widening your filters or creating a new task to get started.
            </p>
            <button 
              className="btn btn-primary" 
              onClick={handleOpenCreate}
              style={{ marginTop: '0.5rem' }}
            >
              <Plus size={16} />
              <span>Create a Task</span>
            </button>
          </div>
        ) : (
          /* Tasks List Renders */
          <div className="tasks-container">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggleStatus={handleToggleStatus}
                onEdit={handleOpenEdit}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </section>

      {/* Task Creation & Editing Dialog Form */}
      <TaskFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
        task={editingTask}
        backendErrors={backendErrors}
      />
    </main>
  );
}

export default App;
