"use client";

import { useState } from "react";

interface VideoShowcaseProps {
  source?: string;
  poster?: string;
}

export default function VideoShowcase({
  source = "/images/homepage/banner_video.mp4",
  poster = "/images/aboutpage/about_video.png",
}: VideoShowcaseProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <section className="bg-[#f5f8fc] py-14 sm:py-20" aria-labelledby="video-title">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#e23b58]">
            SkillKwiz
          </p>
          <h2 id="video-title" className="text-3xl font-bold leading-tight text-[#00418d] sm:text-4xl">
            Skill assessment, made clear
          </h2>
          <p className="mt-4 max-w-lg leading-7 text-slate-700">
            Learn more about SkillKwiz and its approach to authenticated skill
            assessments.
          </p>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-900 shadow-xl">
          <video
            className="h-full w-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster={poster}
            onError={() => setHasError(true)}
          >
            <source src={source} type="video/mp4" />
            Your browser does not support HTML video.
          </video>
          {hasError && (
            <p role="status" className="absolute inset-x-4 bottom-4 rounded-lg bg-black/80 p-3 text-center text-sm text-white">
              The local video could not be played. Please try again in a supported browser.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
