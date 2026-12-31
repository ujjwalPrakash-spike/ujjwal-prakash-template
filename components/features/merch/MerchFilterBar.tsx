// Streamlined sticky filter bar with category tabs, view toggle (List | Grid), search, and dynamic navbar offset.
"use client";

import React from "react";
import { SearchInput } from "@/components/shared/ui/SearchInput";
import { SubnavRail } from "@/components/shared/layout/SubnavRail";

export type CategoryFilter = "all" | "apparel" | "gear" | "limited";
export type SortOption = "featured" | "price-asc" | "price-desc";
export type ViewMode = "list" | "grid";

interface CategoryCount {
  id: CategoryFilter;
  label: string;
  count: number;
}

interface MerchFilterBarProps {
  categories: CategoryCount[];
  activeCategory: CategoryFilter;
  onCategoryChange: (cat: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeSort: SortOption;
  onSortChange: (sort: SortOption) => void;
  resultCount: number;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export function MerchFilterBar({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  activeSort,
  onSortChange,
  resultCount,
  viewMode,
  onViewModeChange,
}: MerchFilterBarProps) {

  return (
    <SubnavRail label="Catalogue filters and search">
      <nav aria-label="Filter categories" className="flex items-center gap-4 min-w-0 w-full xl:flex-1 xl:w-auto overflow-x-auto no-scrollbar px-0.5 font-mono uppercase tracking-wide">
        {categories.map((category) => (
          <button key={category.id} type="button" aria-pressed={activeCategory === category.id} onClick={() => onCategoryChange(category.id)} className="rail-tab">
            {category.label} <span className="rail-muted tabular-nums">({category.count})</span>
          </button>
        ))}
      </nav>
      <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto min-w-0">
        <div role="group" aria-label="Catalogue view options" className="rail-view-toggle shrink-0">
          <button type="button" onClick={() => onViewModeChange("list")} aria-pressed={viewMode === "list"}>List</button>
          <button type="button" onClick={() => onViewModeChange("grid")} aria-pressed={viewMode === "grid"}>Grid</button>
        </div>
        <select value={activeSort} onChange={(event) => onSortChange(event.target.value as SortOption)} aria-label="Sort objects" className="rail-select shrink-0 max-w-full">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
        <div className="flex-1 min-w-[100px] xl:w-56">
          <SearchInput value={searchQuery} onChange={onSearchChange} placeholder="Search" label="Search products" tone="rail" resultCount={resultCount} id="merch-search" ariaControls="catalogue" />
        </div>
      </div>
    </SubnavRail>
  );
}

export default MerchFilterBar;
