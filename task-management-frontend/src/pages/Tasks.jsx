import { useEffect, useMemo, useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  Plus,
  Search,
  RefreshCw,
  ListTodo,
  LayoutDashboard,
} from "lucide-react";

import api from "../services/api";

import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

const Tasks = () => {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Fetch tasks
  const fetchTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/tasks");

      setTasks(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create form
  const openCreateForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  // Edit form
  const openEditForm = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  // Close form
  const closeForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  // Save task
  const handleSaveTask = async (formData) => {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      if (editingTask) {
        const response = await api.put(`/tasks/${editingTask.id}`, formData);

        setTasks((previousTasks) =>
          previousTasks.map((task) =>
            task.id === editingTask.id ? response.data : task,
          ),
        );

        setSuccess("Task updated successfully.");
      } else {
        const response = await api.post("/tasks", formData);

        setTasks((previousTasks) => [response.data, ...previousTasks]);

        setSuccess("Task created successfully.");
      }

      closeForm();
    } catch (err) {
      throw new Error(err.response?.data?.message || "Unable to save task.");
    } finally {
      setSaving(false);
    }
  };

  // Delete task
  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await api.delete(`/tasks/${taskId}`);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== taskId),
      );

      setSuccess("Task deleted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  };

  // Update status
  const handleStatusChange = async (taskId, newStatus) => {
    setError("");
    setSuccess("");

    const previousTasks = tasks;

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task,
      ),
    );

    try {
      const response = await api.patch(`/tasks/${taskId}/status`, {
        status: newStatus,
      });

      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === taskId ? response.data : task)),
      );

      setSuccess("Task status updated successfully.");
    } catch (err) {
      setTasks(previousTasks);

      setError(err.response?.data?.message || "Unable to update task status.");
    }
  };

  // Search and filter
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(search) ||
        (task.description || "").toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "ALL" || task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchTerm, statusFilter]);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-1 hover:text-blue-400"
            >
              <LayoutDashboard size={15} />
              Dashboard
            </button>

            <span>/</span>

            <span className="text-white">Tasks</span>
          </div>

          <h1 className="text-3xl font-bold text-white">My Tasks</h1>

          <p className="text-slate-400 mt-2">
            Organize, track and complete your work.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold text-white transition"
        >
          <Plus size={19} />
          Add New Task
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-5 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
          {error}
        </div>
      )}

      {/* Success */}
      {success && (
        <div className="mb-5 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400">
          {success}
        </div>
      )}

      {/* Search and filter */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-3 text-slate-500"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tasks..."
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-11 pr-4 text-white outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-blue-500"
          >
            <option value="ALL">All Tasks</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>

          <button
            onClick={fetchTasks}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 disabled:opacity-50"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        <p className="text-sm text-slate-400 mt-4">
          <ListTodo size={16} className="inline mr-2" />
          Showing {filteredTasks.length} of {tasks.length} tasks
        </p>
      </div>

      {/* Task list */}
      {loading ? (
        <div className="text-center py-20 text-slate-400">
          Loading your tasks...
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl py-16 px-5 text-center">
          <ListTodo size={35} className="text-slate-500 mx-auto mb-5" />

          <h2 className="text-xl font-semibold text-white">
            {tasks.length === 0 ? "No tasks yet" : "No matching tasks"}
          </h2>

          <p className="text-slate-400 mt-2">
            {tasks.length === 0
              ? "Create your first task to get started."
              : "Try changing your search or filter."}
          </p>

          {tasks.length === 0 && (
            <button
              onClick={openCreateForm}
              className="mt-6 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-medium text-white"
            >
              Create Your First Task
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={openEditForm}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {/* Task modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={handleSaveTask}
        editingTask={editingTask}
        saving={saving}
      />
    </div>
  );
};

export default Tasks;
