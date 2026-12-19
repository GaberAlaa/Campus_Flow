import { STATUSES } from "../utils/statusStyles";
import { PRIORITIES } from "../utils/filterTasks";

export default function TaskFilters({ filters, courses, onChange, onClear }) {
  const hasActiveFilters =
    filters.search ||
    filters.status ||
    filters.priority ||
    filters.courseId ||
    filters.sortBy !== "dueDate-asc";

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <div className="row g-2 align-items-end">
          <div className="col-md-4 col-lg-3">
            <label htmlFor="filter-search" className="form-label small mb-1">
              Search
            </label>
            <input
              id="filter-search"
              type="search"
              className="form-control form-control-sm"
              placeholder="Search by title..."
              value={filters.search}
              onChange={(e) => onChange("search", e.target.value)}
            />
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <label htmlFor="filter-status" className="form-label small mb-1">
              Status
            </label>
            <select
              id="filter-status"
              className="form-select form-select-sm"
              value={filters.status}
              onChange={(e) => onChange("status", e.target.value)}
            >
              <option value="">All statuses</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <label htmlFor="filter-priority" className="form-label small mb-1">
              Priority
            </label>
            <select
              id="filter-priority"
              className="form-select form-select-sm"
              value={filters.priority}
              onChange={(e) => onChange("priority", e.target.value)}
            >
              <option value="">All priorities</option>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="col-6 col-md-6 col-lg-2">
            <label htmlFor="filter-course" className="form-label small mb-1">
              Course
            </label>
            <select
              id="filter-course"
              className="form-select form-select-sm"
              value={filters.courseId}
              onChange={(e) => onChange("courseId", e.target.value)}
            >
              <option value="">All courses</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-6 col-md-6 col-lg-2">
            <label htmlFor="filter-sort" className="form-label small mb-1">
              Sort by
            </label>
            <select
              id="filter-sort"
              className="form-select form-select-sm"
              value={filters.sortBy}
              onChange={(e) => onChange("sortBy", e.target.value)}
            >
              <option value="dueDate-asc">Due date (soonest)</option>
              <option value="dueDate-desc">Due date (latest)</option>
              <option value="priority-desc">Priority (high to low)</option>
              <option value="priority-asc">Priority (low to high)</option>
            </select>
          </div>

          <div className="col-lg-1">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm w-100"
              disabled={!hasActiveFilters}
              onClick={onClear}
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
