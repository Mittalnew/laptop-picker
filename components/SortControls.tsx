import type { SortOption } from "@/lib/types";

type SortControlsProps = {
  value: SortOption;
  resultCount: number;
  onChange: (sort: SortOption) => void;
};

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: "match", label: "Best match" },
  { value: "price-asc", label: "Price ↑" },
  { value: "price-desc", label: "Price ↓" },
  { value: "rating", label: "Rating" },
];

export default function SortControls({
  value,
  resultCount,
  onChange,
}: SortControlsProps) {
  return (
    <div className="flex items-center gap-3">
      <p className="text-xs text-slate-600">
        <span className="font-semibold text-slate-900">{resultCount}</span> found
      </p>
      <label className="flex items-center gap-1.5 text-xs text-slate-700">
        Sort
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as SortOption)}
          className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900"
        >
          {OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
