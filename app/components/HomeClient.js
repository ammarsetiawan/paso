"use client";
import { clearCachedUser } from "@/lib/auth-cache";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const HERO_SLIDES = [
  {
    id: 0,
    title: "Kontes Robotika Indonesia",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1500s, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining",
    image: "/images/hero-robotika.jpg",
    alt: "Peserta merakit modul elektronika untuk Kontes Robotika Indonesia",
  },
  {
    id: 1,
    title: "Aksara Nusantara 2026",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    image: "/images/poster-aksara.jpg",
    alt: "Lomba menulis dongeng anak Aksara Nusantara",
  },
  {
    id: 2,
    title: "Green Restoration Challenge",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    image: "/images/poster-green.jpg",
    alt: "Kompetisi video inovasi lingkungan Green Restoration Challenge",
  },
  {
    id: 3,
    title: "Bazma Islamic Competition",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
    image: "/images/poster-bazma.jpg",
    alt: "Kompetisi bakat pelajar Bazma Islamic Competition",
  },
];

const COMPETITIONS = [
  {
    id: "aksara-1",
    title: "AKSARA NUSANTARA",
    posterCaption: "Lomba Menulis Dongeng Anak dengan Aksara Nusantara",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1500s, when designers at",
    category: "BAHASA INDONESIA",
    level: "Nasional",
    branch: "Menulis Kreatif",
    deadlineGroup: "Bulan Ini",
    deadlineText: "30 Desember 2026",
    organizer: "Komunitas Literasi Nusantara (Placeholder)",
    image: "/images/poster-aksara.jpg",
    defaultBookmarked: false,
  },
  {
    id: "green-1",
    title: "GREEN RESTORATION CHALLENGE",
    posterCaption: "LOMBA VIDEO GREEN RESTORATION CHALLENGE",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1500s, when designers at",
    category: "INNOVATION",
    level: "Nasional",
    branch: "Video Kreatif",
    deadlineGroup: "Minggu Ini",
    deadlineText: "18 Desember 2026",
    organizer: "Green Youth Forum (Placeholder)",
    image: "/images/poster-green.jpg",
    defaultBookmarked: false,
  },
  {
    id: "bazma-1",
    title: "BAZMA ISLAMIC COMPETITION",
    posterCaption: "BRING YOUR TALENT, TAKE THE CHALLENGE",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1500s, when designers at",
    category: "ISLAMIC",
    level: "Provinsi",
    branch: "Dakwah Digital",
    deadlineGroup: "Segera Berakhir",
    deadlineText: "15 Desember 2026",
    organizer: "SMK TI Bazma (Placeholder)",
    image: "/images/poster-bazma.jpg",
    defaultBookmarked: false,
  },
  {
    id: "bazma-2",
    title: "BAZMA ISLAMIC COMPETITION",
    posterCaption: "BRING YOUR TALENT, TAKE THE CHALLENGE",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1500s, when designers at",
    category: "ISLAMIC",
    level: "Sekolah",
    branch: "Musabaqah & Karya",
    deadlineGroup: "Bulan Ini",
    deadlineText: "27 Desember 2026",
    organizer: "SMK TI Bazma (Placeholder)",
    image: "/images/poster-bazma.jpg",
    defaultBookmarked: false,
  },
  {
    id: "green-2",
    title: "GREEN RESTORATION CHALLENGE",
    posterCaption: "LOMBA VIDEO GREEN RESTORATION CHALLENGE",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1500s, when designers at",
    category: "INNOVATION",
    level: "Provinsi",
    branch: "Teknologi Ramah Lingkungan",
    deadlineGroup: "Bulan Ini",
    deadlineText: "29 Desember 2026",
    organizer: "Eco Innovation Hub (Placeholder)",
    image: "/images/poster-green.jpg",
    defaultBookmarked: false,
  },
  {
    id: "aksara-2",
    title: "AKSARA NUSANTARA",
    posterCaption: "Lomba Menulis Dongeng Anak dengan Aksara Nusantara",
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1500s, when designers at",
    category: "BAHASA INDONESIA",
    level: "Sekolah",
    branch: "Esai & Sastra",
    deadlineGroup: "Minggu Ini",
    deadlineText: "20 Desember 2026",
    organizer: "Balai Bahasa Pelajar (Placeholder)",
    image: "/images/poster-aksara.jpg",
    defaultBookmarked: false,
  },
];

const INFO_CONTENT = {
  "tentang-kami": {
    title: "Tentang Kami (Placeholder)",
    body: "SMK TI Bazma Info Lomba merupakan portal informasi kompetisi bagi pelajar untuk menemukan berbagai lomba akademik, inovasi teknologi, literasi, maupun keagamaan dalam satu tempat.",
  },
  "pusat-bantuan": {
    title: "Pusat Bantuan (Placeholder)",
    body: "Gunakan kolom pencarian dan filter di halaman utama untuk menyaring lomba berdasarkan kategori, tingkat, cabang, atau batas pendaftaran. Klik ikon bookmark untuk menyimpan lomba favoritmu.",
  },
  "hubungi-kami": {
    title: "Hubungi Kami (Placeholder)",
    body: "Untuk pertanyaan seputar informasi atau pengajuan lomba baru, hubungi kami melalui lorem.ipsum@example.com atau gunakan menu Request Lomba di bagian navigasi atas.",
  },
  "kebijakan-privasi": {
    title: "Kebijakan Privasi (Placeholder)",
    body: "Dokumen kebijakan privasi resmi akan diperbarui di sini setelah kebijakan final tersedia.",
  },
  "syarat-ketentuan": {
    title: "Syarat & Ketentuan (Placeholder)",
    body: "Dokumen syarat dan ketentuan penggunaan platform Info Lomba akan diperbarui di sini.",
  },
};

function BrandLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] rounded-lg"
    >
      <Image
        src="/images/logo-smk-ti-bazma.png"
        alt="Logo SMK TI Bazma"
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 object-contain"
      />
      <div className="leading-tight">
        <span className="block text-[15px] font-bold tracking-tight text-[#0F172A]">
          SMK TI Bazma
        </span>
        <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
          INFO LOMBA
        </span>
      </div>
    </Link>
  );
}

export default function HomeClient() {
  const router = useRouter();
  const [activeNav, setActiveNav] = useState("info"); // "info" | "request" | "bookmark"
  const [activeSlide, setActiveSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [branchFilter, setBranchFilter] = useState("");
  const [deadlineFilter, setDeadlineFilter] = useState("");
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [selectedCompetition, setSelectedCompetition] = useState(null);
  const [infoModalKey, setInfoModalKey] = useState(null);
  const [requestForm, setRequestForm] = useState({
    title: "",
    category: "",
    organizer: "",
    notes: "",
  });
  const [requestStatus, setRequestStatus] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedCompetition(null);
        setInfoModalKey(null);
        setIsProfileOpen(false);
        setIsMobileFilterOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      clearCachedUser();
      setIsProfileOpen(false);
      setIsLoggingOut(false);
      router.replace("/login");
      router.refresh();
    }
  };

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
      if (activeNav === "bookmark" && !bookmarkedIds.includes(item.id)) {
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
    activeNav,
    bookmarkedIds,
    searchQuery,
    categoryFilter,
    levelFilter,
    branchFilter,
    deadlineFilter,
  ]);

  const toggleBookmark = (id) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setSearchQuery("");
    setCategoryFilter("");
    setLevelFilter("");
    setBranchFilter("");
    setDeadlineFilter("");
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!requestForm.title.trim() || !requestForm.category.trim()) {
      setRequestStatus("Nama lomba dan kategori wajib diisi.");
      return;
    }
    setRequestStatus(
      `Pengajuan "${requestForm.title.trim()}" berhasil dicatat (simulasi placeholder).`
    );
    setRequestForm({ title: "", category: "", organizer: "", notes: "" });
  };

  const prevSlideIndex =
    (activeSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
  const nextSlideIndex = (activeSlide + 1) % HERO_SLIDES.length;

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

  const quickFilters = [
    { id: "qf-deadline-urgent", label: "Segera Berakhir", type: "deadline", value: "Segera Berakhir" },
    { id: "qf-deadline-week", label: "Minggu Ini", type: "deadline", value: "Minggu Ini" },
    { id: "qf-level-nasional", label: "Nasional", type: "level", value: "Nasional" },
    { id: "qf-cat-innovation", label: "Innovation", type: "category", value: "INNOVATION" },
    { id: "qf-cat-islamic", label: "Islamic", type: "category", value: "ISLAMIC" },
    { id: "qf-cat-bahasa", label: "Bahasa Indonesia", type: "category", value: "BAHASA INDONESIA" },
  ];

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

  const filterSelectClass =
    "appearance-none rounded-full border border-[#1B4D89]/75 bg-white pl-4 pr-9 py-2 text-[12px] sm:text-[13px] text-[#334155] transition-colors hover:border-[#1B4D89] focus:outline-none focus:ring-2 focus:ring-[#2D96F3]/30 cursor-pointer";

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      {/* Top Navbar */}
      <header className="w-full bg-white">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Center Floating Pill Nav */}
          <nav
            aria-label="Navigasi utama"
            className="order-3 w-full md:order-2 md:w-auto flex justify-center"
          >
            <div className="inline-flex items-center gap-5 sm:gap-8 rounded-full border border-[#E5E7EB] bg-white px-5 sm:px-8 py-2.5 shadow-[0_6px_22px_rgba(15,23,42,0.08)]">
              <button
                type="button"
                onClick={() => setActiveNav("info")}
                className={`text-[13px] sm:text-[14px] transition-colors cursor-pointer pb-0.5 ${
                  activeNav === "info"
                    ? "font-semibold text-[#111827] border-b-2 border-[#111827]"
                    : "font-medium text-[#475569] hover:text-[#111827]"
                }`}
              >
                Informasi Lomba
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveNav("request");
                  setRequestStatus("");
                }}
                className={`text-[13px] sm:text-[14px] transition-colors cursor-pointer pb-0.5 ${
                  activeNav === "request"
                    ? "font-semibold text-[#111827] border-b-2 border-[#111827]"
                    : "font-medium text-[#475569] hover:text-[#111827]"
                }`}
              >
                Request Lomba
              </button>
              <button
                type="button"
                onClick={() => setActiveNav("bookmark")}
                className={`inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] transition-colors cursor-pointer pb-0.5 ${
                  activeNav === "bookmark"
                    ? "font-semibold text-[#111827] border-b-2 border-[#111827]"
                    : "font-medium text-[#475569] hover:text-[#111827]"
                }`}
              >
                <span>Bookmark</span>
                {bookmarkedIds.length > 0 && (
                  <span className="rounded-full bg-[#1B4D89] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                    {bookmarkedIds.length}
                  </span>
                )}
              </button>
            </div>
          </nav>

          {/* Right User Profile Pill */}
          <div className="relative order-2 md:order-3">
            <button
              type="button"
              onClick={() => setIsProfileOpen((prev) => !prev)}
              aria-expanded={isProfileOpen}
              aria-haspopup="menu"
              className="flex items-center gap-2.5 rounded-full bg-[#3A82C4] pl-3.5 pr-1.5 py-1 text-white shadow-sm transition-colors hover:bg-[#2F73B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2 cursor-pointer"
            >
              <svg
                className="h-3.5 w-3.5 text-white/90"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                />
              </svg>
              <span className="text-[13px] font-medium">Ammar</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#173D7A] text-[11px] font-bold text-white">
                AM
              </span>
            </button>

            {isProfileOpen && (
              <div
                role="menu"
                className="absolute right-0 z-30 mt-2 w-48 rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-lg"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setActiveNav("bookmark");
                    setIsProfileOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] text-[#334155] hover:bg-[#F1F5F9]"
                >
                  <span>Bookmark Saya</span>
                  <span className="text-xs font-semibold text-[#1B4D89]">
                    {bookmarkedIds.length}
                  </span>
                </button>
                <Link
                  href="/login"
                  role="menuitem"
                  className="block rounded-xl px-3 py-2 text-[13px] text-[#334155] hover:bg-[#F1F5F9]"
                >
                  Masuk Akun
                </Link>
                <Link
                  href="/registration"
                  role="menuitem"
                  className="block rounded-xl px-3 py-2 text-[13px] font-medium text-[#1B4D89] hover:bg-[#F1F5F9]"
                >
                  Daftar Akun Baru
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  disabled={isLoggingOut}
                  onClick={handleLogout}
                  className="text-red-500 flex w-full font-bold items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] text-[#334155] hover:bg-[#F1F5F9] disabled:opacity-60"
                >
                  <span>{isLoggingOut ? "Keluar..." : "logout"}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Carousel Banner with Peeking Side Cards (hanya di tab Informasi Lomba) */}
        {activeNav === "info" && (
          <section
            aria-label="Sorotan lomba utama"
            className="relative w-full overflow-hidden py-2 sm:py-3"
          >
          <div className="mx-auto flex items-stretch justify-center gap-4 px-4 sm:px-6 lg:px-0">
            {/* Left peeking preview card (desktop) */}
            <button
              type="button"
              onClick={() => setActiveSlide(prevSlideIndex)}
              aria-label="Lihat slide sebelumnya"
              className="relative hidden lg:block w-[10%] min-w-[90px] overflow-hidden rounded-r-[20px] opacity-60 transition-opacity hover:opacity-80 cursor-pointer"
            >
              <Image
                src={HERO_SLIDES[prevSlideIndex].image}
                alt=""
                fill
                sizes="15vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/55 to-transparent" />
            </button>

            {/* Center active slide card */}
            <div className="relative h-[300px] sm:h-[340px] lg:h-[360px] w-full max-w-[1040px] overflow-hidden rounded-[20px] bg-[#0B162C] shadow-[0_10px_30px_rgba(15,23,42,0.12)]">
              {HERO_SLIDES.map((slide, index) => (
                <div
                  key={slide.id}
                  aria-hidden={activeSlide !== index}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    activeSlide === index
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 1040px"
                    className="object-cover"
                  />
                </div>
              ))}

              {/* Contrast Scrim */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#091124]/85 via-[#091124]/60 to-[#091124]/30" />

              {/* Slide Content */}
              <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 lg:px-14 lg:py-10">
                <div className="my-auto max-w-[610px]">
                  <h1 className="text-2xl sm:text-[32px] lg:text-[36px] font-bold tracking-tight text-white">
                    {HERO_SLIDES[activeSlide].title}
                  </h1>
                  <p className="mt-3 text-[12px] sm:text-[13.5px] leading-[1.6] text-white/90 line-clamp-5 sm:line-clamp-none">
                    {HERO_SLIDES[activeSlide].description}
                  </p>
                </div>

                {/* 4 Horizontal Progress Bar Indicators */}
                <div
                  className="flex items-center gap-2.5 sm:gap-3 pt-2"
                  role="tablist"
                  aria-label="Pilih sorotan lomba"
                >
                  {HERO_SLIDES.map((slide, index) => {
                    const isActive = activeSlide === index;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Sorotan ${index + 1}: ${slide.title}`}
                        onClick={() => setActiveSlide(index)}
                        className={`h-1.5 w-14 sm:w-20 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          isActive
                            ? "bg-white"
                            : "bg-white/35 hover:bg-white/65"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right peeking preview card (desktop) */}
            <button
              type="button"
              onClick={() => setActiveSlide(nextSlideIndex)}
              aria-label="Lihat slide berikutnya"
              className="relative hidden lg:block w-[10%] min-w-[90px] overflow-hidden rounded-l-[20px] opacity-60 transition-opacity hover:opacity-80 cursor-pointer"
            >
              <Image
                src={HERO_SLIDES[nextSlideIndex].image}
                alt=""
                fill
                sizes="15vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-white via-white/55 to-transparent" />
            </button>
          </div>
        </section>
        )}

        {/* Request Lomba View OR Competitions Catalog */}
        {activeNav === "request" ? (
          <section
            aria-label="Formulir request lomba"
            className="mx-auto w-full max-w-[760px] px-4 py-10 sm:px-6"
          >
            <div className="rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                    Request Informasi Lomba
                  </h2>
                  <p className="mt-1 text-sm text-[#475569]">
                    Ajukan informasi lomba baru agar dapat ditinjau dan
                    ditampilkan di portal SMK TI Bazma.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveNav("info")}
                  className="rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-semibold text-[#334155] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  Kembali ke Daftar
                </button>
              </div>

              <form onSubmit={handleRequestSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="req-title"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    Nama Lomba
                  </label>
                  <input
                    id="req-title"
                    type="text"
                    placeholder="Contoh: Olimpiade Inovasi Pelajar 2026"
                    value={requestForm.title}
                    onChange={(e) =>
                      setRequestForm((p) => ({ ...p, title: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#111827] focus:border-[#2D96F3] focus:outline-none focus:ring-2 focus:ring-[#2D96F3]/20"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="req-category"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Kategori Lomba
                    </label>
                    <input
                      id="req-category"
                      type="text"
                      placeholder="Contoh: Innovation, Islamic, Bahasa"
                      value={requestForm.category}
                      onChange={(e) =>
                        setRequestForm((p) => ({
                          ...p,
                          category: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#111827] focus:border-[#2D96F3] focus:outline-none focus:ring-2 focus:ring-[#2D96F3]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="req-organizer"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Penyelenggara
                    </label>
                    <input
                      id="req-organizer"
                      type="text"
                      placeholder="Nama instansi atau komunitas"
                      value={requestForm.organizer}
                      onChange={(e) =>
                        setRequestForm((p) => ({
                          ...p,
                          organizer: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#111827] focus:border-[#2D96F3] focus:outline-none focus:ring-2 focus:ring-[#2D96F3]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="req-notes"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    Tautan / Catatan Tambahan
                  </label>
                  <textarea
                    id="req-notes"
                    rows={3}
                    placeholder="Tulis tautan pendaftaran atau detail singkat lomba..."
                    value={requestForm.notes}
                    onChange={(e) =>
                      setRequestForm((p) => ({ ...p, notes: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#111827] focus:border-[#2D96F3] focus:outline-none focus:ring-2 focus:ring-[#2D96F3]/20"
                  />
                </div>

                {requestStatus && (
                  <p className="rounded-xl bg-[#E0F2FE] px-4 py-2.5 text-xs font-medium text-[#075985]">
                    {requestStatus}
                  </p>
                )}

                <button
                  type="submit"
                  className="rounded-full bg-[#1B4D89] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#153C6C] cursor-pointer"
                >
                  Kirim Pengajuan
                </button>
              </form>
            </div>
          </section>
        ) : (
          <>
            {/* Search & Filter Row (Responsive: Mobile Sheet Trigger + Desktop Pills) */}
            <section
              aria-label="Pencarian dan filter lomba"
              className="mx-auto w-full max-w-[1040px] px-4 pt-5 pb-3 sm:px-6 lg:px-0 md:pt-6 md:pb-4"
            >
              {/* Mobile Search + Filter Trigger Bar */}
              <div className="md:hidden">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex flex-1 items-center rounded-full border border-[#1B4D89] bg-white px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-[#2D96F3]/30">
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
                    <label htmlFor="home-search-mobile" className="sr-only">
                      Cari lomba
                    </label>
                    <input
                      id="home-search-mobile"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search..."
                      className="w-full bg-transparent px-2.5 text-[13px] text-[#111827] placeholder:text-[#64748B] focus:outline-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsMobileFilterOpen(true)}
                    aria-label="Buka filter lomba"
                    aria-expanded={isMobileFilterOpen}
                    className="relative flex h-11 w-12 shrink-0 items-center justify-center rounded-full border border-[#1B4D89] bg-white text-[#0F172A] transition-colors hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] cursor-pointer"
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
                <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                  {quickFilters.map((qf) => {
                    const active = isQuickFilterActive(qf);
                    return (
                      <button
                        key={qf.id}
                        type="button"
                        onClick={() => toggleQuickFilter(qf)}
                        aria-pressed={active}
                        className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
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
                      onClick={resetFilters}
                      className="shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-semibold text-[#1B4D89] cursor-pointer"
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
              <div className="hidden md:flex flex-wrap items-center gap-3">
                {/* Search Input Pill */}
                <div className="relative flex w-full sm:w-[240px] items-center rounded-full border border-[#1B4D89] bg-white px-3.5 py-2 focus-within:ring-2 focus-within:ring-[#2D96F3]/30">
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
                  <label htmlFor="home-search" className="sr-only">
                    Cari lomba
                  </label>
                  <input
                    id="home-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ..."
                    className="w-full bg-transparent px-2.5 text-[12px] sm:text-[13px] text-[#111827] placeholder:text-[#64748B] focus:outline-none"
                  />
                </div>

                {/* Kategori Lomba */}
                <div className="relative">
                  <label htmlFor="filter-category" className="sr-only">
                    Kategori Lomba
                  </label>
                  <select
                    id="filter-category"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className={filterSelectClass}
                  >
                    <option value="">Kategori Lomba</option>
                    {uniqueCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <SelectChevron />
                </div>

                {/* Tingkat Lomba */}
                <div className="relative">
                  <label htmlFor="filter-level" className="sr-only">
                    Tingkat Lomba
                  </label>
                  <select
                    id="filter-level"
                    value={levelFilter}
                    onChange={(e) => setLevelFilter(e.target.value)}
                    className={filterSelectClass}
                  >
                    <option value="">Tingkat Lomba</option>
                    {uniqueLevels.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                  <SelectChevron />
                </div>

                {/* Cabang Lomba */}
                <div className="relative">
                  <label htmlFor="filter-branch" className="sr-only">
                    Cabang Lomba
                  </label>
                  <select
                    id="filter-branch"
                    value={branchFilter}
                    onChange={(e) => setBranchFilter(e.target.value)}
                    className={filterSelectClass}
                  >
                    <option value="">Cabang Lomba</option>
                    {uniqueBranches.map((br) => (
                      <option key={br} value={br}>
                        {br}
                      </option>
                    ))}
                  </select>
                  <SelectChevron />
                </div>

                {/* Batas pendaftaran */}
                <div className="relative">
                  <label htmlFor="filter-deadline" className="sr-only">
                    Batas pendaftaran
                  </label>
                  <select
                    id="filter-deadline"
                    value={deadlineFilter}
                    onChange={(e) => setDeadlineFilter(e.target.value)}
                    className={filterSelectClass}
                  >
                    <option value="">Batas pendaftaran</option>
                    {uniqueDeadlines.map((dl) => (
                      <option key={dl} value={dl}>
                        {dl}
                      </option>
                    ))}
                  </select>
                  <SelectChevron />
                </div>

                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#1B4D89] hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </section>

            {/* Competition Cards Grid */}
            <section
              aria-label="Daftar informasi lomba"
              className="mx-auto w-full max-w-[1040px] px-4 pb-16 pt-2 sm:px-6 lg:px-0"
            >
              {filteredCompetitions.length === 0 ? (
                <div className="rounded-[22px] border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-14 text-center">
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    {activeNav === "bookmark"
                      ? "Belum Ada Lomba di Bookmark"
                      : "Lomba Tidak Ditemukan"}
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#475569]">
                    {activeNav === "bookmark"
                      ? "Simpan lomba yang menarik dengan menekan ikon bookmark di bagian bawah kartu lomba."
                      : "Coba ubah kata kunci pencarian atau reset filter yang sedang aktif."}
                  </p>
                  <div className="mt-5 flex justify-center gap-3">
                    {activeNav === "bookmark" ? (
                      <button
                        type="button"
                        onClick={() => setActiveNav("info")}
                        className="rounded-full bg-[#1B4D89] px-5 py-2 text-xs font-semibold text-white hover:bg-[#153C6C] cursor-pointer"
                      >
                        Lihat Semua Lomba
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="rounded-full bg-[#1B4D89] px-5 py-2 text-xs font-semibold text-white hover:bg-[#153C6C] cursor-pointer"
                      >
                        Reset Filter
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-7">
                  {filteredCompetitions.map((item) => {
                    const isBookmarked = bookmarkedIds.includes(item.id);
                    return (
                      <article
                        key={item.id}
                        className="group relative flex aspect-[3/4.05] sm:aspect-[3/3.65] flex-col justify-end overflow-hidden rounded-[18px] sm:rounded-[22px] border border-[#E2E8F0] bg-[#0F172A] shadow-[0_6px_24px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:-translate-y-1"
                      >
                        {/* Full-bleed Poster Artwork */}
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />

                        {/* Top Poster Branding Strip */}
                        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between bg-gradient-to-b from-[#091124]/65 via-[#091124]/20 to-transparent p-2.5 sm:p-4">
                          <span className="max-w-[76%] text-[9.5px] sm:text-[12px] font-bold leading-snug text-white drop-shadow line-clamp-2">
                            {item.posterCaption}
                          </span>
                          <span className="hidden sm:inline-block rounded-md bg-white/90 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#0F2D5E]">
                            {item.level}
                          </span>
                        </div>

                        {/* Bottom Frosted Info Panel */}
                        <div className="relative z-10 bg-gradient-to-b from-white/75 via-white/95 to-white px-3 pt-3 pb-3 sm:px-5 sm:pt-4 sm:pb-4 backdrop-blur-[8px]">
                          <h2 className="text-[11px] sm:text-[14px] font-extrabold uppercase tracking-tight text-[#0F172A] line-clamp-2 sm:line-clamp-none">
                            {item.title}
                          </h2>
                          <p className="mt-1 line-clamp-2 sm:line-clamp-3 text-[9.5px] sm:text-[11px] leading-[1.4] sm:leading-[1.45] text-[#334155]">
                            {item.description}
                          </p>

                          <div className="mt-2 sm:mt-2.5">
                            <span className="inline-block rounded-full bg-[#1B4D89] px-2 sm:px-3 py-0.5 text-[8px] sm:text-[9.5px] font-bold uppercase tracking-wide text-white">
                              {item.category}
                            </span>
                          </div>

                          <div className="mt-2 sm:mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-2 sm:pt-2.5">
                            <button
                              type="button"
                              onClick={() => toggleBookmark(item.id)}
                              aria-label={
                                isBookmarked
                                  ? `Hapus ${item.title} dari bookmark`
                                  : `Simpan ${item.title} ke bookmark`
                              }
                              aria-pressed={isBookmarked}
                              className="rounded-md p-1 text-[#0F172A] transition-colors hover:bg-[#E2E8F0]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] cursor-pointer"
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

                            <button
                              type="button"
                              onClick={() => setSelectedCompetition(item)}
                              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-[#0F172A] transition-colors hover:text-[#1B4D89] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] cursor-pointer"
                            >
                              <span>Informasi Lomba</span>
                              <span aria-hidden="true">↗</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#E2E8F0] bg-[#F4F7FB] text-[#475569]">
        <div className="mx-auto w-full max-w-[1040px] px-4 py-12 sm:px-6 lg:px-0">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand + Lorem */}
            <div className="lg:col-span-5 space-y-3">
              <BrandLogo />
              <p className="max-w-[260px] text-[12px] leading-relaxed text-[#64748B]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt.
              </p>
            </div>

            {/* Navigasi */}
            <div className="lg:col-span-2">
              <h3 className="text-[13px] font-bold text-[#0F172A]">Navigasi</h3>
              <ul className="mt-3 space-y-2 text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNav("info");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="hover:text-[#0F172A] cursor-pointer"
                  >
                    Informasi Lomba
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNav("request");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="hover:text-[#0F172A] cursor-pointer"
                  >
                    Request Lomba
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNav("bookmark");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="hover:text-[#0F172A] cursor-pointer"
                  >
                    Bookmark
                  </button>
                </li>
              </ul>
            </div>

            {/* Informasi */}
            <div className="lg:col-span-2">
              <h3 className="text-[13px] font-bold text-[#0F172A]">
                Informasi
              </h3>
              <ul className="mt-3 space-y-2 text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModalKey("tentang-kami")}
                    className="hover:text-[#0F172A] cursor-pointer"
                  >
                    Tentang Kami
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModalKey("pusat-bantuan")}
                    className="hover:text-[#0F172A] cursor-pointer"
                  >
                    Pusat Bantuan
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModalKey("hubungi-kami")}
                    className="hover:text-[#0F172A] cursor-pointer"
                  >
                    Hubungi Kami
                  </button>
                </li>
              </ul>
            </div>

            {/* Kontak */}
            <div className="lg:col-span-3">
              <h3 className="text-[13px] font-bold text-[#0F172A]">Kontak</h3>
              <ul className="mt-3 space-y-2 text-[12px] text-[#64748B]">
                <li>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </li>
                <li>
                  <a
                    href="mailto:lorem.ipsum@example.com"
                    className="text-[#1B4D89] hover:underline"
                  >
                    lorem.ipsum@example.com
                  </a>
                </li>
                <li>+00 000 0000 0000</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6 text-[11px] text-[#64748B] sm:flex-row">
            <p>© 2026 SMK TI Bazma. Lorem ipsum dolor sit amet.</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setInfoModalKey("kebijakan-privasi")}
                className="hover:text-[#0F172A] cursor-pointer"
              >
                Kebijakan Privasi
              </button>
              <button
                type="button"
                onClick={() => setInfoModalKey("syarat-ketentuan")}
                className="hover:text-[#0F172A] cursor-pointer"
              >
                Syarat &amp; Ketentuan
              </button>
              <span>Instagram · LinkedIn</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Detail Lomba Modal */}
      {selectedCompetition && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="comp-modal-title"
          onClick={() => setSelectedCompetition(null)}
        >
          <div
            className="w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-44 w-full bg-[#0F172A]">
              <Image
                src={selectedCompetition.image}
                alt={selectedCompetition.title}
                fill
                sizes="520px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091124]/85 via-[#091124]/30 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-5">
                <span className="inline-block w-fit rounded-full bg-[#1B4D89] px-3 py-0.5 text-[10px] font-bold uppercase text-white">
                  {selectedCompetition.category}
                </span>
                <h2
                  id="comp-modal-title"
                  className="mt-1.5 text-xl font-bold text-white"
                >
                  {selectedCompetition.title}
                </h2>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm leading-relaxed text-[#475569]">
                {selectedCompetition.description}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#F8FAFC] p-4 text-xs">
                <div>
                  <dt className="text-[#64748B]">Tingkat</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {selectedCompetition.level}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Cabang</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {selectedCompetition.branch}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Batas Pendaftaran</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {selectedCompetition.deadlineText}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Penyelenggara</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {selectedCompetition.organizer}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => toggleBookmark(selectedCompetition.id)}
                  className="rounded-full border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#334155] hover:bg-[#F1F5F9] cursor-pointer"
                >
                  {bookmarkedIds.includes(selectedCompetition.id)
                    ? "Hapus Bookmark"
                    : "Simpan Bookmark"}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCompetition(null)}
                  className="rounded-full bg-[#1B4D89] px-5 py-2 text-xs font-semibold text-white hover:bg-[#153C6C] cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Filter Bottom Sheet */}
      {isMobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-filter-title"
          onClick={() => setIsMobileFilterOpen(false)}
        >
          <div
            className="flex max-h-[85vh] w-full flex-col rounded-t-[24px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-1">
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
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label="Tutup filter"
                className="rounded-full p-1.5 text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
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
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              {/* Filter Cepat */}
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
                        onClick={() => toggleQuickFilter(qf)}
                        aria-pressed={active}
                        className={`rounded-full border px-3.5 py-2 text-[12px] transition-colors cursor-pointer ${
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

              {/* Kategori Lomba */}
              <div>
                <h3 className="text-[14px] font-bold text-[#0F172A]">
                  Kategori Lomba
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {uniqueCategories.map((cat) => {
                    const active = categoryFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          setCategoryFilter((prev) => (prev === cat ? "" : cat))
                        }
                        aria-pressed={active}
                        className={`rounded-full border px-3.5 py-2 text-[12px] transition-colors cursor-pointer ${
                          active
                            ? "border-[#1B4D89] bg-[#EFF6FF] font-semibold text-[#1B4D89]"
                            : "border-[#CBD5E1] bg-white text-[#475569]"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tingkat Lomba */}
              <div>
                <h3 className="text-[14px] font-bold text-[#0F172A]">
                  Tingkat Lomba
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {uniqueLevels.map((lvl) => {
                    const active = levelFilter === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() =>
                          setLevelFilter((prev) => (prev === lvl ? "" : lvl))
                        }
                        aria-pressed={active}
                        className={`rounded-full border px-3.5 py-2 text-[12px] transition-colors cursor-pointer ${
                          active
                            ? "border-[#1B4D89] bg-[#EFF6FF] font-semibold text-[#1B4D89]"
                            : "border-[#CBD5E1] bg-white text-[#475569]"
                        }`}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cabang Lomba */}
              <div>
                <h3 className="text-[14px] font-bold text-[#0F172A]">
                  Cabang Lomba
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {uniqueBranches.map((br) => {
                    const active = branchFilter === br;
                    return (
                      <button
                        key={br}
                        type="button"
                        onClick={() =>
                          setBranchFilter((prev) => (prev === br ? "" : br))
                        }
                        aria-pressed={active}
                        className={`rounded-full border px-3.5 py-2 text-[12px] transition-colors cursor-pointer ${
                          active
                            ? "border-[#1B4D89] bg-[#EFF6FF] font-semibold text-[#1B4D89]"
                            : "border-[#CBD5E1] bg-white text-[#475569]"
                        }`}
                      >
                        {br}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Batas Pendaftaran */}
              <div>
                <h3 className="text-[14px] font-bold text-[#0F172A]">
                  Batas pendaftaran
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {uniqueDeadlines.map((dl) => {
                    const active = deadlineFilter === dl;
                    return (
                      <button
                        key={dl}
                        type="button"
                        onClick={() =>
                          setDeadlineFilter((prev) => (prev === dl ? "" : dl))
                        }
                        aria-pressed={active}
                        className={`rounded-full border px-3.5 py-2 text-[12px] transition-colors cursor-pointer ${
                          active
                            ? "border-[#1B4D89] bg-[#EFF6FF] font-semibold text-[#1B4D89]"
                            : "border-[#CBD5E1] bg-white text-[#475569]"
                        }`}
                      >
                        {dl}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky Action Bar */}
            <div className="flex items-center gap-3 border-t border-[#E2E8F0] px-5 py-3.5">
              <button
                type="button"
                onClick={resetFilters}
                className="flex-1 rounded-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-[1.6] rounded-full bg-[#1B4D89] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#153C6C] cursor-pointer"
              >
                Tampilkan {filteredCompetitions.length} Lomba
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Info Placeholder Modal */}
      {infoModalKey && INFO_CONTENT[infoModalKey] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-title"
          onClick={() => setInfoModalKey(null)}
        >
          <div
            className="w-full max-w-[440px] rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="info-modal-title"
              className="text-lg font-bold text-[#0F172A]"
            >
              {INFO_CONTENT[infoModalKey].title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              {INFO_CONTENT[infoModalKey].body}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setInfoModalKey(null)}
                className="rounded-full bg-[#1B4D89] px-5 py-2 text-xs font-semibold text-white hover:bg-[#153C6C] cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SelectChevron() {
  return (
    <svg
      className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#1B4D89]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
      />
    </svg>
  );
}
