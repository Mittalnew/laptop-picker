"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { LuFilter, LuPencil, LuRotateCcw } from "react-icons/lu";
import CompareModal from "./CompareModal";
import CompareTray from "./CompareTray";
import EmptyState from "./EmptyState";
import FilterBar from "./FilterBar";
import FilterDrawer from "./FilterDrawer";
import LaptopCard from "./LaptopCard";
import PickerForm from "./PickerForm";
import SortControls from "./SortControls";
import {
  filterScoredLaptops,
  sortScoredLaptops,
} from "@/lib/filterLaptops";
import { formatInr } from "@/lib/format";
import {
  getAllBrands,
  getAllScreenSizes,
  getPriceBounds,
} from "@/lib/loadLaptops";
import { scoreAllLaptops } from "@/lib/score";
import type { FilterState, Laptop, PickerAnswers, SortOption } from "@/lib/types";
import {
  answersFromParams,
  buildResultsQuery,
  compareFromParams,
  filtersFromParams,
  isResultsView,
  sortFromParams,
} from "@/lib/urlParams";

type PickerAppProps = {
  laptops: Laptop[];
};

export default function PickerApp({ laptops }: PickerAppProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  const showingResults = isResultsView(searchParams);
  const priceBounds = getPriceBounds(laptops);
  const brands = getAllBrands(laptops);
  const screenSizes = getAllScreenSizes(laptops);

  const answers = answersFromParams(searchParams);
  const filters = filtersFromParams(searchParams, priceBounds);
  const sort = sortFromParams(searchParams);
  const compareIds = compareFromParams(searchParams);

  function goToResults(nextAnswers: PickerAnswers) {
    const query = buildResultsQuery({ answers: nextAnswers, showResults: true });
    router.replace(`/?${query}`, { scroll: false });
  }

  function goToPreferences() {
    const query = buildResultsQuery({
      answers,
      showResults: false,
    });
    router.replace(query ? `/?${query}` : "/", { scroll: false });
  }

  function updateUrl(next: {
    filters?: FilterState;
    sort?: SortOption;
    compare?: string[];
  }) {
    const query = buildResultsQuery({
      answers,
      filters: next.filters ?? filters,
      sort: next.sort ?? sort,
      compare: next.compare ?? compareIds,
      priceBounds,
      showResults: true,
    });
    router.replace(`/?${query}`, { scroll: false });
  }

  if (!showingResults) {
    return (
      <div className="flex h-full min-h-0 items-center justify-center overflow-y-auto px-4 py-6">
        <PickerForm initialAnswers={answers} onSubmit={goToResults} />
      </div>
    );
  }

  const scored = scoreAllLaptops(laptops, answers);
  const visible = sortScoredLaptops(filterScoredLaptops(scored, filters), sort);
  const compareLaptops = compareIds
    .map((id) => laptops.find((laptop) => laptop.id === id))
    .filter((laptop): laptop is Laptop => Boolean(laptop));

  function toggleCompare(id: string) {
    if (compareIds.includes(id)) {
      updateUrl({ compare: compareIds.filter((item) => item !== id) });
      return;
    }
    if (compareIds.length >= 3) return;
    updateUrl({ compare: [...compareIds, id] });
  }

  function resetFilters() {
    updateUrl({
      filters: {
        priceMin: priceBounds.min,
        priceMax: priceBounds.max,
        brands: [],
        minRam: 0,
        screenSizes: [],
        useCase: null,
      },
      sort: "match",
      compare: [],
    });
  }

  return (
    <>
      {/* Full-height workspace: page itself does not scroll */}
      <div className="flex h-full min-h-0 w-full">
        <aside className="hidden w-56 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
          <div className="min-h-0 flex-1 overflow-y-auto p-3">
            <FilterBar
              filters={filters}
              brands={brands}
              screenSizes={screenSizes}
              priceBounds={priceBounds}
              onChange={(next) => updateUrl({ filters: next })}
              onReset={resetFilters}
            />
          </div>
        </aside>

        <section className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">Your matches</p>
              <p className="truncate text-xs text-slate-500">
                {formatInr(answers.budgetMin)}–{formatInr(answers.budgetMax)} ·{" "}
                {answers.useCase} · {answers.portability} · {answers.screenPref} screen
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Fit score = how well each laptop matches your prefs (0–100)
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SortControls
                value={sort}
                resultCount={visible.length}
                onChange={(next) => updateUrl({ sort: next })}
              />
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-800 lg:hidden"
              >
                <LuFilter className="size-3.5" aria-hidden />
                Filters
              </button>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                <LuRotateCcw className="size-3.5" aria-hidden />
                Reset
              </button>
              <button
                type="button"
                onClick={goToPreferences}
                className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-teal-800"
              >
                <LuPencil className="size-3.5" aria-hidden />
                Edit prefs
              </button>
            </div>
          </div>

          {/* Only this panel scrolls */}
          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
            {visible.length === 0 ? (
              <EmptyState onRelaxFilters={resetFilters} />
            ) : (
              <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {visible.map((item, index) => (
                  <li key={item.laptop.id}>
                    <LaptopCard
                      scored={item}
                      isTopPick={index === 0 && sort === "match"}
                      isSelected={compareIds.includes(item.laptop.id)}
                      canSelectMore={compareIds.length < 3}
                      onToggleCompare={toggleCompare}
                    />
                  </li>
                ))}
              </ul>
            )}
            {compareLaptops.length > 0 && <div className="h-20" />}
          </div>
        </section>
      </div>

      <CompareTray
        laptops={compareLaptops}
        onRemove={(id) =>
          updateUrl({ compare: compareIds.filter((item) => item !== id) })
        }
        onClear={() => updateUrl({ compare: [] })}
        onOpenTable={() => setCompareOpen(true)}
      />

      <CompareModal
        open={compareOpen}
        laptops={compareLaptops}
        onClose={() => setCompareOpen(false)}
      />

      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        brands={brands}
        screenSizes={screenSizes}
        priceBounds={priceBounds}
        onChange={(next) => updateUrl({ filters: next })}
        onReset={resetFilters}
      />
    </>
  );
}
