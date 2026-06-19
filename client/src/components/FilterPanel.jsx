import React from 'react';
import { Search } from 'lucide-react';

const FilterPanel = ({
  search,
  setSearch,
  priority,
  setPriority,
  status,
  setStatus,
  sort,
  setSort
}) => {
  return (
    <section className="filters-panel glass-panel" aria-label="Search and filter tasks">
      {/* Text Search Input */}
      <div className="search-wrapper">
        <Search size={18} className="search-icon" aria-hidden="true" />
        <input
          id="task-search-input"
          type="text"
          className="search-input"
          placeholder="Search by title or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search tasks by title or description"
        />
      </div>

      {/* Select Filters Group */}
      <div className="filter-group">
        {/* Status Filter */}
        <div className="filter-item">
          <label htmlFor="filter-status-select" className="filter-label" style={{ marginRight: '0.5rem' }}>
            Status
          </label>
          <select
            id="filter-status-select"
            className="filter-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter tasks by completion status"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Priority Filter */}
        <div className="filter-item">
          <label htmlFor="filter-priority-select" className="filter-label" style={{ marginRight: '0.5rem' }}>
            Priority
          </label>
          <select
            id="filter-priority-select"
            className="filter-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            aria-label="Filter tasks by priority level"
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Sorting Dropdown */}
        <div className="filter-item">
          <label htmlFor="filter-sort-select" className="filter-label" style={{ marginRight: '0.5rem' }}>
            Sort By
          </label>
          <select
            id="filter-sort-select"
            className="filter-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort tasks order"
          >
            <option value="due_date_asc">Due Date (Soonest First)</option>
            <option value="due_date_desc">Due Date (Furthest First)</option>
            <option value="priority_desc">Priority (High to Low)</option>
            <option value="priority_asc">Priority (Low to High)</option>
            <option value="createdAt_desc">Date Created (Newest First)</option>
          </select>
        </div>
      </div>
    </section>
  );
};

export default FilterPanel;
