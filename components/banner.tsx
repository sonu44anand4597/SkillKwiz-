"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const slides = [
  {
    title: "Skill Assessment",
    description:
      "Evaluate skills through assessments designed to support talent acquisition and workforce development.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Driving licence used as an identity document",
  },
  {
    title: "Quiz Excellence",
    description:
      "Assess skills through focused questions and review results with SkillKwiz.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Professional selecting an option on a laptop",
  },
  {
    title: "Learning Journey",
    description:
      "SkillKwiz supports people and organizations through quantitative skill assessment.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Candidates taking an assessment in a secure center",
  },
  {
    title: "Hiring Simplified",
    description:
      "Access verified assessment reports and make skill-based hiring decisions with SkillKwiz.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "Skill assessment library illustration",
  },
];

const AUTOPLAY_DELAY = 6500;

export default function Banner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const resumeTimer = useRef<number | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, AUTOPLAY_DELAY);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, activeSlide]);

  useEffect(
    () => () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    },
    [],
  );

  const goToSlide = useCallback((index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
    setPaused(true);
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setPaused(false), 9000);
  }, []);

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(distance) > 40) {
      goToSlide(activeSlide + (distance < 0 ? 1 : -1));
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-label="Featured SkillKwiz services"
      className="relative isolate overflow-hidden bg-[#062653] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={handleTouchEnd}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") goToSlide(activeSlide - 1);
        if (event.key === "ArrowRight") goToSlide(activeSlide + 1);
      }}
      tabIndex={0}
    >
      <div className="absolute inset-0 -z-10 bg-[url('/images/homepage/1.png')] bg-cover bg-center opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#062653] via-[#062653]/90 to-[#062653]/35" />

      <div className="mx-auto grid min-w-0 min-h-[500px] max-w-7xl grid-cols-1 items-center gap-8 px-5 py-12 sm:px-8 md:min-h-[560px] md:grid-cols-2 md:py-16">
        <div className="relative z-10 min-w-0 max-w-2xl">
          <p className="mb-4 max-w-[36ch] text-sm font-semibold uppercase tracking-[0.1em] text-[#f6c648] sm:max-w-none sm:tracking-[0.18em]">
            The World&apos;s Largest Skill Assessment Library
          </p>
          <div className="relative min-h-[210px] sm:min-h-[190px]">
            {slides.map((slide, index) => (
              <div
                key={slide.title}
                aria-hidden={index !== activeSlide}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  reducedMotion ? "duration-0" : ""
                } ${index === activeSlide ? "opacity-100" : "pointer-events-none opacity-0"}`}
              >
                <h1 className="max-w-[13ch] text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                  {slide.title}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-blue-50 sm:text-lg">
                  {slide.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/services"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#f73e5d] px-7 font-semibold text-white transition-colors hover:bg-[#df2e4d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get Started
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/60 px-6 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              About SkillKwiz
            </Link>
          </div>
        </div>

        <div className="relative mx-auto flex h-[240px] min-w-0 w-full max-w-[560px] items-center justify-center overflow-hidden rounded-2xl bg-white/95 p-4 shadow-2xl sm:h-[310px] md:h-[370px]">
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              aria-hidden={index !== activeSlide}
              className={`absolute inset-0 transition-opacity duration-500 ${
                reducedMotion ? "duration-0" : ""
              } ${index === activeSlide ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-contain p-3 sm:p-5"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() => goToSlide(activeSlide - 1)}
            className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#00418d] shadow-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
            aria-label="Previous banner slide"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goToSlide(activeSlide + 1)}
            className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#00418d] shadow-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
            aria-label="Next banner slide"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}: ${slide.title}`}
            aria-current={index === activeSlide ? "true" : undefined}
            className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              index === activeSlide ? "w-8 bg-[#f6c648]" : "w-2.5 bg-white/75"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
