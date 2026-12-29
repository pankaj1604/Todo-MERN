function SearchFilterBar({ search, onSearchChange, filter, onFilterChange }) {
  return (
    <div className="search-filter-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search tasks by title or description..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <div className="filter-buttons">
        {["all", "pending", "completed"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`filter-btn ${filter === tab ? "active" : ""}`}
            onClick={() => onFilterChange(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchFilterBar;
