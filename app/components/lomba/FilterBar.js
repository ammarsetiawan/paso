"use client";

import Select from "@/app/components/ui/Select";

/**
 * Responsive search and filter bar (mobile quick chips + sheet trigger, desktop select pills).
 */
export default function FilterBar({
  activeNav,
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  levelFilter,
  onLevelChange,
  branchFilter,
  onBranchChange,
  deadlineFilter,
  onDeadlineChange,
  uniqueCategories,
  uniqueLevels,
  uniqueBranches,
  uniqueDeadlines,
  quickFilters,
  isQuickFilterActive,
  onToggleQuickFilter,
  hasActiveFilter,
  activeFilterCount,
  onResetFilters,
  onOpenMobileFilter,
  isMobileFilterOpen,
}) {
  return (
    <section
      aria-label="Pencarian dan filter lomba"
      className="mx-auto w-full max-w-[1040px] px-4 pb-3 pt-5 sm:px-6 md:pb-4 md:pt-6 lg:px-0"
    >
      {/* Mobile Search + Filter Trigger Bar */}
      <div className="md:hidden">
        <div className="flex items-center gap-2.5">
          <div className="relative flex flex-1 items-center rounded-full border border-[#1B4D89] bg-white px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-[#2D96F3]/30">
            <SearchIcon />
            <label htmlFor="home-search-mobile" className="sr-only">
              Cari lomba
            </label>
            <input
              id="home-search-mobile"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search..."
              className="w-full bg-transparent px-2.5 text-[13px] text-[#111827] placeholder:text-[#64748B] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={onOpenMobileFilter}
            aria-label="Buka filter lomba"
            aria-expanded={isMobileFilterOpen}
            className="relative flex h-11 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1B4D89] bg-white text-[#0F172A] transition-colors hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3]"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
              />
            </svg>
            {activeFilterCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#1B4D89] px-1 text-[10px] font-bold leading-none text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Quick Filter Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {quickFilters.slice(0, 3).map((qf) => {
            const active = isQuickFilterActive(qf);
            return (
              <button
                key={qf.id}
                type="button"
                onClick={() => onToggleQuickFilter(qf)}
                aria-pressed={active}
                className={`shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-[#1B4D89] bg-[#1B4D89] text-white"
                    : "border-[#CBD5E1] bg-white text-[#475569] hover:border-[#1B4D89]"
                }`}
              >
                {qf.label}
              </button>
            );
          })}
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="shrink-0 cursor-pointer rounded-full px-2.5 py-1.5 text-[11px] font-semibold text-[#1B4D89]"
            >
              Reset
            </button>
          )}
        </div>

        <h2 className="mt-3.5 text-[18px] font-bold tracking-tight text-[#0F172A]">
          {activeNav === "bookmark" ? "Bookmark" : "Informasi Lomba"}
        </h2>
      </div>

      {/* Desktop Search & Filter Pills */}
      <div className="hidden flex-wrap items-center gap-3 md:flex">
        <div className="relative flex w-full items-center rounded-full border border-[#1B4D89] bg-white px-3.5 py-2 focus-within:ring-2 focus-within:ring-[#2D96F3]/30 sm:w-[240px]">
          <SearchIcon />
          <label htmlFor="home-search" className="sr-only">
            Cari lomba
          </label>
          <input
            id="home-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search ..."
            className="w-full bg-transparent px-2.5 text-[12px] text-[#111827] placeholder:text-[#64748B] focus:outline-none sm:text-[13px]"
          />
        </div>

        <Select
          id="filter-category"
          label="Kategori Lomba"
          placeholder="Kategori Lomba"
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value)}
          options={uniqueCategories}
        />

        <Select
          id="filter-level"
          label="Tingkat Lomba"
          placeholder="Tingkat Lomba"
          value={levelFilter}
          onChange={(e) => onLevelChange(e.target.value)}
          options={uniqueLevels}
        />

        <Select
          id="filter-branch"
          label="Cabang Lomba"
          placeholder="Cabang Lomba"
          value={branchFilter}
          onChange={(e) => onBranchChange(e.target.value)}
          options={uniqueBranches}
        />

        <Select
          id="filter-deadline"
          label="Batas pendaftaran"
          placeholder="Batas pendaftaran"
          value={deadlineFilter}
          onChange={(e) => onDeadlineChange(e.target.value)}
          options={uniqueDeadlines}
        />

        {hasActiveFilter && (
          <button
            type="button"
            onClick={onResetFilters}
            className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold text-[#1B4D89] hover:bg-[#EFF6FF]"
          >
            Reset
          </button>
        )}
      </div>
    </section>
  );
}

function SearchIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-[#1B4D89]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.64 5.64a7.5 7.5 0 0011.01 11.01z"
      />
    </svg>
  );
}
