"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const AUTO_SLIDE_INTERVAL_MS = 3000;
const SWIPE_THRESHOLD_PX = 40;

const subscribeReducedMotion = (callback) => {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

const getReducedMotionServerSnapshot = () => false;

/**
 * Infinite hero carousel banner with 3s auto-slide, manual swipe/controls, and links to competition detail pages.
 */
export default function HeroCarousel({ slides, activeSlide, onSelectSlide }) {
  const totalSlides = slides.length;

  const trackSlides = useMemo(() => {
    if (totalSlides <= 1) return slides;
    return [slides[totalSlides - 1], ...slides, slides[0]];
  }, [slides, totalSlides]);

  const [trackIndex, setTrackIndex] = useState(
    totalSlides > 1 ? activeSlide + 1 : 0
  );
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const pointerStartXRef = useRef(null);
  const didDragRef = useRef(false);

  const prevSlideIndex = (activeSlide - 1 + totalSlides) % totalSlides;
  const nextSlideIndex = (activeSlide + 1) % totalSlides;

  const goToNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setIsTransitionEnabled(true);
    setTrackIndex((prev) => {
      const next = prev + 1;
      return next > totalSlides + 1 ? totalSlides + 1 : next;
    });
    onSelectSlide((activeSlide + 1) % totalSlides);
  }, [activeSlide, onSelectSlide, totalSlides]);

  const goToPrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setIsTransitionEnabled(true);
    setTrackIndex((prev) => {
      const next = prev - 1;
      return next < 0 ? 0 : next;
    });
    onSelectSlide((activeSlide - 1 + totalSlides) % totalSlides);
  }, [activeSlide, onSelectSlide, totalSlides]);

  const goToIndex = useCallback(
    (index) => {
      if (totalSlides <= 1) return;
      setIsTransitionEnabled(true);
      setTrackIndex(index + 1);
      onSelectSlide(index);
    },
    [onSelectSlide, totalSlides]
  );

  useEffect(() => {
    if (totalSlides <= 1 || isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      goToNext();
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [goToNext, isPaused, prefersReducedMotion, totalSlides]);

  const handleTransitionEnd = () => {
    if (totalSlides <= 1) return;

    if (trackIndex === totalSlides + 1) {
      setIsTransitionEnabled(false);
      setTrackIndex(1);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsTransitionEnabled(true));
      });
    } else if (trackIndex === 0) {
      setIsTransitionEnabled(false);
      setTrackIndex(totalSlides);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsTransitionEnabled(true));
      });
    }
  };

  const handlePointerDown = (e) => {
    if (totalSlides <= 1 || e.button !== 0) return;
    if (e.target.closest("[data-carousel-control]")) return;
    pointerStartXRef.current = e.clientX;
    didDragRef.current = false;
    setIsPaused(true);
    setIsTransitionEnabled(false);
  };

  const handlePointerMove = (e) => {
    if (pointerStartXRef.current === null) return;
    const deltaX = e.clientX - pointerStartXRef.current;
    if (Math.abs(deltaX) > 8) {
      didDragRef.current = true;
    }
    setDragOffset(deltaX);
  };

  const finishPointerDrag = (e) => {
    if (pointerStartXRef.current === null) return;
    const deltaX = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    setDragOffset(0);
    setIsTransitionEnabled(true);
    setIsPaused(false);

    if (deltaX <= -SWIPE_THRESHOLD_PX) {
      goToNext();
    } else if (deltaX >= SWIPE_THRESHOLD_PX) {
      goToPrev();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrev();
    }
  };

  return (
    <section
      aria-label="Sorotan lomba utama"
      className="relative w-full overflow-hidden py-2 sm:py-3"
    >
      <div className="mx-auto flex items-stretch justify-center gap-4 px-4 sm:px-6 lg:px-0">
        {/* Left peeking preview card (desktop) */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Lihat slide sebelumnya"
          className="relative hidden w-[10%] min-w-[90px] cursor-pointer overflow-hidden rounded-r-[20px] opacity-60 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] lg:block"
        >
          <Image
            src={slides[prevSlideIndex].image}
            alt=""
            fill
            sizes="15vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/55 to-transparent" />
        </button>

        {/* Center active slide viewport */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
          className="relative h-[300px] w-full max-w-[1040px] touch-pan-y select-none overflow-hidden rounded-[20px] bg-[#0B162C] shadow-[0_10px_30px_rgba(15,23,42,0.12)] sm:h-[340px] lg:h-[360px]"
        >
          {/* Sliding Infinite Track */}
          <div
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translate3d(calc(-${trackIndex * 100}% + ${dragOffset}px), 0, 0)`,
            }}
            className={`flex h-full w-full ${
              isTransitionEnabled
                ? "transition-transform duration-500 ease-out"
                : "transition-none"
            }`}
          >
            {trackSlides.map((slide, idx) => {
              const isClone =
                totalSlides > 1 && (idx === 0 || idx === trackSlides.length - 1);
              return (
                <Link
                  key={`${slide.id}-${idx}`}
                  href={`/lomba/${slide.id}`}
                  tabIndex={isClone ? -1 : undefined}
                  aria-hidden={isClone || undefined}
                  aria-label={
                    isClone ? undefined : `Lihat detail ${slide.title}`
                  }
                  onClickCapture={(e) => {
                    if (didDragRef.current) {
                      e.preventDefault();
                      didDragRef.current = false;
                    }
                  }}
                  className="relative block h-full w-full shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                >
                  <Image
                    src={slide.image}
                    alt={isClone ? "" : slide.alt}
                    fill
                    priority={idx === 1}
                    sizes="(max-width: 1024px) 100vw, 1040px"
                    draggable={false}
                    className="object-cover"
                  />

                  {/* Contrast Scrim */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#091124]/85 via-[#091124]/60 to-[#091124]/30" />

                  {/* Slide Content */}
                  <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 lg:px-14 lg:py-10">
                    <div className="my-auto max-w-[610px]">
                      {idx === 1 ? (
                        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[32px] lg:text-[36px]">
                          {slide.title}
                        </h1>
                      ) : (
                        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[32px] lg:text-[36px]">
                          {slide.title}
                        </h2>
                      )}
                      <p className="mt-3 line-clamp-5 text-[12px] leading-[1.6] text-white/90 sm:line-clamp-none sm:text-[13.5px]">
                        {slide.description}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* 4 Horizontal Progress Bar Indicators */}
          <div
            data-carousel-control="true"
            className="absolute bottom-6 left-6 z-20 flex items-center gap-2.5 sm:bottom-10 sm:left-10 sm:gap-3 lg:left-14"
            role="tablist"
            aria-label="Pilih sorotan lomba"
          >
            {slides.map((slide, index) => {
              const isActive = activeSlide === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Sorotan ${index + 1}: ${slide.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    goToIndex(index);
                  }}
                  className={`h-1.5 w-14 cursor-pointer rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-20 ${
                    isActive ? "bg-white" : "bg-white/35 hover:bg-white/65"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Right peeking preview card (desktop) */}
        <button
          type="button"
          onClick={goToNext}
          aria-label="Lihat slide berikutnya"
          className="relative hidden w-[10%] min-w-[90px] cursor-pointer overflow-hidden rounded-l-[20px] opacity-60 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] lg:block"
        >
          <Image
            src={slides[nextSlideIndex].image}
            alt=""
            fill
            sizes="15vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-white via-white/55 to-transparent" />
        </button>
      </div>
    </section>
  );
}
