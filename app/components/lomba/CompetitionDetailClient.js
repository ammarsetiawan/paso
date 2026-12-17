"use client";

import Image from "next/image";
import Link from "next/link";
import { useBookmarks } from "@/lib/bookmarks";
import Button from "@/app/components/ui/Button";
import PortalShell from "../layout/PortalShell";
import CompetitionCard from "./CompetitionCard";

/**
 * Dedicated page view for a single competition identified by route [id].
 */
export default function CompetitionDetailClient({
  competition,
  relatedCompetitions = [],
}) {
  const { bookmarkedIds, toggleBookmark } = useBookmarks();

  if (!competition) {
    return (
      <PortalShell>
        <section className="mx-auto w-full max-w-[760px] px-4 py-16 sm:px-6">
          <div className="rounded-[24px] border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-14 text-center">
            <h1 className="text-xl font-bold text-[#0F172A]">
              Informasi Lomba Tidak Ditemukan
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#475569]">
              Lomba yang kamu cari tidak tersedia atau tautannya sudah berubah.
            </p>
            <div className="mt-6 flex justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-[#1B4D89] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#153C6C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2"
              >
                Kembali ke Informasi Lomba
              </Link>
            </div>
          </div>
        </section>
      </PortalShell>
    );
  }

  const isBookmarked = bookmarkedIds.includes(competition.id);

  return (
    <PortalShell>
      <div className="mx-auto w-full max-w-[1040px] px-4 pb-16 pt-4 sm:px-6 lg:px-0">
        {/* Main Competition Detail Card */}
        <article className="overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
          {/* Hero Poster Header */}
          <div className="relative h-[240px] w-full bg-[#0B162C] sm:h-[320px]">
            <Image
              src={competition.image}
              alt={competition.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1040px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091124]/90 via-[#091124]/45 to-transparent" />

            <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block rounded-full bg-[#1B4D89] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                  {competition.category}
                </span>
                <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase text-[#0F2D5E]">
                  Tingkat {competition.level}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {competition.title}
              </h1>
              <p className="mt-1 text-xs font-medium text-white/85 sm:text-sm">
                {competition.posterCaption}
              </p>
            </div>
          </div>

          {/* Body Content */}
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="text-base font-bold text-[#0F172A]">
                Tentang Lomba
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                {competition.description}
              </p>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-xs">
                <div>
                  <dt className="text-[#64748B]">Tingkat</dt>
                  <dd className="mt-1 font-semibold text-[#0F172A]">
                    {competition.level}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Cabang</dt>
                  <dd className="mt-1 font-semibold text-[#0F172A]">
                    {competition.branch}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Batas Pendaftaran</dt>
                  <dd className="mt-1 font-semibold text-[#0F172A]">
                    {competition.deadlineText}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Penyelenggara</dt>
                  <dd className="mt-1 font-semibold text-[#0F172A]">
                    {competition.organizer}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant={isBookmarked ? "secondary" : "primary"}
                  size="lg"
                  onClick={() => toggleBookmark(competition.id)}
                  aria-label={
                    isBookmarked
                      ? "Hapus dari Bookmark"
                      : "Simpan ke Bookmark"
                  }
                  aria-pressed={isBookmarked}
                  className="px-4"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill={isBookmarked ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
                    />
                  </svg>
                </Button>
                <Link
                  href="/request"
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#334155] transition-colors hover:bg-[#F1F5F9]"
                >
                  Ajukan Info Serupa
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Related Competitions */}
        {relatedCompetitions.length > 0 && (
          <section aria-label="Lomba lainnya" className="mt-12">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0F172A]">
                Lomba Lainnya
              </h2>
              <Link
                href="/"
                className="text-xs font-semibold text-[#1B4D89] hover:underline"
              >
                Lihat Semua
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-7">
              {relatedCompetitions.map((item) => (
                <CompetitionCard
                  key={item.id}
                  competition={item}
                  isBookmarked={bookmarkedIds.includes(item.id)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </PortalShell>
  );
}
