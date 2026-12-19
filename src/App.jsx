import { useEffect, useState } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterButtons from './components/FilterButtons';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('taskflow-tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch {
      return [];
    }
  });

  const [currentFilter, setCurrentFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title) {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      completed: false
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  function clearCompleted() {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => !task.completed)
    );
  }

  const completedTasks = tasks.filter((task) => task.completed).length;
  const activeTasks = tasks.length - completedTasks;

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  return (
    <div className="app-wrapper">
      <main className="app-container">
        <Header
          totalTasks={tasks.length}
          completedTasks={completedTasks}
        />

        <section className="task-section">
          <div className="section-title">
            <h2>My Tasks</h2>
            <p>Keep track of everything you need to do.</p>
          </div>

          <TaskForm onAddTask={addTask} />

          <FilterButtons
            currentFilter={currentFilter}
            onFilterChange={setCurrentFilter}
            taskCount={filteredTasks.length}
          />

          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />

          {completedTasks > 0 && (
            <div className="clear-section">
              <button onClick={clearCompleted}>
                Clear Completed ({completedTasks})
              </button>
            </div>
          )}

          <p className="pending-message">
            {activeTasks === 0
              ? 'All tasks completed. Great job!'
              : `${activeTasks} tasks remaining. Keep going!`}
          </p>
        </section>

        <footer className="app-footer">
          Built with React · Components · Props · State
        </footer>
      </main>
    </div>
  );
}

export default App;
