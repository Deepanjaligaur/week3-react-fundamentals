import './Header.css';

function Header({ totalTasks, completedTasks }) {
  const pendingTasks = totalTasks - completedTasks;

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-brand">
          <span className="brand-icon">✓</span>
          <h1>TaskFlow</h1>
        </div>

        <p className="header-subtitle">
          Organize your work. Simplify your life.
        </p>
      </div>

      <div className="task-summary">
        <div className="summary-item">
          <span className="summary-number">{totalTasks}</span>
          <span className="summary-label">Total</span>
        </div>

        <div className="summary-item">
          <span className="summary-number">{pendingTasks}</span>
          <span className="summary-label">Pending</span>
        </div>

        <div className="summary-item">
          <span className="summary-number">{completedTasks}</span>
          <span className="summary-label">Completed</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
