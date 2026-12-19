import './FilterButtons.css';

function FilterButtons({ currentFilter, onFilterChange, taskCount }) {
  const filters = ['all', 'active', 'completed'];

  return (
    <div className="filter-container">
      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-button ${currentFilter === filter ? 'active' : ''}`}
            onClick={() => onFilterChange(filter)}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>

      <span className="filter-count">
        {taskCount} {taskCount === 1 ? 'task' : 'tasks'}
      </span>
    </div>
  );
}

export default FilterButtons;
