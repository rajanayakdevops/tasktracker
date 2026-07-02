import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import { useTasks } from "./hooks/useTasks";
import { createTask, updateTask, deleteTask } from "./api/tasks";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";
import Filters from "./components/Filters";
import Modal from "./components/Modal";
import "./App.css";

export default function App() {
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    sortBy: "createdAt",
    order: "desc",
  });
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const { tasks, loading, error, refetch } = useTasks(filters);

  const handleCreate = async (data) => {
    try {
      await createTask(data);
      toast.success("Task created!");
      setShowForm(false);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create task");
    }
  };

  const handleUpdate = async (data) => {
    try {
      await updateTask(editingTask._id, data);
      toast.success("Task updated!");
      setEditingTask(null);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await deleteTask(id);
      toast.success("Task deleted!");
      refetch();
    } catch {
      toast.error("Failed to delete task");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateTask(id, { status });
      toast.success("Status updated!");
      refetch();
    } catch {
      toast.error("Failed to update status");
    }
  };

  const stats = {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  return (
    <div className="app">
      <Toaster position="top-right" />

      <header className="header">
        <div className="header-content">
          <h1>Task Tracker</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + New Task
          </button>
        </div>
      </header>

      <main className="main">
        <div className="stats">
          <div className="stat-card">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card stat-todo">
            <span className="stat-number">{stats.todo}</span>
            <span className="stat-label">To Do</span>
          </div>
          <div className="stat-card stat-progress">
            <span className="stat-number">{stats.inProgress}</span>
            <span className="stat-label">In Progress</span>
          </div>
          <div className="stat-card stat-done">
            <span className="stat-number">{stats.done}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>

        <Filters filters={filters} onChange={setFilters} />

        {loading && <div className="loading">Loading tasks...</div>}
        {error && <div className="error-banner">{error}</div>}

        {!loading && !error && tasks.length === 0 && (
          <div className="empty-state">
            <p>No tasks found. Create your first task!</p>
          </div>
        )}

        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={setEditingTask}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      </main>

      {showForm && (
        <Modal title="New Task" onClose={() => setShowForm(false)}>
          <TaskForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
        </Modal>
      )}

      {editingTask && (
        <Modal title="Edit Task" onClose={() => setEditingTask(null)}>
          <TaskForm
            initialData={editingTask}
            onSubmit={handleUpdate}
            onCancel={() => setEditingTask(null)}
          />
        </Modal>
      )}
    </div>
  );
}
