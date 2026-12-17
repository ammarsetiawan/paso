import { Suspense } from "react";
import CompetitionDetailClient from "@/app/components/lomba/CompetitionDetailClient";
import { COMPETITIONS } from "@/app/components/lomba/data";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const competition = COMPETITIONS.find((item) => item.id === id);

  if (!competition) {
    return {
      title: "Lomba Tidak Ditemukan — SMK TI Bazma",
    };
  }

  return {
    title: `${competition.title} — SMK TI Bazma`,
    description: competition.posterCaption || competition.description,
  };
}

async function CompetitionDetailContent({ params }) {
  const { id } = await params;
  const competition = COMPETITIONS.find((item) => item.id === id) || null;
  const relatedCompetitions = COMPETITIONS.filter(
    (item) => item.id !== id
  ).slice(0, 3);

  return (
    <CompetitionDetailClient
      competition={competition}
      relatedCompetitions={relatedCompetitions}
    />
  );
}

function CompetitionDetailFallback() {
  return (
    <div className="mx-auto w-full max-w-[1040px] px-4 pb-16 pt-8 sm:px-6 lg:px-0">
      <div className="h-[240px] w-full animate-pulse rounded-[24px] bg-[#E2E8F0] sm:h-[320px]" />
    </div>
  );
}

export default function CompetitionDetailPage({ params }) {
  return (
    <Suspense fallback={<CompetitionDetailFallback />}>
      <CompetitionDetailContent params={params} />
    </Suspense>
  );
}
