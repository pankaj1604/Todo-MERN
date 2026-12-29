import { useState } from "react";

function TaskItem({ task, onToggleStatus, onUpdateTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || "");
  const [busy, setBusy] = useState(false);

  const handleSave = async () => {
    if (!editTitle.trim()) return;
    setBusy(true);
    const ok = await onUpdateTask(task._id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      completed: task.completed,
    });
    setBusy(false);
    if (ok) {
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setIsEditing(false);
  };

  const handleToggle = async () => {
    setBusy(true);
    await onToggleStatus(task._id, !task.completed);
    setBusy(false);
  };

  const handleDelete = async () => {
    setBusy(true);
    await onDeleteTask(task._id);
    setBusy(false);
  };

  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      {isEditing ? (
        <div className="edit-mode">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            disabled={busy}
          />
          <textarea
            rows="2"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            disabled={busy}
            placeholder="Description (optional)"
          />
          <div className="task-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleSave}
              disabled={busy || !editTitle.trim()}
            >
              {busy ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleCancel}
              disabled={busy}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="task-row">
          <div className="task-content">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggle}
              disabled={busy}
              aria-label={`Mark ${task.title} as ${
                task.completed ? "incomplete" : "complete"
              }`}
            />
            <div className="task-text">
              <h3>{task.title}</h3>
              {task.description && <p>{task.description}</p>}
            </div>
          </div>

          <div className="task-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setIsEditing(true)}
              disabled={busy}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={handleDelete}
              disabled={busy}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

export default TaskItem;
