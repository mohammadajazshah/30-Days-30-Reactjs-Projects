function TaskStats({ total, completed, pending }) {
  return (
    <div className="task-stats" aria-label="Task statistics">
      <div className="stat-card">
        <span className="stat-value">{total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{pending}</span>
        <span className="stat-label">Pending</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{completed}</span>
        <span className="stat-label">Completed</span>
      </div>
    </div>
  );
}

export default TaskStats;