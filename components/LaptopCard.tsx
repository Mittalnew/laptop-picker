import type { ReactNode } from "react";
import {
  LuBattery,
  LuCpu,
  LuHardDrive,
  LuMemoryStick,
  LuMonitor,
  LuScale,
  LuSparkles,
  LuStar,
} from "react-icons/lu";
import { formatInr, formatStorage, formatWeight } from "@/lib/format";
import type { ScoredLaptop } from "@/lib/types";

type LaptopCardProps = {
  scored: ScoredLaptop;
  isTopPick?: boolean;
  isSelected: boolean;
  canSelectMore: boolean;
  onToggleCompare: (id: string) => void;
};

export default function LaptopCard({
  scored,
  isTopPick = false,
  isSelected,
  canSelectMore,
  onToggleCompare,
}: LaptopCardProps) {
  const { laptop, score, reasons } = scored;
  const compareDisabled = !isSelected && !canSelectMore;

  return (
    <article
      className={`group relative overflow-hidden rounded-xl border bg-white p-3.5 transition hover:-translate-y-0.5 hover:shadow-md ${
        isTopPick
          ? "border-teal-500 shadow-sm shadow-teal-100"
          : "border-slate-200 hover:border-teal-300"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
              {laptop.brand}
            </span>
            {isTopPick && (
              <span className="inline-flex items-center gap-0.5 rounded bg-teal-700 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                <LuSparkles className="size-3" aria-hidden />
                Top pick
              </span>
            )}
          </div>
          <h3 className="mt-1 truncate text-base font-semibold text-slate-900" title={laptop.name}>
            {laptop.name}
          </h3>
          <p className="mt-0.5 text-lg font-bold tracking-tight text-teal-800">
            {formatInr(laptop.price)}
          </p>
        </div>

        <div
          className="shrink-0 rounded-xl border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-center"
          title="How well this laptop fits your preferences (0–100)."
          aria-label={`Fit score ${score} out of 100`}
        >
          <p className="text-lg font-bold leading-none text-teal-800">{score}</p>
          <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-teal-600">
            /100 fit
          </p>
        </div>
      </div>

      <ul className="mt-3 grid grid-cols-2 gap-1.5">
        <SpecChip icon={<LuCpu className="size-3.5" />} label="CPU" value={laptop.cpu} />
        <SpecChip icon={<LuMemoryStick className="size-3.5" />} label="RAM" value={`${laptop.ram} GB`} />
        <SpecChip icon={<LuHardDrive className="size-3.5" />} label="SSD" value={formatStorage(laptop.storage)} />
        <SpecChip icon={<LuMonitor className="size-3.5" />} label="Screen" value={`${laptop.screenSize}"`} />
        <SpecChip icon={<LuScale className="size-3.5" />} label="Weight" value={formatWeight(laptop.weight)} />
        <SpecChip icon={<LuBattery className="size-3.5" />} label="Battery" value={`~${laptop.batteryHours}h`} />
      </ul>

      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="truncate text-xs text-slate-500" title={laptop.gpu}>
          GPU · {laptop.gpu}
        </p>
        <p className="inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-amber-600">
          <LuStar className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
          {laptop.rating}
        </p>
      </div>

      {reasons.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1" aria-label="Why this matches">
          {reasons.slice(0, 2).map((reason) => (
            <li
              key={reason}
              className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-medium text-teal-800"
            >
              {reason}
            </li>
          ))}
        </ul>
      )}

      <label
        className={`mt-3 flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
          isSelected
            ? "border-teal-500 bg-teal-50 text-teal-900"
            : "border-slate-200 text-slate-600 hover:border-teal-300"
        } ${compareDisabled ? "opacity-60" : ""}`}
      >
        <input
          type="checkbox"
          checked={isSelected}
          disabled={compareDisabled}
          onChange={() => onToggleCompare(laptop.id)}
          className="size-3.5 rounded border-slate-300 text-teal-700 focus:ring-teal-600 disabled:cursor-not-allowed"
        />
        {isSelected ? "In compare" : compareDisabled ? "Compare full" : "Add to compare"}
      </label>
    </article>
  );
}

function SpecChip({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <li
      className="flex min-w-0 items-center gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-2 py-1.5 text-slate-800"
      title={`${label}: ${value}`}
    >
      <span className="text-teal-700" aria-hidden>
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[9px] uppercase tracking-wide text-slate-500">
          {label}
        </span>
        <span className="block truncate text-xs font-semibold">{value}</span>
      </span>
    </li>
  );
}
