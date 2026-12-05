type EmptyStateProps = {
  onRelaxFilters: () => void;
};

export default function EmptyState({ onRelaxFilters }: EmptyStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center"
      role="status"
    >
      <h2 className="text-base font-semibold text-slate-900">No laptops match</h2>
      <p className="mt-1 max-w-sm text-sm text-slate-600">
        Filters look too tight. Widen price, clear brands, or lower min RAM.
      </p>
      <button
        type="button"
        onClick={onRelaxFilters}
        className="mt-4 rounded-lg bg-teal-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-800"
      >
        Relax filters
      </button>
    </div>
  );
}
