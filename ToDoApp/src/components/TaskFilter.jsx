const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

function TaskFilter({
  currentFilter,
  onFilterChange,
  hasCompleted,
  onClearCompleted,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-group" role="tablist" aria-label="Filter tasks">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={currentFilter === key}
            className={`filter-btn ${currentFilter === key ? 'active' : ''}`}
            onClick={() => onFilterChange(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {hasCompleted && (
        <button
          type="button"
          className="btn-clear"
          onClick={onClearCompleted}
        >
          Clear Completed
        </button>
      )}
    </div>
  );
}

export default TaskFilter;