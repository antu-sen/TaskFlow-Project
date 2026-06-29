import { Search, X, ListFilter, Flag, Tags, ArrowUpDown, RotateCcw } from "lucide-react";
import { CATEGORIES, PRIORITIES, STATUSES, getStatusLabel } from "../../utils/taskHelpers";

// A native select wrapped with a left icon and a custom caret.
// pointer-events-none on both overlays ensures clicks always reach the select.
const FilterSelect = ({ icon: Icon, value, onChange, ariaLabel, children }) => (
  <div className="relative w-full sm:w-auto sm:min-w-[128px]">
    <Icon
      size={14}
      className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none
        text-gray-400 dark:text-zinc-500 z-10"
    />
    <span
      aria-hidden="true"
      className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none
        text-gray-400 dark:text-zinc-500"
    >
      <svg viewBox="0 0 10 6" className="w-2.5 h-2.5 fill-current">
        <path d="M0 0l5 6 5-6z" />
      </svg>
    </span>
    <select
      value={value}
      onChange={onChange}
      aria-label={ariaLabel}
      className="w-full h-10 pl-8 pr-7 appearance-none cursor-pointer rounded-lg
        border border-gray-200 dark:border-zinc-800/80
        bg-white dark:bg-zinc-800/50
        text-sm text-gray-700 dark:text-zinc-300
        hover:border-gray-300 dark:hover:border-zinc-700
        focus:outline-none focus:ring-1 focus:ring-blue-500/40 focus:border-blue-500/60
        transition-colors duration-150
        [color-scheme:light] dark:[color-scheme:dark]"
    >
      {children}
    </select>
  </div>
);

const TaskFilters = ({ filters, onFilterChange, onClearFilters, resultCount, totalCount }) => {
  // Show Clear whenever any filter or non-default sort is active
  const hasActiveFilters =
    !!filters.search ||
    !!filters.status ||
    !!filters.priority ||
    !!filters.category ||
    filters.sortBy !== "newest";

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200/70 dark:border-zinc-800/60 p-4 space-y-3">
      {/* Search ── full width, with inline clear button */}
      <div className="relative">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none
            text-gray-400 dark:text-zinc-500"
        />
        <input
          type="text"
          placeholder="Search by title or description…"
          value={filters.search}
          onChange={(e) => onFilterChange("search", e.target.value)}
          className="w-full h-10 pl-9 pr-9 rounded-lg
            border border-gray-200 dark:border-zinc-800/80
            bg-white dark:bg-zinc-800/50
            text-sm text-gray-900 dark:text-zinc-100
            placeholder-gray-400 dark:placeholder-zinc-600
            hover:border-gray-300 dark:hover:border-zinc-700
            focus:outline-none focus:ring-1 focus:ring-blue-500/40 focus:border-blue-500/60
            transition-colors duration-150"
        />
        {filters.search && (
          <button
            type="button"
            onClick={() => onFilterChange("search", "")}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md
              text-gray-400 dark:text-zinc-500
              hover:text-gray-700 dark:hover:text-zinc-200
              hover:bg-gray-100 dark:hover:bg-zinc-700
              transition-colors duration-150"
          >
            <X size={12} />
          </button>
        )}
      </div>

      {/* Filter selects + Clear + count ─────────────────────────────
          Mobile  : 2-column grid (selects row 1–2, clear+count row 3+)
          SM+     : flex-wrap row
          LG+     : single unwrapped row                                */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap items-center gap-2">

        <FilterSelect
          icon={ListFilter}
          value={filters.status}
          onChange={(e) => onFilterChange("status", e.target.value)}
          ariaLabel="Filter by status"
        >
          <option value="">All Status</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{getStatusLabel(s)}</option>
          ))}
        </FilterSelect>

        <FilterSelect
          icon={Flag}
          value={filters.priority}
          onChange={(e) => onFilterChange("priority", e.target.value)}
          ariaLabel="Filter by priority"
        >
          <option value="">All Priority</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          icon={Tags}
          value={filters.category}
          onChange={(e) => onFilterChange("category", e.target.value)}
          ariaLabel="Filter by category"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </FilterSelect>

        <FilterSelect
          icon={ArrowUpDown}
          value={filters.sortBy}
          onChange={(e) => onFilterChange("sortBy", e.target.value)}
          ariaLabel="Sort tasks"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="dueDate">By Due Date</option>
        </FilterSelect>

        {/* Clear — spans full width on mobile grid, auto on sm+ flex */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            aria-label="Clear all filters"
            className="col-span-2 flex items-center justify-center gap-1.5 h-10 px-3.5
              rounded-lg border border-gray-200 dark:border-zinc-800/80 text-sm
              text-gray-500 dark:text-zinc-400
              hover:text-gray-700 dark:hover:text-zinc-200
              hover:border-gray-300 dark:hover:border-zinc-700
              hover:bg-gray-50 dark:hover:bg-zinc-800
              transition-colors duration-150 cursor-pointer"
          >
            <RotateCcw size={13} />
            Clear
          </button>
        )}

        {/* Task count — right-aligned on sm+, full-width below on mobile */}
        <p className="col-span-2 sm:ml-auto text-xs text-gray-400 dark:text-zinc-500 whitespace-nowrap">
          {resultCount === totalCount
            ? <><span className="font-semibold text-gray-600 dark:text-zinc-300">{totalCount}</span> task{totalCount !== 1 ? "s" : ""}</>
            : <>Showing <span className="font-semibold text-gray-600 dark:text-zinc-300">{resultCount}</span> of {totalCount}</>}
        </p>
      </div>
    </div>
  );
};

export default TaskFilters;
