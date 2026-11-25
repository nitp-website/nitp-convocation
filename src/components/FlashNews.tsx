"use client";
import { useConvocation } from "@/context/ConvocationContext";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function FlashNews() {
  const { data } = useConvocation();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  if (!data) return null;
  const { INSTITUTE_INFO } = data.info;

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  const year = data.year || "2026";
  const isCurrentYear = year === "2026";
  const dignitariesLink = isCurrentYear ? "/dignitaries" : `/${year}/dignitaries`;
  const graduatesLink = isCurrentYear ? "/graduates" : `/${year}/graduates`;
  const scheduleLink = isCurrentYear ? "/#schedule" : `/${year}#schedule`;
  const recipientsLink = isCurrentYear ? "/#recipients" : `/${year}#recipients`;

  const chiefGuest = data.dignitaries?.find((d: any) => d.badge === "Chief Guest");
  const cgRole = chiefGuest ? (chiefGuest.designation === "Chief Guest" ? chiefGuest.role : chiefGuest.designation) : "";

  const awardsLink = isCurrentYear ? "/awards" : `/${year}/awards`;

  const newsItems: { title: string; link: string; isExternal?: boolean }[] = [
    { title: `${INSTITUTE_INFO.editionRoman || "Convocation"} - Scheduled for ${INSTITUTE_INFO.date} at ${INSTITUTE_INFO.venue || "Main Campus"}.`, link: scheduleLink },
  ];
  if (INSTITUTE_INFO.registrationUrl) {
    newsItems.unshift({
      title: `15th Convocation Registration Link is active now — Register on MIS Portal.`,
      link: INSTITUTE_INFO.registrationUrl,
      isExternal: true,
    });
  }
  if (data.medals?.UG_GOLD_MEDALISTS?.length > 0) {
    newsItems.push({
      title: `Overall & Branch Toppers for ${INSTITUTE_INFO.editionRoman || "Convocation"} declared (Ref: NITP/1210/2026).`,
      link: awardsLink
    });
  }
  if (chiefGuest) {
    if (chiefGuest.designation === "Announcement Forthcoming" || chiefGuest.designation === "Updated Soon") {
      newsItems.push({
        title: `Distinguished Chief Guest for ${INSTITUTE_INFO.editionRoman || "XV Convocation"} to be updated soon.`,
        link: dignitariesLink
      });
    } else {
      newsItems.push({
        title: `${chiefGuest.name}, ${cgRole} addresses graduating batch as Chief Guest.`,
        link: dignitariesLink
      });
    }
  }
  if (INSTITUTE_INFO.nirfRank) {
    newsItems.push({
      title: `NIT Patna ranked ${INSTITUTE_INFO.nirfRank}.`,
      link: recipientsLink
    });
  }
  if (INSTITUTE_INFO.isUpcoming) {
    newsItems.push({
      title: `Degree verification & list of 2026 candidates currently under compilation.`,
      link: graduatesLink
    });
  } else if (INSTITUTE_INFO.totalGraduates) {
    const hasPhdCount = /^\d+[\d,]*\+?$/.test(String(INSTITUTE_INFO.phdScholars ?? "").trim());
    newsItems.push({
      title: hasPhdCount
        ? `${INSTITUTE_INFO.totalGraduates} Degree Recipients & ${INSTITUTE_INFO.phdScholars} Ph.D. Scholars directory now searchable online.`
        : `${INSTITUTE_INFO.totalGraduates} UG & PG Degree Recipients directory now searchable online (Ph.D. scholars updated soon).`,
      link: graduatesLink
    });
  }
  if (INSTITUTE_INFO.bihtaCampus) {
    newsItems.push({ title: INSTITUTE_INFO.bihtaCampus, link: dignitariesLink });
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-8 relative z-20">
      <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-lg shadow-slate-200/40 rounded-2xl flex items-center h-14 relative overflow-hidden pr-2">
        
        {/* Left section: FLASH NEWS label & Left Arrow */}
        <div className="flex items-center h-full bg-blue-50/80 px-3 sm:px-5 shrink-0 z-10 border-r border-blue-100/80">
          <button 
            onClick={scrollLeft}
            className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-blue-700 hover:bg-blue-600 hover:text-white transition-colors duration-200 shrink-0 mr-3 border border-blue-100 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse hidden sm:block"></div>
            <span className="text-blue-900 font-extrabold text-[11px] sm:text-xs tracking-[0.2em] uppercase whitespace-nowrap hidden sm:block">
              Flash News
            </span>
          </div>
        </div>

        {/* Scrolling Content */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 h-full overflow-x-auto hide-scrollbar flex items-center scroll-smooth px-6"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="flex items-center space-x-12 whitespace-nowrap min-w-max">
            {newsItems.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-2.5 group cursor-pointer">
                <span className="text-red-500 font-bold text-base leading-none transition-transform group-hover:rotate-90 duration-300">+</span>
                {item.isExternal ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 group-hover:text-blue-700 text-xs sm:text-[13px] font-semibold transition-colors duration-200"
                  >
                    {item.title}
                  </a>
                ) : (
                  <Link href={item.link} className="text-slate-600 group-hover:text-blue-700 text-xs sm:text-[13px] font-semibold transition-colors duration-200">
                    {item.title}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right section: Right Arrow */}
        <div className="h-full flex items-center bg-gradient-to-l from-white via-white/90 to-transparent pl-10 pr-3 shrink-0 z-10 absolute right-0">
          <button 
            onClick={scrollRight}
            className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-blue-700 hover:bg-blue-600 hover:text-white transition-colors duration-200 shrink-0 border border-blue-100 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
