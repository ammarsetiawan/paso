"use client";

import { useEffect, useMemo, useState } from "react";
import { useBookmarks } from "@/lib/bookmarks";
import CompetitionCard from "./CompetitionCard";
import { COMPETITIONS, QUICK_FILTERS } from "./data";
import EmptyState from "./EmptyState";
import FilterBar from "./FilterBar";
import MobileFilterSheet from "./MobileFilterSheet";

/**
 * Reusable competition catalog with search, multi-criteria filters, and grid display.
 */
export default function CompetitionCatalog({ mode = "all" }) {
  const isBookmarkMode = mode === "bookmark";
  const { bookmarkedIds, toggleBookmark } = useBookmarks();

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [branchFilter, setBranchFilter] = useState("");
  const [deadlineFilter, setDeadlineFilter] = useState("");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMobileFilterOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const uniqueCategories = useMemo(
    () => [...new Set(COMPETITIONS.map((item) => item.category))],
    []
  );
  const uniqueLevels = useMemo(
    () => [...new Set(COMPETITIONS.map((item) => item.level))],
    []
  );
  const uniqueBranches = useMemo(
    () => [...new Set(COMPETITIONS.map((item) => item.branch))],
    []
  );
  const uniqueDeadlines = useMemo(
    () => [...new Set(COMPETITIONS.map((item) => item.deadlineGroup))],
    []
  );

  const filteredCompetitions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return COMPETITIONS.filter((item) => {
      if (isBookmarkMode && !bookmarkedIds.includes(item.id)) {
        return false;
      }
      if (
        query &&
        !item.title.toLowerCase().includes(query) &&
        !item.category.toLowerCase().includes(query) &&
        !item.branch.toLowerCase().includes(query)
      ) {
        return false;
      }
      if (categoryFilter && item.category !== categoryFilter) return false;
      if (levelFilter && item.level !== levelFilter) return false;
      if (branchFilter && item.branch !== branchFilter) return false;
      if (deadlineFilter && item.deadlineGroup !== deadlineFilter) return false;
      return true;
    });
  }, [
    isBookmarkMode,
    bookmarkedIds,
    searchQuery,
    categoryFilter,
    levelFilter,
    branchFilter,
    deadlineFilter,
  ]);

  const resetFilters = () => {
    setSearchQuery("");
    setCategoryFilter("");
    setLevelFilter("");
    setBranchFilter("");
    setDeadlineFilter("");
  };

  const hasActiveFilter =
    Boolean(searchQuery) ||
    Boolean(categoryFilter) ||
    Boolean(levelFilter) ||
    Boolean(branchFilter) ||
    Boolean(deadlineFilter);

  const activeFilterCount = [
    categoryFilter,
    levelFilter,
    branchFilter,
    deadlineFilter,
  ].filter(Boolean).length;

  const isQuickFilterActive = (qf) => {
    if (qf.type === "category") return categoryFilter === qf.value;
    if (qf.type === "level") return levelFilter === qf.value;
    if (qf.type === "deadline") return deadlineFilter === qf.value;
    return false;
  };

  const toggleQuickFilter = (qf) => {
    if (qf.type === "category") {
      setCategoryFilter((prev) => (prev === qf.value ? "" : qf.value));
    } else if (qf.type === "level") {
      setLevelFilter((prev) => (prev === qf.value ? "" : qf.value));
    } else if (qf.type === "deadline") {
      setDeadlineFilter((prev) => (prev === qf.value ? "" : qf.value));
    }
  };

  return (
    <>
      <FilterBar
        activeNav={isBookmarkMode ? "bookmark" : "info"}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        levelFilter={levelFilter}
        onLevelChange={setLevelFilter}
        branchFilter={branchFilter}
        onBranchChange={setBranchFilter}
        deadlineFilter={deadlineFilter}
        onDeadlineChange={setDeadlineFilter}
        uniqueCategories={uniqueCategories}
        uniqueLevels={uniqueLevels}
        uniqueBranches={uniqueBranches}
        uniqueDeadlines={uniqueDeadlines}
        quickFilters={QUICK_FILTERS}
        isQuickFilterActive={isQuickFilterActive}
        onToggleQuickFilter={toggleQuickFilter}
        hasActiveFilter={hasActiveFilter}
        activeFilterCount={activeFilterCount}
        onResetFilters={resetFilters}
        onOpenMobileFilter={() => setIsMobileFilterOpen(true)}
        isMobileFilterOpen={isMobileFilterOpen}
      />

      <section
        aria-label={
          isBookmarkMode ? "Daftar lomba tersimpan" : "Daftar informasi lomba"
        }
        className="mx-auto w-full max-w-[1040px] px-4 pb-16 pt-2 sm:px-6 lg:px-0"
      >
        {filteredCompetitions.length === 0 ? (
          <EmptyState
            isBookmarkTab={isBookmarkMode}
            onResetFilters={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {filteredCompetitions.map((item) => (
              <CompetitionCard
                key={item.id}
                competition={item}
                isBookmarked={bookmarkedIds.includes(item.id)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        )}
      </section>

      <MobileFilterSheet
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        quickFilters={QUICK_FILTERS}
        isQuickFilterActive={isQuickFilterActive}
        onToggleQuickFilter={toggleQuickFilter}
        uniqueCategories={uniqueCategories}
        categoryFilter={categoryFilter}
        onToggleCategory={(cat) =>
          setCategoryFilter((prev) => (prev === cat ? "" : cat))
        }
        uniqueLevels={uniqueLevels}
        levelFilter={levelFilter}
        onToggleLevel={(lvl) =>
          setLevelFilter((prev) => (prev === lvl ? "" : lvl))
        }
        uniqueBranches={uniqueBranches}
        branchFilter={branchFilter}
        onToggleBranch={(br) =>
          setBranchFilter((prev) => (prev === br ? "" : br))
        }
        uniqueDeadlines={uniqueDeadlines}
        deadlineFilter={deadlineFilter}
        onToggleDeadline={(dl) =>
          setDeadlineFilter((prev) => (prev === dl ? "" : dl))
        }
        onResetFilters={resetFilters}
        resultCount={filteredCompetitions.length}
      />
    </>
  );
}
