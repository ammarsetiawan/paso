"use client";

import Image from "next/image";
import Link from "next/link";

/**
 * Competition poster card with bookmark toggle and link to dedicated detail page.
 */
export default function CompetitionCard({
  competition,
  isBookmarked,
  onToggleBookmark,
}) {
  return (
    <article className="group relative flex aspect-[3/4.05] flex-col justify-end overflow-hidden rounded-[18px] border border-[#E2E8F0] bg-[#0F172A] shadow-[0_6px_24px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:-translate-y-1 sm:aspect-[3/3.65] sm:rounded-[22px]">
      {/* Full-card accessible link to competition detail page */}
      <Link
        href={`/lomba/${competition.id}`}
        aria-label={`Lihat informasi lomba ${competition.title}`}
        className="absolute inset-0 z-10 rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2 sm:rounded-[22px]"
      />

      {/* Full-bleed Poster Artwork */}
      <Image
        src={competition.image}
        alt={competition.title}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {/* Top Poster Branding Strip (Desktop/Tablet only) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden items-start justify-between bg-gradient-to-b from-[#091124]/65 via-[#091124]/20 to-transparent p-2.5 sm:flex sm:p-4">
        <span className="line-clamp-2 max-w-[76%] text-[9.5px] font-bold leading-snug text-white drop-shadow sm:text-[12px]">
          {competition.posterCaption}
        </span>
        <span className="rounded-md bg-white/90 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#0F2D5E]">
          {competition.level}
        </span>
      </div>

      {/* Bottom White Info Panel */}
      <div className="relative z-10 rounded-t-[14px] bg-white px-2.5 py-2.5 sm:rounded-t-[16px] sm:px-5 sm:pb-4 sm:pt-3.5">
        {/* Desktop/Tablet Title */}
        <h2 className="hidden line-clamp-1 text-[15px] font-extrabold uppercase tracking-tight text-[#0F172A] sm:block">
          {competition.title}
        </h2>

        {/* Mobile Expandable Info on Hover/Focus (expands upward without changing card size) */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-250 ease-out group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] motion-reduce:transition-none sm:hidden">
          <div className="overflow-hidden">
            <div className="pb-2">
              <p className="line-clamp-2 text-[11px] font-extrabold uppercase leading-snug tracking-tight text-[#0F172A]">
                {competition.title}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[9px] font-semibold uppercase tracking-wide text-[#1B4D89]">
                {competition.organizer}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Simple Row: Category Pill + Bookmark */}
        <div className="flex items-center justify-between gap-2 sm:hidden">
          <span className="inline-block truncate rounded-full bg-[#1B4D89] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-white">
            {competition.category}
          </span>
          <BookmarkButton
            competitionTitle={competition.title}
            competitionId={competition.id}
            isBookmarked={isBookmarked}
            onToggleBookmark={onToggleBookmark}
          />
        </div>

        {/* Desktop/Tablet Tema Utama + Sub Kategori */}
        <div className="mt-2.5 hidden flex-wrap items-center gap-1.5 sm:flex">
          <span className="inline-block rounded-full bg-[#1B4D89] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            {competition.category}
          </span>
          {(competition.subCategories ?? [competition.branch]).map((sub) => (
            <span
              key={sub}
              className="inline-block rounded-full border border-[#1B4D89] bg-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1B4D89]"
            >
              {sub}
            </span>
          ))}
        </div>

        {/* Desktop/Tablet Bottom Action Row */}
        <div className="mt-3 hidden items-center justify-between pt-1 sm:flex">
          <BookmarkButton
            competitionTitle={competition.title}
            competitionId={competition.id}
            isBookmarked={isBookmarked}
            onToggleBookmark={onToggleBookmark}
          />

          <span className="pointer-events-none inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-semibold text-[#0F172A] transition-colors group-hover:text-[#1B4D89]">
            <span>Informasi Lomba</span>
            <span aria-hidden="true">↗</span>
          </span>
        </div>
      </div>
    </article>
  );
}

function BookmarkButton({
  competitionTitle,
  competitionId,
  isBookmarked,
  onToggleBookmark,
}) {
  return (
    <button
      type="button"
      onClick={() => onToggleBookmark(competitionId)}
      aria-label={
        isBookmarked
          ? `Hapus ${competitionTitle} dari bookmark`
          : `Simpan ${competitionTitle} ke bookmark`
      }
      aria-pressed={isBookmarked}
      className="relative z-20 shrink-0 cursor-pointer rounded-md p-1 text-[#0F172A] transition-colors hover:bg-[#E2E8F0]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3]"
    >
      {isBookmarked ? (
        <svg
          className="h-4 w-4 text-[#1B4D89]"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.32 2.577a49.255 49.255 0 0111.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 01-1.085.67L12 18.089l-7.165 3.583A.75.75 0 013.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93z" />
        </svg>
      ) : (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
          />
        </svg>
      )}
    </button>
  );
}
