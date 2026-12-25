"use client";

import Image from "next/image";
import React from "react";
import { useConvocation } from "@/context/ConvocationContext";

/**
 * Displays the primary full-width convocation welcome banner at the top of the home page.
 */
export default function HeroBannerSection() {
  const { data } = useConvocation();
  const info = data?.info?.INSTITUTE_INFO || {};
  const bannerImage = info.heroBannerImage;

  if (!bannerImage) return null;

  const edition = info.edition || "15th Annual Convocation Ceremony";
  const date = info.date || "Saturday, 26 December 2026";

  return (
    <section
      aria-label="Official Convocation Banner"
      className="pt-28 sm:pt-32 pb-4 sm:pb-6 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-2xl sm:rounded-3xl p-2 sm:p-3 bg-white/85 backdrop-blur-md border border-amber-200/80 shadow-xl shadow-slate-900/10">
          <div className="overflow-hidden rounded-xl sm:rounded-2xl bg-amber-50/40">
            <Image
              src={encodeURI(bannerImage)}
              alt={`National Institute of Technology Patna — ${edition} (${date})`}
              width={1024}
              height={640}
              sizes="(max-width: 640px) 94vw, (max-width: 1088px) 92vw, 1000px"
              fetchPriority="high"
              loading="eager"
              className="w-full h-auto aspect-[16/10] object-contain block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
