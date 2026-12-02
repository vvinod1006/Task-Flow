import { CalendarDays, Pencil, Trash2 } from "lucide-react";

const priorityStyles = {
  LOW: "bg-green-500/10 text-green-400",
  MEDIUM: "bg-yellow-500/10 text-yellow-400",
  HIGH: "bg-red-500/10 text-red-400",
};

const statusStyles = {
  TODO: "bg-slate-700 text-slate-300",
  IN_PROGRESS: "bg-blue-500/10 text-blue-400",
  COMPLETED: "bg-green-500/10 text-green-400",
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const formattedDate = task.dueDate
    ? new Date(`${task.dueDate}T00:00:00`).toLocaleDateString("en-IN")
    : "No due date";

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const isOverdue =
    task.dueDate && task.status !== "COMPLETED" && task.dueDate < todayString;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-600 transition">
      <div className="flex justify-between items-start gap-3">
        <div className="min-w-0">
          <h3
            className={`text-lg font-semibold break-words ${
              task.status === "COMPLETED"
                ? "text-slate-500 line-through"
                : "text-white"
            }`}
          >
            {task.title}
          </h3>

          <p className="text-sm text-slate-400 mt-2 whitespace-pre-wrap break-words">
            {task.description || "No description provided."}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onEdit(task)}
            title="Edit task"
            className="p-2 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-slate-800"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => onDelete(task.id)}
            title="Delete task"
            className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-5">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${priorityStyles[task.priority] || priorityStyles.MEDIUM}`}
        >
          {task.priority} PRIORITY
        </span>

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[task.status] || statusStyles.TODO}`}
        >
          {task.status?.replace("_", " ")}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-5 pt-4 border-t border-slate-800">
        <div
          className={`flex items-center gap-2 text-sm ${
            isOverdue ? "text-red-400" : "text-slate-400"
          }`}
        >
          <CalendarDays size={16} />

          <span>
            {isOverdue ? "Overdue: " : "Due: "}
            {formattedDate}
          </span>
        </div>

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
          aria-label={`Change status for ${task.title}`}
        >
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;
