import type { ListFilter } from "@/types/grocery";

type ListHeaderProps = {
  activeCount: number;
  totalCount: number;
  filter: ListFilter;
  onFilterChange: (filter: ListFilter) => void;
  onClearCompleted: () => void;
  completedCount: number;
};

const FILTERS: { value: ListFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Done" },
];

export function ListHeader({
  activeCount,
  totalCount,
  filter,
  onFilterChange,
  onClearCompleted,
  completedCount,
}: ListHeaderProps) {
  return (
    <header className="mb-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="text-3xl" aria-hidden="true">
          🛒
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            PantryPilot
          </h1>
          <p className="text-sm text-gray-500">
            {activeCount} item{activeCount !== 1 ? "s" : ""} left to buy
            {totalCount > 0 && ` · ${totalCount} total`}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex rounded-lg border border-gray-200 bg-white p-1 shadow-sm"
          role="tablist"
          aria-label="Filter list"
        >
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={filter === value}
              onClick={() => onFilterChange(value)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                filter === value
                  ? "bg-brand-600 text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {completedCount > 0 && (
          <button
            type="button"
            onClick={onClearCompleted}
            className="text-sm font-medium text-red-600 hover:text-red-700"
          >
            Clear completed ({completedCount})
          </button>
        )}
      </div>
    </header>
  );
}
