"use client";

import Link from "next/link";
import Button from "@/app/components/ui/Button";

/**
 * Empty state for the competitions or bookmarks grid.
 */
export default function EmptyState({ isBookmarkTab, onResetFilters }) {
  return (
    <div className="rounded-[22px] border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-14 text-center">
      <h2 className="text-lg font-bold text-[#0F172A]">
        {isBookmarkTab
          ? "Belum Ada Lomba di Bookmark"
          : "Lomba Tidak Ditemukan"}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#475569]">
        {isBookmarkTab
          ? "Simpan lomba yang menarik dengan menekan ikon bookmark di bagian bawah kartu lomba."
          : "Coba ubah kata kunci pencarian atau reset filter yang sedang aktif."}
      </p>
      <div className="mt-5 flex justify-center gap-3">
        {isBookmarkTab ? (
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[#1B4D89] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#153C6C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2"
          >
            Lihat Semua Lomba
          </Link>
        ) : (
          <Button onClick={onResetFilters}>Reset Filter</Button>
        )}
      </div>
    </div>
  );
}
