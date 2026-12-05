"use client";

import {
  LuFilter,
  LuMemoryStick,
  LuMonitor,
  LuRotateCcw,
  LuTag,
  LuWallet,
  LuX,
} from "react-icons/lu";
import { formatInr } from "@/lib/format";
import type { FilterState, UseCase } from "@/lib/types";

type FilterBarProps = {
  filters: FilterState;
  brands: string[];
  screenSizes: number[];
  priceBounds: { min: number; max: number };
  onChange: (next: FilterState) => void;
  onReset?: () => void;
  onClose?: () => void;
  idPrefix?: string;
};

const USE_CASES: UseCase[] = ["coding", "gaming", "student", "design", "travel"];
const RAM_OPTIONS = [0, 8, 16, 24, 32];

export default function FilterBar({
  filters,
  brands,
  screenSizes,
  priceBounds,
  onChange,
  onReset,
  onClose,
  idPrefix = "filter",
}: FilterBarProps) {
  function toggleBrand(brand: string) {
    const brandsNext = filters.brands.includes(brand)
      ? filters.brands.filter((item) => item !== brand)
      : [...filters.brands, brand];
    onChange({ ...filters, brands: brandsNext });
  }

  function toggleScreen(size: number) {
    const screensNext = filters.screenSizes.includes(size)
      ? filters.screenSizes.filter((item) => item !== size)
      : [...filters.screenSizes, size];
    onChange({ ...filters, screenSizes: screensNext });
  }

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
          <LuFilter className="size-4 text-teal-700" aria-hidden />
          Filters
        </h2>
        <div className="flex items-center gap-1">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] font-medium text-teal-800 hover:bg-teal-50"
            >
              <LuRotateCcw className="size-3" aria-hidden />
              Reset
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100"
              aria-label="Close filters"
            >
              <LuX className="size-4" />
            </button>
          )}
        </div>
      </div>

      <section className="space-y-2">
        <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          <LuWallet className="size-3" aria-hidden />
          Price
        </p>
        <label className="block text-[11px] text-slate-500" htmlFor={`${idPrefix}-price-min`}>
          Min {formatInr(filters.priceMin)}
          <input
            id={`${idPrefix}-price-min`}
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step={1000}
            value={filters.priceMin}
            onChange={(e) =>
              onChange({
                ...filters,
                priceMin: Number(e.target.value),
                priceMax: Math.max(filters.priceMax, Number(e.target.value)),
              })
            }
            className="mt-1 w-full accent-teal-700"
          />
        </label>
        <label className="block text-[11px] text-slate-500" htmlFor={`${idPrefix}-price-max`}>
          Max {formatInr(filters.priceMax)}
          <input
            id={`${idPrefix}-price-max`}
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step={1000}
            value={filters.priceMax}
            onChange={(e) =>
              onChange({
                ...filters,
                priceMax: Number(e.target.value),
                priceMin: Math.min(filters.priceMin, Number(e.target.value)),
              })
            }
            className="mt-1 w-full accent-teal-700"
          />
        </label>
      </section>

      <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        <span className="inline-flex items-center gap-1">
          <LuMemoryStick className="size-3" aria-hidden />
          Min RAM
        </span>
        <select
          value={filters.minRam}
          onChange={(e) => onChange({ ...filters, minRam: Number(e.target.value) })}
          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-900"
          aria-label="Minimum RAM"
        >
          {RAM_OPTIONS.map((ram) => (
            <option key={ram} value={ram}>
              {ram === 0 ? "Any" : `${ram} GB+`}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        Use case
        <select
          value={filters.useCase ?? ""}
          onChange={(e) =>
            onChange({
              ...filters,
              useCase: (e.target.value || null) as UseCase | null,
            })
          }
          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-900"
          aria-label="Filter by use case"
        >
          <option value="">Any</option>
          {USE_CASES.map((useCase) => (
            <option key={useCase} value={useCase}>
              {useCase.charAt(0).toUpperCase() + useCase.slice(1)}
            </option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          <LuMonitor className="size-3" aria-hidden />
          Screen
        </legend>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {screenSizes.map((size) => (
            <label
              key={size}
              className={`cursor-pointer rounded-md border px-2 py-1 text-[11px] ${
                filters.screenSizes.includes(size)
                  ? "border-teal-600 bg-teal-50 font-medium text-teal-900"
                  : "border-slate-200 text-slate-700"
              }`}
            >
              <input
                type="checkbox"
                checked={filters.screenSizes.includes(size)}
                onChange={() => toggleScreen(size)}
                className="sr-only"
              />
              {size}&quot;
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          <LuTag className="size-3" aria-hidden />
          Brand
        </legend>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {brands.map((brand) => (
            <label
              key={brand}
              className={`cursor-pointer rounded-md border px-2 py-1 text-[11px] ${
                filters.brands.includes(brand)
                  ? "border-teal-600 bg-teal-50 font-medium text-teal-900"
                  : "border-slate-200 text-slate-700"
              }`}
            >
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="sr-only"
              />
              {brand}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
