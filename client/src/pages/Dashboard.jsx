
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";

import {
  Plus,
  Search,
  CheckCircle2,
  Clock,
  ListTodo,
  LogOut,
  Trash2,
  Pencil,
  X,
  CalendarDays,
  ArrowUpDown,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  const fetchTasks = async (showLoader = false) => {
    if (showLoader) setLoading(true);

    try {
      const response = await API.get("/tasks");
      setTasks(response.data.tasks || []);
      setError("");
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load tasks. Please check your connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks(true);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload = {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        dueDate: formData.dueDate || null,
      };

      if (editingId) {
        await API.put(`/tasks/${editingId}`, payload);
      } else {
        await API.post("/tasks", payload);
      }

      closeForm();
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save task. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (task) => {
    setError("");

    setFormData({
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "Medium",
      status: task.status || "Pending",
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
    });

    setEditingId(task._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      setError("");
      await API.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete task. Please try again."
      );
    }
  };

  const handleStatusChange = async (task, status) => {
    try {
      setError("");

      await API.put(`/tasks/${task._id}`, { status });
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update task status. Please try again."
      );
    }
  };

  const isOverdue = (task) => {
    if (!task.dueDate || task.status === "Completed") return false;

    const dueDate = new Date(task.dueDate);
    const today = new Date();

    dueDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    return dueDate < today;
  };

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const priorityRank = {
    High: 3,
    Medium: 2,
    Low: 1,
  };

  const filteredTasks = useMemo(() => {
    let result = tasks.filter((task) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        task.title?.toLowerCase().includes(searchText) ||
        task.description?.toLowerCase().includes(searchText);

      const matchesFilter =
        filter === "All" || task.status === filter;

      return matchesSearch && matchesFilter;
    });

    result = [...result].sort((a, b) => {
      if (sortBy === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      if (sortBy === "dueDate") {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }

      if (sortBy === "priority") {
        return (
          (priorityRank[b.priority] || 0) -
          (priorityRank[a.priority] || 0)
        );
      }

      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return result;
  }, [tasks, search, filter, sortBy]);

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const overdue = tasks.filter(isOverdue).length;

  const completionRate = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-mark">T</span>
          <span>TaskFlow</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <div className="sidebar-link active">
          <ListTodo size={18} />
          <span>My Tasks</span>
        </div>

        <div className="sidebar-bottom">
          <div className="user-info">
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>

            <div className="user-details">
              <strong>{user?.name}</strong>
              <small>Personal workspace</small>
            </div>
          </div>

          <button className="logout-button" onClick={logout}>
            <LogOut size={17} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>My Tasks</h1>
            <p className="dashboard-subtitle">
              Keep your day organized and moving forward.
            </p>
          </div>

          <button
            className="add-task-button"
            onClick={() => {
              setError("");
              setEditingId(null);
              setFormData(emptyForm);
              setShowForm(true);
            }}
          >
            <Plus size={18} />
            Add task
          </button>
        </header>

        {error && (
          <div className="dashboard-error" role="alert">
            <AlertCircle size={18} />
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error"
            >
              <X size={17} />
            </button>
          </div>
        )}

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon peach">
              <ListTodo size={20} />
            </div>
            <p>Total tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <Clock size={20} />
            </div>
            <p>In progress</p>
            <h2>{inProgress}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle2 size={20} />
            </div>
            <p>Completed</p>
            <h2>{completed}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon yellow">
              <AlertCircle size={20} />
            </div>
            <p>Overdue</p>
            <h2>{overdue}</h2>
          </div>
        </section>

        <section className="progress-section">
          <div className="progress-heading">
            <div>
              <div className="progress-title">
                <TrendingUp size={18} />
                <h3>Overall progress</h3>
              </div>
              <p>
                {completed} of {tasks.length} tasks completed
              </p>
            </div>

            <strong>{completionRate}%</strong>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={completionRate}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label="Task completion progress"
          >
            <div
              className="progress-fill"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </section>

        <section className="tasks-section">
          <div className="tasks-toolbar">
            <div>
              <h2>All tasks</h2>
              <p>Manage and track your work</p>
            </div>

            <div className="task-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="task-controls">
            <div className="filter-tabs">
              {["All", "Pending", "In Progress", "Completed"].map(
                (status) => (
                  <button
                    key={status}
                    className={filter === status ? "filter-active" : ""}
                    onClick={() => setFilter(status)}
                  >
                    {status}
                    {status === "All" && (
                      <span className="filter-count">{tasks.length}</span>
                    )}
                  </button>
                )
              )}
            </div>

            <div className="sort-control">
              <ArrowUpDown size={16} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort tasks"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="dueDate">Due date</option>
                <option value="priority">Priority</option>
              </select>
            </div>
          </div>

          {showForm && (
            <form className="task-form" onSubmit={handleSubmit}>
              <div className="form-heading">
                <div>
                  <h3>{editingId ? "Edit task" : "Create a new task"}</h3>
                  <p>
                    {editingId
                      ? "Update the details of your task."
                      : "Add the details to organize your work."}
                  </p>
                </div>

                <button
                  type="button"
                  className="close-form"
                  onClick={closeForm}
                  aria-label="Close form"
                >
                  <X size={19} />
                </button>
              </div>

              <label htmlFor="task-title">Task title</label>
              <input
                id="task-title"
                name="title"
                placeholder="What needs to be done?"
                value={formData.title}
                onChange={handleChange}
                maxLength={120}
                required
              />

              <label htmlFor="task-description">Description</label>
              <textarea
                id="task-description"
                name="description"
                placeholder="Add some details..."
                value={formData.description}
                onChange={handleChange}
                rows={3}
              />

              <div className="form-row">
                <div>
                  <label htmlFor="task-priority">Priority</label>
                  <select
                    id="task-priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="task-status">Status</label>
                  <select
                    id="task-status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>

              <label htmlFor="task-due-date">Due date</label>
              <input
                id="task-due-date"
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
              />

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="add-task-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Save changes"
                    : "Create task"}
                </button>
              </div>
            </form>
          )}

          {loading ? (
            <div className="empty-state">
              <p>Loading your tasks...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <ListTodo size={34} />
              </div>

              <h3>
                {search || filter !== "All"
                  ? "No matching tasks"
                  : "Your workspace is clear"}
              </h3>

              <p>
                {search || filter !== "All"
                  ? "Try changing your search or filter."
                  : "Create your first task and start organizing your work."}
              </p>

              {!search && filter === "All" && (
                <button
                  className="add-task-button"
                  onClick={() => setShowForm(true)}
                >
                  <Plus size={17} />
                  Create your first task
                </button>
              )}
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article
                  className={`task-card ${
                    isOverdue(task) ? "task-overdue" : ""
                  }`}
                  key={task._id}
                >
                  <div className="task-card-content">
                    <div className="task-main-info">
                      <h3>{task.title}</h3>
                      {task.description && <p>{task.description}</p>}
                    </div>

                    <div className="task-meta">
                      <span
                        className={`priority ${task.priority?.toLowerCase()}`}
                      >
                        {task.priority || "Medium"} priority
                      </span>

                      <select
                        className="status-select"
                        value={task.status || "Pending"}
                        onChange={(e) =>
                          handleStatusChange(task, e.target.value)
                        }
                        aria-label={`Change status for ${task.title}`}
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>

                      {task.dueDate && (
                        <span
                          className={`due-date ${
                            isOverdue(task) ? "overdue-label" : ""
                          }`}
                        >
                          {isOverdue(task) ? (
                            <AlertCircle size={14} />
                          ) : (
                            <CalendarDays size={14} />
                          )}
                          {isOverdue(task) ? "Overdue: " : "Due: "}
                          {formatDate(task.dueDate)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="task-actions">
                    <button
                      onClick={() => handleEdit(task)}
                      title="Edit task"
                      aria-label={`Edit ${task.title}`}
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => handleDelete(task._id)}
                      title="Delete task"
                      aria-label={`Delete ${task.title}`}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
