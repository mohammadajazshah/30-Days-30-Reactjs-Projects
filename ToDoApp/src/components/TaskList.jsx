import TaskItem from './TaskItem';

function TaskList({ tasks, filter, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    const emptyMessages = {
      all: 'No tasks yet. Add your first task above to get started!',
      active: 'No active tasks right now. Great job!',
      completed: 'No completed tasks yet.',
    };

    return (
      <div className="empty-state">
        <p>{emptyMessages[filter]}</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
export default TaskList;