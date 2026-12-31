import React from "react";

interface EmptyResultsProps {
  message?: string;
  query?: string;
  onClear?: () => void;
  className?: string;
}

export function EmptyResults({
  message,
  query,
  onClear,
  className = "",
}: EmptyResultsProps) {
  const displayMessage =
    message ?? (query ? `No matches found for "${query}".` : "No matches found.");

  return (
    <div className={`py-12 text-center flex flex-col items-center gap-3 ${className}`}>
      <p className="text-current opacity-70 text-[15px]">
        {displayMessage}
      </p>
      {onClear ? (
        <button
          type="button"
          onClick={onClear}
          className="text-xs uppercase tracking-wider font-semibold text-current underline underline-offset-4 hover:opacity-70"
        >
          Clear search
        </button>
      ) : null}
    </div>
  );
}
