import { Filter, RotateCcw } from "lucide-react";
import { priceRanges } from "../data/shopFilters";
import type { Category } from "../types/category";

interface FilterSidebarProps {
  categories: Category[];
  selectedCategoryId: number | null;
  onSelectCategory: (id: number | null) => void;
  selectedPriceId: string | null;
  onSelectPrice: (id: string | null) => void;
  onClear: () => void;
}

function RadioRow({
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
        type="radio"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-gold"
      />
      {label}
    </label>
  );
}

export default function FilterSidebar({
  categories,
  selectedCategoryId,
  onSelectCategory,
  selectedPriceId,
  onSelectPrice,
  onClear,
}: FilterSidebarProps) {
  return (
    <aside className="h-fit rounded-2xl border border-gold/20 bg-card p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2 font-serif text-xl font-semibold text-ink">
        <Filter className="h-5 w-5" />
        Filters
      </div>

      <h3 className="font-serif text-lg font-semibold text-ink">Categories</h3>
      <div className="mt-3 space-y-2">
        <RadioRow
          label="All categories"
          checked={selectedCategoryId === null}
          onChange={() => onSelectCategory(null)}
        />
        {categories.map((category) => (
          <RadioRow
            key={category.id}
            label={category.name}
            checked={selectedCategoryId === category.id}
            onChange={() => onSelectCategory(category.id)}
          />
        ))}
      </div>

      <h3 className="mt-6 font-serif text-lg font-semibold text-ink">
        Price Range
      </h3>
      <div className="mt-3 space-y-2">
        <RadioRow
          label="Any price"
          checked={selectedPriceId === null}
          onChange={() => onSelectPrice(null)}
        />
        {priceRanges.map((range) => (
          <RadioRow
            key={range.id}
            label={range.label}
            checked={selectedPriceId === range.id}
            onChange={() => onSelectPrice(range.id)}
          />
        ))}
      </div>

      <button
        onClick={onClear}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold py-2.5 font-semibold text-white transition hover:opacity-90"
      >
        <RotateCcw className="h-4 w-4" />
        Clear Filters
      </button>
    </aside>
  );
}
