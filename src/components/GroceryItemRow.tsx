import { GROCERY_CATEGORIES, type GroceryItem } from "@/types/grocery";

type GroceryItemRowProps = {
  item: GroceryItem;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

function getCategoryLabel(category: GroceryItem["category"]) {
  return GROCERY_CATEGORIES.find((c) => c.value === category)?.label ?? category;
}

export function GroceryItemRow({ item, onToggle, onRemove }: GroceryItemRowProps) {
  const quantityLabel =
    item.unit.trim() !== ""
      ? `${item.quantity} ${item.unit}`
      : item.quantity !== 1
        ? `${item.quantity}×`
        : null;

  return (
    <li
      className={`group flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${
        item.checked
          ? "border-gray-100 bg-gray-50"
          : "border-gray-200 bg-white hover:border-brand-200"
      }`}
    >
      <input
        type="checkbox"
        checked={item.checked}
        onChange={() => onToggle(item.id)}
        aria-label={`Mark ${item.name} as ${item.checked ? "not purchased" : "purchased"}`}
        className="h-5 w-5 shrink-0 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
      />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`font-medium ${
              item.checked ? "text-gray-400 line-through" : "text-gray-900"
            }`}
          >
            {item.name}
          </span>
          {quantityLabel && (
            <span className="text-sm text-gray-500">{quantityLabel}</span>
          )}
        </div>
        <span className="mt-0.5 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">
          {getCategoryLabel(item.category)}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.name}`}
        className="shrink-0 rounded-md p-1.5 text-gray-400 opacity-0 transition-opacity hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 focus:opacity-100"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </li>
  );
}
