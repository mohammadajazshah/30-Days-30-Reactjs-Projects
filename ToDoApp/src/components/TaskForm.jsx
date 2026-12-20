import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();

    if (!trimmed) {
      setError('Please enter a task before adding.');
      return;
    }

    onAddTask(trimmed);
    setInputValue('');
    setError('');
  };

  return (
    <div>
      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          className="task-input"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            if (error) setError('');
          }}
          aria-label="New task"
        />
        <button type="submit" className="btn-primary">
          + Add Task
        </button>
      </form>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default TaskForm;