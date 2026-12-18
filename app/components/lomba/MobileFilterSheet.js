"use client";

/**
 * Mobile bottom-sheet filter modal with quick filters and multi-criteria chip groups.
 */
export default function MobileFilterSheet({
  isOpen,
  onClose,
  quickFilters,
  isQuickFilterActive,
  onToggleQuickFilter,
  uniqueCategories,
  categoryFilter,
  onToggleCategory,
  uniqueLevels,
  levelFilter,
  onToggleLevel,
  uniqueBranches,
  branchFilter,
  onToggleBranch,
  uniqueDeadlines,
  deadlineFilter,
  onToggleDeadline,
  onResetFilters,
  resultCount,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-filter-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full flex-col rounded-t-[24px] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle */}
        <div className="flex justify-center pb-1 pt-3">
          <span className="h-1 w-10 rounded-full bg-[#CBD5E1]" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-3">
          <h2
            id="mobile-filter-title"
            className="text-[18px] font-bold text-[#0F172A]"
          >
            Filter
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup filter"
            className="cursor-pointer rounded-full p-1.5 text-[#64748B] hover:bg-[#F1F5F9]"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable Filter Sections */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          <div>
            <h3 className="text-[14px] font-bold text-[#0F172A]">
              Filter Cepat
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {quickFilters.map((qf) => {
                const active = isQuickFilterActive(qf);
                return (
                  <button
                    key={qf.id}
                    type="button"
                    onClick={() => onToggleQuickFilter(qf)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full border px-3.5 py-2 text-[12px] transition-colors ${
                      active
                        ? "border-[#1B4D89] bg-[#EFF6FF] font-semibold text-[#1B4D89]"
                        : "border-[#CBD5E1] bg-white text-[#475569]"
                    }`}
                  >
                    {qf.label}
                  </button>
                );
              })}
            </div>
          </div>

          <FilterChipGroup
            title="Kategori Lomba"
            items={uniqueCategories}
            selectedValue={categoryFilter}
            onSelect={onToggleCategory}
          />
          <FilterChipGroup
            title="Tingkat Lomba"
            items={uniqueLevels}
            selectedValue={levelFilter}
            onSelect={onToggleLevel}
          />
          <FilterChipGroup
            title="Cabang Lomba"
            items={uniqueBranches}
            selectedValue={branchFilter}
            onSelect={onToggleBranch}
          />
          <FilterChipGroup
            title="Batas pendaftaran"
            items={uniqueDeadlines}
            selectedValue={deadlineFilter}
            onSelect={onToggleDeadline}
          />
        </div>

        {/* Sticky Action Bar */}
        <div className="flex items-center gap-3 border-t border-[#E2E8F0] px-5 py-3.5">
          <button
            type="button"
            onClick={onResetFilters}
            className="flex-1 cursor-pointer rounded-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#334155] hover:bg-[#F8FAFC]"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-[1.6] cursor-pointer rounded-full bg-[#1B4D89] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#153C6C]"
          >
            Tampilkan {resultCount} Lomba
          </button>
        </div>
      </div>
    </div>
  );
}

function FilterChipGroup({ title, items, selectedValue, onSelect }) {
  return (
    <div>
      <h3 className="text-[14px] font-bold text-[#0F172A]">{title}</h3>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {items.map((item) => {
          const active = selectedValue === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => onSelect(item)}
              aria-pressed={active}
              className={`cursor-pointer rounded-full border px-3.5 py-2 text-[12px] transition-colors ${
                active
                  ? "border-[#1B4D89] bg-[#EFF6FF] font-semibold text-[#1B4D89]"
                  : "border-[#CBD5E1] bg-white text-[#475569]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}
