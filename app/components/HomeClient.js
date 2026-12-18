"use client";

import { useState } from "react";
import PortalShell from "./layout/PortalShell";
import CompetitionCatalog from "./lomba/CompetitionCatalog";
import { HERO_SLIDES } from "./lomba/data";
import HeroCarousel from "./lomba/HeroCarousel";

export default function HomeClient() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <PortalShell>
      <HeroCarousel
        slides={HERO_SLIDES}
        activeSlide={activeSlide}
        onSelectSlide={setActiveSlide}
      />
      <CompetitionCatalog mode="all" />
    </PortalShell>
  );
}
