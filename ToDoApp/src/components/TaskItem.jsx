import { useState } from 'react';

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(task.text);

  const handleSave = () => {
    const trimmed = draftText.trim();
    if (!trimmed) {
      setDraftText(task.text);
      setIsEditing(false);
      return;
    }
    onEdit(task.id, trimmed);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setDraftText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-main">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.text}" as ${
            task.completed ? 'pending' : 'completed'
          }`}
        />

        {isEditing ? (
          <input
            type="text"
            className="task-edit-input"
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-label="Edit task"
          />
        ) : (
          <span
            className="task-text"
            onClick={() => onToggle(task.id)}
            title="Click to toggle completion"
          >
            {task.text}
          </span>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button
              type="button"
              className="icon-btn save"
              onClick={handleSave}
            >
              Save
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setDraftText(task.text);
                setIsEditing(false);
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              type="button"
              className="icon-btn delete"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}
export default TaskItem;