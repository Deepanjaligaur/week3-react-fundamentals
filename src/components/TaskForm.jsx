import { useState } from 'react';
import './TaskForm.css';

function TaskForm({ onAddTask }) {
  const [taskTitle, setTaskTitle] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = taskTitle.trim();

    if (!trimmedTitle) return;

    onAddTask(trimmedTitle);
    setTaskTitle('');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={taskTitle}
        onChange={(event) => setTaskTitle(event.target.value)}
        aria-label="New task"
        maxLength={100}
      />

      <button type="submit" disabled={!taskTitle.trim()}>
        + Add Task
      </button>
    </form>
  );
}

export default TaskForm;
