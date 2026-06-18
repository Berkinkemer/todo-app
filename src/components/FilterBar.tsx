export type FilterType = "tümü" | "aktif" | "tamamlanan";

interface FilterBarProps {
  filter: FilterType;
  onChange: (filter: FilterType) => void;
  remainingCount: number;
}

const filters: FilterType[] = ["tümü", "aktif", "tamamlanan"];

function FilterBar({ filter, onChange, remainingCount }: FilterBarProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onChange(f)}
            className={`rounded-md px-3 py-1 text-sm font-medium capitalize transition ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <span className="text-sm text-gray-500">{remainingCount} aktif görev</span>
    </div>
  );
}

export default FilterBar;