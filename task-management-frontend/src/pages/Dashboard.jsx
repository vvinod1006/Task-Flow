import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ListTodo,
  Clock,
  CircleCheck,
  AlertTriangle,
  Plus,
  ArrowRight,
  Activity,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalTasks: 0,
    todoTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0,
    overdueTasks: 0,
  });

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [dashboardResponse, tasksResponse] = await Promise.all([
          api.get("/dashboard"),
          api.get("/tasks"),
        ]);

        setStats(dashboardResponse.data);
        setTasks(tasksResponse.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load dashboard information.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const completionPercentage =
    stats.totalTasks > 0
      ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
      : 0;

  const statCards = [
    {
      title: "Total Tasks",
      value: stats.totalTasks,
      icon: ListTodo,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "To Do",
      value: stats.todoTasks,
      icon: Clock,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
    },
    {
      title: "In Progress",
      value: stats.inProgressTasks,
      icon: Activity,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      title: "Completed",
      value: stats.completedTasks,
      icon: CircleCheck,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
  ];

  if (loading) {
    return (
      <div className="text-center py-20 text-slate-400">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Welcome, {user?.fullName || "User"}!
          </h1>

          <p className="text-slate-400 mt-2">
            Here's an overview of your productivity.
          </p>
        </div>

        <button
          onClick={() => navigate("/tasks")}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold text-white transition"
        >
          <Plus size={19} />
          Manage Tasks
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6"
            >
              <div className="flex items-center justify-between">
                <p className="text-slate-400 text-sm">{card.title}</p>

                <div className={`${card.bg} p-3 rounded-lg`}>
                  <Icon className={card.color} size={22} />
                </div>
              </div>

              <h2 className="text-3xl font-bold text-white mt-5">
                {card.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-8">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Recent Tasks</h2>

            <button
              onClick={() => navigate("/tasks")}
              className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm"
            >
              View all
              <ArrowRight size={16} />
            </button>
          </div>

          {tasks.length === 0 ? (
            <div className="text-center py-10">
              <ListTodo size={35} className="text-slate-500 mx-auto mb-3" />

              <p className="text-slate-400">No tasks available yet.</p>

              <button
                onClick={() => navigate("/tasks")}
                className="mt-4 text-blue-400 hover:text-blue-300"
              >
                Create your first task
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {[...tasks]
                .sort((a, b) => b.id - a.id)
                .slice(0, 5)
                .map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4 last:border-0"
                  >
                    <div className="min-w-0">
                      <h3 className="font-medium text-white truncate">
                        {task.title}
                      </h3>

                      <p className="text-sm text-slate-400 mt-1 truncate">
                        {task.description || "No description"}
                      </p>
                    </div>

                    <span className="text-xs text-blue-300 bg-blue-500/10 px-3 py-1 rounded-full whitespace-nowrap">
                      {task.status?.replace("_", " ")}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6">
            Productivity
          </h2>

          <div className="flex items-center justify-center py-5">
            <div
              className="w-36 h-36 rounded-full flex items-center justify-center"
              style={{
                background: `conic-gradient(#2563eb ${completionPercentage * 3.6}deg, #334155 0deg)`,
              }}
            >
              <div className="w-28 h-28 bg-slate-900 rounded-full flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  {completionPercentage}%
                </span>

                <span className="text-xs text-slate-400">Completed</span>
              </div>
            </div>
          </div>

          <div className="flex justify-between text-sm mt-5">
            <span className="text-slate-400">Completed tasks</span>

            <span className="text-green-400 font-semibold">
              {stats.completedTasks}
            </span>
          </div>

          <div className="flex justify-between text-sm mt-4">
            <span className="text-slate-400">Overdue tasks</span>

            <span className="text-red-400 font-semibold">
              {stats.overdueTasks}
            </span>
          </div>

          <button
            onClick={() => navigate("/tasks")}
            className="w-full mt-6 bg-slate-800 hover:bg-slate-700 text-white rounded-lg py-3 text-sm font-medium transition"
          >
            View My Tasks
          </button>
        </div>
      </div>

      <div className="mt-6 bg-red-500/10 border border-red-500/20 rounded-xl p-5">
        <div className="flex items-center gap-3">
          <AlertTriangle className="text-red-400" size={22} />

          <div>
            <h3 className="font-semibold text-white">Overdue Tasks</h3>

            <p className="text-sm text-slate-400 mt-1">
              You have {stats.overdueTasks} overdue task(s).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
