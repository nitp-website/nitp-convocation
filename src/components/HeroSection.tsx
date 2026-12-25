"use client";

import Link from "next/link";
import React from "react";
import {
  Award,
  GraduationCap,
  BookOpen,
  Users,
  Calendar,
  Clock,
  MapPin,
  ShieldAlert,
  Bell,
  ArrowRight,
  ExternalLink,
  Download,
} from "lucide-react";
import { useConvocation } from "@/context/ConvocationContext";

export default function HeroSection() {
  const { data } = useConvocation();

  if (!data) return null;
  const INSTITUTE_INFO = data.info?.INSTITUTE_INFO || {};
  const notices = data.notices || [];
  const primaryNotice = notices[0];

  const isNumeric = (val: any) => {
    if (typeof val === "number") return true;
    if (typeof val === "string" && /^\d+[\d,]*\+?$/.test(val.trim())) return true;
    return false;
  };

  const displayVenue = INSTITUTE_INFO?.venue
    ? INSTITUTE_INFO.venue.replace(/,\s*NIT Patna.*$/i, "")
    : "Updated Soon";
  const hasTopBanner = Boolean(INSTITUTE_INFO?.heroBannerImage);

  return (
    <section
      className={`relative overflow-hidden bg-transparent text-slate-900 ${
        hasTopBanner ? "pt-6 sm:pt-10" : "pt-28 sm:pt-36"
      } pb-0 border-b border-sky-200/60`}
    >
      {/* Soft Ambient Winter Frost Glows */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-sky-300/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[400px] h-[400px] bg-blue-300/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pb-16 lg:pb-20">
          {/* Left Column: Heading, Subtitle, Stat Cards & Registration CTA */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            <div className="space-y-3 sm:space-y-4">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-sans font-medium tracking-tight bg-gradient-to-r from-[#D97706] via-[#BE185D] to-[#3730A3] bg-clip-text text-transparent">
                {INSTITUTE_INFO.edition || `Convocation ${data.year || "2026"}`}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.1] text-slate-950 whitespace-nowrap flex items-baseline gap-x-2 sm:gap-x-3.5">
                <span>Celebrating</span>
                <span className="bg-gradient-to-r from-[#EA580C] via-[#E11D48] to-[#3730A3] bg-clip-text text-transparent">
                  Excellence
                </span>
              </h1>

              <p className="text-base sm:text-xl lg:text-2xl font-sans italic tracking-normal pt-1">
                <span className="text-[#4338CA] font-semibold">&ldquo;The Stage is set for the </span>
                <span className="bg-gradient-to-r from-[#EA580C] via-[#DC2626] to-[#E11D48] bg-clip-text text-transparent font-bold">
                  Leaders of Tomorrow
                </span>
                <span className="text-[#4338CA] font-semibold">&rdquo;</span>
              </p>

              <p className="text-sm sm:text-base font-sans font-medium text-slate-600 max-w-lg leading-relaxed pt-2">
                Honouring the scholarly perseverance of doctoral, postgraduate, and undergraduate candidates at India&apos;s 6th oldest engineering institution.
              </p>
            </div>

            {/* Metric / Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 max-w-2xl">
              {/* Card 1: Convocation Edition */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 text-center shadow-sm border border-slate-200/80 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
                <div className="w-9 h-9 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900">
                  {INSTITUTE_INFO?.edition?.split(" ")[0]}
                </div>
                <div className="text-[10px] sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1">
                  Convocation
                </div>
              </div>

              {/* Card 2: Undergraduates */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 text-center shadow-sm border border-slate-200/80 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
                <div className="w-9 h-9 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                {isNumeric(INSTITUTE_INFO?.ugGraduates) ? (
                  <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 truncate">
                    {INSTITUTE_INFO?.ugGraduates}
                  </div>
                ) : (
                  <div className="text-[11px] sm:text-xs font-bold text-slate-700 leading-tight py-1">
                    {INSTITUTE_INFO?.ugGraduates || "Updated Soon"}
                  </div>
                )}
                <div className="text-[10px] sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1">
                  Undergraduates
                </div>
              </div>

              {/* Card 3: Postgraduates */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 text-center shadow-sm border border-slate-200/80 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
                <div className="w-9 h-9 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 bg-indigo-50 text-indigo-700 rounded-xl flex items-center justify-center">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </div>
                {isNumeric(INSTITUTE_INFO?.pgGraduates) ? (
                  <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 truncate">
                    {INSTITUTE_INFO?.pgGraduates}
                  </div>
                ) : (
                  <div className="text-[11px] sm:text-xs font-bold text-slate-700 leading-tight py-1">
                    {INSTITUTE_INFO?.pgGraduates || "Updated Soon"}
                  </div>
                )}
                <div className="text-[10px] sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1">
                  Postgraduates
                </div>
              </div>

              {/* Card 4: PhD Scholars */}
              <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 text-center shadow-sm border border-slate-200/80 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
                <div className="w-9 h-9 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 bg-amber-50 text-amber-700 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                {isNumeric(INSTITUTE_INFO?.phdScholars) ? (
                  <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 truncate">
                    {INSTITUTE_INFO?.phdScholars}
                  </div>
                ) : (
                  <div className="text-[11px] sm:text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-2 py-1 leading-tight">
                    {INSTITUTE_INFO?.phdScholars || "Updated Soon"}
                  </div>
                )}
                <div className="text-[10px] sm:text-[11px] font-semibold text-slate-500 tracking-wider mt-1">
                  PhD <span className="uppercase">Scholars</span>
                </div>
              </div>
            </div>

            {/* Official Registration & Graduate Directory CTA */}
            {INSTITUTE_INFO?.registrationUrl && (
              <div className="max-w-2xl bg-white/95 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-blue-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 leading-snug">
                    15th Convocation Registration Link is active now.
                  </p>
                  <p className="text-xs text-slate-600 font-medium">
                    {INSTITUTE_INFO.date} &bull; {displayVenue}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={INSTITUTE_INFO.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-700/20 transition-all duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>Register Now</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  <Link
                    href={data.year === "2026" ? "/graduates" : `/${data.year}/graduates`}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200 transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
                  >
                    <span>
                      Directory{isNumeric(INSTITUTE_INFO?.totalGraduates) ? ` (${INSTITUTE_INFO.totalGraduates})` : ""}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Light-Themed Official Notice Board */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full" id="notice-board">
            <div className="w-full max-w-lg bg-white/95 backdrop-blur-xl text-slate-900 rounded-[2rem] p-6 sm:p-7 shadow-xl shadow-slate-200/60 border border-slate-200/90 flex flex-col justify-between relative overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-700 shrink-0">
                    <Bell className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base sm:text-lg font-serif font-bold text-slate-900 tracking-wide">
                      Official Notice Board
                    </h2>
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Official Notices List */}
              <div className="space-y-3 my-4 flex-1 max-h-[340px] overflow-y-auto pr-1">
                {notices.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 text-center text-xs font-semibold text-slate-500">
                    Official notices will be updated soon.
                  </div>
                ) : (
                  notices.map((notice: any, idx: number) => {
                    const hasUrl = Boolean(notice.fileUrl && notice.fileUrl !== "#");
                    return (
                      <div
                        key={notice.id || idx}
                        className="p-4 rounded-2xl bg-slate-50/90 hover:bg-blue-50/60 border border-slate-200/80 hover:border-blue-300 transition-all duration-200 flex flex-col gap-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                            {notice.title}
                          </span>
                          {notice.isNew && (
                            <span className="bg-red-600 text-white px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                              NEW
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-3 text-[11px] text-slate-500 pt-1.5 border-t border-slate-200/70 font-mono">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span>{notice.date}</span>
                            {notice.referenceNo && (
                              <span className="text-slate-600 font-semibold">
                                Ref: {notice.referenceNo}
                              </span>
                            )}
                          </div>

                          {hasUrl && (
                            <a
                              href={notice.fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-sans font-bold text-xs text-blue-700 hover:text-blue-900 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 rounded"
                            >
                              {notice.isExternal ? (
                                <>
                                  <span>{notice.actionLabel || "Click Here"}</span>
                                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                </>
                              ) : (
                                <>
                                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>{notice.actionLabel || "View"}</span>
                                </>
                              )}
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer Quick Link */}
              <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
                <Link
                  href={data.year === "2026" ? "/awards" : `/${data.year}/awards`}
                  className="text-xs font-bold text-amber-800 hover:text-amber-900 flex items-center gap-1.5 transition-colors"
                >
                  <Award className="w-4 h-4 text-amber-600" aria-hidden="true" />
                  <span>Browse {data.year || "2026"} Medalists &rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Segment Full Width Announcement Strip */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 shadow-xl relative z-20">
        {/* Segment 1: Deep Blue - Important Announcement */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-4 sm:p-5 flex items-center justify-between space-x-3 border-r border-blue-700/50">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 text-blue-300" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-blue-300">
                IMPORTANT
              </div>
              <div className="text-sm font-bold leading-tight text-white truncate">
                {primaryNotice?.title || "Official Notice"}
              </div>
            </div>
          </div>
          {primaryNotice?.fileUrl && primaryNotice.fileUrl !== "#" && (
            <a
              href={primaryNotice.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors border border-white/10 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{primaryNotice.actionLabel || "Open Link"}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Segment 2: Indigo - Ceremony Date */}
        <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 text-white p-4 sm:p-5 flex items-center space-x-3 border-r border-indigo-700/50">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5 text-indigo-300" aria-hidden="true" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
              CEREMONY DATE
            </div>
            <div className="text-sm font-bold leading-tight text-white">
              {INSTITUTE_INFO.date || "Updated Soon"}
            </div>
          </div>
        </div>

        {/* Segment 3: Slate - Reporting Time */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-4 sm:p-5 flex items-center space-x-3 border-r border-slate-700/50">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-slate-300" aria-hidden="true" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
              REPORTING TIME
            </div>
            <div className="text-sm font-bold leading-tight text-white">
              {INSTITUTE_INFO.reportingTime || "Updated Soon"}
            </div>
          </div>
        </div>

        {/* Segment 4: Navy - Venue */}
        <div className="bg-gradient-to-r from-slate-950 to-black text-white p-4 sm:p-5 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 text-slate-400" aria-hidden="true" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              VENUE
            </div>
            <div className="text-sm font-bold leading-tight text-white">
              {displayVenue}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
