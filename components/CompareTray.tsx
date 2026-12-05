import { LuGitCompareArrows, LuTable2, LuX } from "react-icons/lu";
import type { Laptop } from "@/lib/types";

type CompareTrayProps = {
  laptops: Laptop[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onOpenTable: () => void;
};

export default function CompareTray({
  laptops,
  onRemove,
  onClear,
  onOpenTable,
}: CompareTrayProps) {
  if (laptops.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 px-3 sm:px-6">
      <div className="pointer-events-auto mx-auto flex max-w-5xl flex-wrap items-center gap-3 rounded-2xl border-2 border-teal-600 bg-teal-50 px-4 py-3 shadow-[0_8px_30px_rgba(15,118,110,0.28)] ring-4 ring-teal-600/15">
        <div className="flex shrink-0 items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-teal-700 text-white">
            <LuGitCompareArrows className="size-4" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-bold text-teal-950">Compare</p>
            <p className="text-xs font-medium text-teal-800">{laptops.length}/3 selected</p>
          </div>
        </div>
        <ul className="flex min-w-0 flex-1 flex-wrap gap-1.5">
          {laptops.map((laptop) => (
            <li
              key={laptop.id}
              className="inline-flex max-w-[12rem] items-center gap-1 rounded-lg border border-teal-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 shadow-sm"
            >
              <span className="truncate">{laptop.name}</span>
              <button
                type="button"
                onClick={() => onRemove(laptop.id)}
                className="shrink-0 rounded px-0.5 text-slate-500 hover:bg-teal-100 hover:text-teal-900"
                aria-label={`Remove ${laptop.name} from compare`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded-lg border border-teal-300 bg-white px-3 py-2 text-xs font-medium text-teal-900 hover:bg-teal-100"
          >
            <LuX className="size-3.5" aria-hidden />
            Clear
          </button>
          <button
            type="button"
            onClick={onOpenTable}
            disabled={laptops.length < 2}
            className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LuTable2 className="size-3.5" aria-hidden />
            Open table
          </button>
        </div>
      </div>
    </div>
  );
}
