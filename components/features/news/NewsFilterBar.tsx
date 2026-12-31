// Streamlined sticky news filter bar with category tabs, search input, and dynamic navbar offset.
"use client";

import React, { useEffect } from "react";
import { SearchInput } from "@/components/shared/ui/SearchInput";
import { SubnavRail } from "@/components/shared/layout/SubnavRail";
import type { NewsCategoryCount, NewsYearCount } from "@/lib/news/types";

interface NewsFilterBarProps {
  categories: NewsCategoryCount[];
  years?: NewsYearCount[];
  selectedCategory: string;
  selectedYear?: string;
  searchQuery: string;
  selectedTag: string;
  onCategoryChange: (category: string) => void;
  onYearChange?: (year: string) => void;
  onSearchChange: (query: string) => void;
  onTagClear: () => void;
  filteredCount: number;
}

export function NewsFilterBar({
  categories,
  years = [],
  selectedCategory,
  selectedYear = "all",
  searchQuery,
  selectedTag,
  onCategoryChange,
  onYearChange,
  onSearchChange,
  onTagClear,
  filteredCount,
}: NewsFilterBarProps) {

  // Sync state to URL via history.replaceState
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);

    if (selectedCategory && selectedCategory !== "all") {
      url.searchParams.set("category", selectedCategory);
    } else {
      url.searchParams.delete("category");
    }

    if (selectedYear !== "all") {
      url.searchParams.set("year", selectedYear);
    } else {
      url.searchParams.delete("year");
    }

    if (searchQuery.trim()) {
      url.searchParams.set("q", searchQuery.trim());
    } else {
      url.searchParams.delete("q");
    }

    if (selectedTag) {
      url.searchParams.set("tag", selectedTag);
    } else {
      url.searchParams.delete("tag");
    }

    window.history.replaceState(null, "", url.toString());
  }, [selectedCategory, selectedYear, searchQuery, selectedTag]);

  return (
    <SubnavRail label="Journal filters">
      <div className="flex items-center gap-5 min-w-0 w-full md:flex-1 md:w-auto overflow-x-auto no-scrollbar px-0.5">
        <div role="group" aria-label="Filter by category" className="flex items-center gap-5 shrink-0 font-mono uppercase tracking-wide">
          <button type="button" aria-pressed={selectedCategory === "all"} onClick={() => onCategoryChange("all")} className="rail-tab">All stories</button>
          {categories.map((category) => (
            <button key={category.name} type="button" aria-pressed={selectedCategory.toLowerCase() === category.name.toLowerCase()} onClick={() => onCategoryChange(category.name)} className="rail-tab">
              {category.name} <span className="rail-muted tabular-nums">({category.count})</span>
            </button>
          ))}
        </div>
        {onYearChange && years.length > 1 && (
          <label className="flex items-center gap-2 text-xs font-mono rail-muted whitespace-nowrap">
            Year
            <select value={selectedYear} onChange={(event) => onYearChange(event.target.value)} className="rail-select">
              <option value="all">All</option>
              {years.map((year) => <option key={year.year} value={year.year}>{year.year}</option>)}
            </select>
          </label>
        )}
        {selectedTag && (
          <div className="inline-flex items-center gap-1.5 px-2 py-1 border border-[var(--rail-line)] text-xs font-mono shrink-0">
            <span>#{selectedTag}</span>
            <button type="button" onClick={onTagClear} aria-label="Remove tag filter" className="rail-muted cursor-pointer">✕</button>
          </div>
        )}
      </div>
      <div className="w-full md:w-56 lg:w-64 shrink-0">
        <SearchInput value={searchQuery} onChange={onSearchChange} placeholder="Search the journal..." label="Search stories" tone="rail" id="news-search" ariaControls="news-archive-results" resultCount={filteredCount} />
      </div>
    </SubnavRail>
  );
}

export default NewsFilterBar;
