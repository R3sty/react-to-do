import "./TodoFilter.css";

export default function TodoFilter({
  onFilterSelect,
  remainingCount,
  clearTasks,
  selectedFilter,
}) {
  return (
    <div className="filter-container">
      <div className="filter-panel">
        <p className="remainingCount">{remainingCount} items left</p>
        <div className="desktop-only">
          <FilterBtns
            onFilterSelect={onFilterSelect}
            selectedFilter={selectedFilter}
          />
        </div>
        <button className="clear-btn" onClick={clearTasks}>
          Clear Completed
        </button>
      </div>
      <div className="mobile-only">
        <FilterBtns
          onFilterSelect={onFilterSelect}
          selectedFilter={selectedFilter}
        />
      </div>
    </div>
  );
}

function FilterBtns({ onFilterSelect, selectedFilter }) {
  return (
    <div className="filter-btns">
      <button
        className={`filter-btn ${selectedFilter === "all" ? "active" : ""}`}
        value="all"
        onClick={(e) => onFilterSelect(e.target.value)}
      >
        All
      </button>
      <button
        className={`filter-btn ${selectedFilter === "active" ? "active" : ""}`}
        value="active"
        onClick={(e) => onFilterSelect(e.target.value)}
      >
        Active
      </button>
      <button
        className={`filter-btn ${selectedFilter === "completed" ? "active" : ""}`}
        value="completed"
        onClick={(e) => onFilterSelect(e.target.value)}
      >
        Completed
      </button>
    </div>
  );
}
