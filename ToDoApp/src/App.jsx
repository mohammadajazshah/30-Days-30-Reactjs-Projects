import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskStats from './components/TaskStats';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';
import './App.css';

const STORAGE_KEY = 'todapp-tasks';

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'

  // Sync tasks to LocalStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error('Failed to save tasks to LocalStorage:', err);
    }
  }, [tasks]);

  // Create
  const handleAddTask = (text) => {
    const newTask = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Toggle completed / pending
  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Update
  const handleEditTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: newText } : task))
    );
  };

  // Delete
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Clear all completed
  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  // Derived counts
  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = totalCount - completedCount;

  // Filtered tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <main className="app-wrapper">
      <section className="todo-card" aria-label="Task Management Application">
        <header className="todo-header">
          <div className="brand">
            <span className="brand-badge" aria-hidden="true">
              ✓
            </span>
            <div>
              <h1>TaskFlow</h1>
              <p className="subtitle">Organize your day, one task at a time</p>
            </div>
          </div>
        </header>

        <TaskForm onAddTask={handleAddTask} />

        <TaskStats
          total={totalCount}
          completed={completedCount}
          pending={pendingCount}
        />

        <TaskFilter
          currentFilter={filter}
          onFilterChange={setFilter}
          hasCompleted={completedCount > 0}
          onClearCompleted={handleClearCompleted}
        />

        <TaskList
          tasks={filteredTasks}
          filter={filter}
          onToggle={handleToggleTask}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
        />
      </section>
    </main>
  );
}

export default App;