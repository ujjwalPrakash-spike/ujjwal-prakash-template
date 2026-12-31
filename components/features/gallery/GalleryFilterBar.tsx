// Sticky gallery filter bar with year segmented control, plain text series toggles, and URL sync.
"use client";

import React, { useEffect } from "react";
import { SubnavRail } from "@/components/shared/layout/SubnavRail";
import type { YearOption, SeriesOption } from "@/lib/gallery/utils";

interface GalleryFilterBarProps {
  years: YearOption[];
  seriesList: SeriesOption[];
  selectedYear: string;
  selectedSeries: string;
  onYearChange: (year: string) => void;
  onSeriesChange: (series: string) => void;
  filteredCount: number;
}

export function GalleryFilterBar({
  years,
  seriesList,
  selectedYear,
  selectedSeries,
  onYearChange,
  onSeriesChange,
  filteredCount,
}: GalleryFilterBarProps) {

  // Sync filters to URL via history.replaceState without full reload
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);

    if (selectedYear && selectedYear !== "all") {
      url.searchParams.set("year", selectedYear);
    } else {
      url.searchParams.delete("year");
    }

    if (selectedSeries && selectedSeries !== "all") {
      url.searchParams.set("series", selectedSeries);
    } else {
      url.searchParams.delete("series");
    }

    window.history.replaceState(null, "", url.toString());
  }, [selectedYear, selectedSeries]);

  return (
    <SubnavRail label="Gallery filters">
      <div className="flex items-center gap-5 min-w-0 flex-1 overflow-x-auto no-scrollbar px-0.5">
        {years.length > 1 && (
          <label className="flex items-center gap-2 text-xs font-mono rail-muted whitespace-nowrap">
            Year
            <select value={selectedYear} onChange={(event) => onYearChange(event.target.value)} className="rail-select" aria-label="Filter by year">
              <option value="all">All</option>
              {years.map((year) => <option key={year.year} value={year.year}>{year.year} ({year.count})</option>)}
            </select>
          </label>
        )}
        <div role="group" aria-label="Filter by series" className="flex items-center gap-5 shrink-0 font-mono uppercase tracking-wide">
          <button type="button" aria-pressed={selectedSeries === "all"} onClick={() => onSeriesChange("all")} className="rail-tab">All studies</button>
          {seriesList.map((series) => (
            <button type="button" key={series.series} aria-pressed={selectedSeries === series.series} onClick={() => onSeriesChange(series.series)} className="rail-tab">{series.series}</button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="shrink-0 font-mono text-xs uppercase tracking-wide rail-muted">
        {filteredCount} {filteredCount === 1 ? "collection" : "collections"}
      </div>
    </SubnavRail>
  );
}

export default GalleryFilterBar;
