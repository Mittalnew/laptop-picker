"use client";

import { useEffect } from "react";
import FilterBar from "./FilterBar";
import type { FilterState } from "@/lib/types";

type FilterDrawerProps = {
  open: boolean;
  onClose: () => void;
  filters: FilterState;
  brands: string[];
  screenSizes: number[];
  priceBounds: { min: number; max: number };
  onChange: (next: FilterState) => void;
  onReset: () => void;
};

export default function FilterDrawer({
  open,
  onClose,
  filters,
  brands,
  screenSizes,
  priceBounds,
  onChange,
  onReset,
}: FilterDrawerProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/40"
        aria-label="Close filter drawer"
        onClick={onClose}
      />
      <div className="absolute inset-y-0 left-0 flex w-[min(100%,18rem)] flex-col bg-white shadow-xl">
        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          <FilterBar
            filters={filters}
            brands={brands}
            screenSizes={screenSizes}
            priceBounds={priceBounds}
            onChange={onChange}
            onReset={onReset}
            onClose={onClose}
            idPrefix="drawer-filter"
          />
        </div>
      </div>
    </div>
  );
}
