import { ChevronUp, ChevronDown, Filter, RotateCcw } from "lucide-react";
import { type ReactNode, useState } from "react";
import { priceRanges } from "../data/shopFilters";

export type FilterKey = "category" | "price";

interface FilterSidebarProps {
  categoryCounts: Record<string, number>;
  selected: Record<FilterKey, string[]>;
  onToggle: (filterKey: FilterKey, value: string) => void;
  onClear: () => void;
}

// A collapsible filter group in the sidebar.
function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-t border-gold/20 py-4 first:border-t-0 first:pt-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between font-serif text-lg font-semibold text-ink"
      >
        {title}
        {open ? (
          <ChevronUp className="h-4 w-4" />
        ) : (
          <ChevronDown className="h-4 w-4" />
        )}
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

// A single checkbox row in the filter sidebar.
function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-ink/80">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-gold"
      />
      {label}
    </label>
  );
}

export default function FilterSidebar({
  categoryCounts,
  selected,
  onToggle,
  onClear,
}: FilterSidebarProps) {
  return (
    <aside className="h-fit rounded-2xl border border-gold/20 bg-card p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2 font-serif text-xl font-semibold text-ink">
        <Filter className="h-5 w-5" />
        Filters
      </div>

      <FilterGroup title="Categories">
        {Object.entries(categoryCounts).map(([name, count]) => (
          <CheckboxRow
            key={name}
            label={`${name} (${count})`}
            checked={selected.category.includes(name)}
            onChange={() => onToggle("category", name)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        {priceRanges.map((range) => (
          <CheckboxRow
            key={range.id}
            label={range.label}
            checked={selected.price.includes(range.id)}
            onChange={() => onToggle("price", range.id)}
          />
        ))}
      </FilterGroup>

      <button
        type="button"
        onClick={onClear}
        className="mt-4 w-full rounded-lg bg-gold/10 py-2 text-center font-serif text-lg font-semibold text-gold transition-colors hover:bg-gold/20"
      >
        <RotateCcw className="mr-2 inline h-4 w-4" />
        Clear Filters
      </button>
    </aside>
  );
}
