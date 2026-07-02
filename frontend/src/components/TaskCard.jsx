const PRIORITY_COLORS = { low: "badge-low", medium: "badge-medium", high: "badge-high" };
const STATUS_LABELS = { todo: "To Do", "in-progress": "In Progress", done: "Done" };

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const isOverdue =
    task.dueDate &&
    task.status !== "done" &&
    new Date(task.dueDate) < new Date();

  return (
    <div className={`task-card priority-${task.priority}`}>
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-badges">
          <span className={`badge ${PRIORITY_COLORS[task.priority]}`}>
            {task.priority}
          </span>
          <span className="badge badge-status">{STATUS_LABELS[task.status]}</span>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {task.dueDate && (
        <p className={`task-due ${isOverdue ? "overdue" : ""}`}>
          Due: {new Date(task.dueDate).toLocaleDateString()}
          {isOverdue && " — Overdue"}
        </p>
      )}

      <div className="task-card-footer">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="status-select"
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <div className="task-actions">
          <button className="btn btn-edit" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="btn btn-delete" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
