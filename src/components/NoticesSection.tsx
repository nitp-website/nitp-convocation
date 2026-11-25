"use client";

import React, { useState } from "react";
import { useConvocation } from "@/context/ConvocationContext";
import {
  Calendar,
  Download,
  ExternalLink,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category?: string;
  isNew?: boolean;
  isUrgent?: boolean;
  summary?: string;
  fileUrl?: string;
  isExternal?: boolean;
  actionLabel?: string;
  signedBy?: string;
  referenceNo?: string;
}

export default function NoticesSection() {
  const { data, year } = useConvocation();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  if (!data) return null;
  const notices: NoticeItem[] = data.notices || [];

  if (notices.length === 0) {
    return null;
  }

  const isCurrentYear = year === "2026" || !year;
  const categoriesList = notices.map((n) => n.category).filter((c): c is string => Boolean(c));
  const categories = categoriesList.length > 1 ? ["All", ...Array.from(new Set(categoriesList))] : [];

  const filteredNotices =
    activeCategory === "All"
      ? notices
      : notices.filter((n) => n.category === activeCategory);

  const getCategoryColor = (cat?: string) => {
    switch ((cat || "").toLowerCase()) {
      case "rehearsal & stole":
      case "rehearsal":
        return "bg-amber-50 text-amber-800 border-amber-200/80";
      case "degree verification":
      case "degree dispatch":
        return "bg-blue-50 text-blue-800 border-blue-200/80";
      case "campus protocol":
      case "logistics":
        return "bg-purple-50 text-purple-800 border-purple-200/80";
      case "live broadcast":
        return "bg-rose-50 text-rose-800 border-rose-200/80";
      case "medals & honours":
        return "bg-emerald-50 text-emerald-800 border-emerald-200/80";
      default:
        return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  return (
    <section id="notices" className="pt-10 pb-20 bg-gradient-to-b from-white via-slate-50/60 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-slate-200/80 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-slate-950 tracking-tight">
              {isCurrentYear ? "Official Notice Board" : `Archived Notices (${year})`}
            </h2>
          </div>

          {categories.length > 2 && (
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/90 rounded-xl border border-slate-200">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    activeCategory === cat
                      ? "bg-white text-blue-900 shadow-xs border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notice Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredNotices.map((notice) => (
            <div
              key={notice.id}
              className={`bg-white rounded-2xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl relative ${
                notice.isUrgent
                  ? "border-amber-300 ring-1 ring-amber-200/70"
                  : "border-slate-200/90 hover:border-blue-300"
              }`}
            >
              {notice.isUrgent && (
                <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 rounded-t-full"></div>
              )}

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                  <div className="flex items-center gap-2">
                    {notice.category && (
                      <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${getCategoryColor(notice.category)}`}>
                        {notice.category}
                      </span>
                    )}
                    {notice.isNew && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                        <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                        New
                      </span>
                    )}
                    {notice.isUrgent && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                        <ShieldAlert className="w-2.5 h-2.5" aria-hidden="true" />
                        Important
                      </span>
                    )}
                  </div>

                  <div className="flex items-center text-slate-600 text-xs font-semibold gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                    <span>{notice.date}</span>
                  </div>
                </div>

                {notice.referenceNo && (
                  <div className="text-[11px] font-mono text-slate-600 mb-2 font-medium tracking-tight">
                    Ref: {notice.referenceNo}
                  </div>
                )}

                <h3 className="text-lg sm:text-xl font-bold font-sans text-slate-900 leading-snug mb-3">
                  {notice.title}
                </h3>

                {notice.summary && notice.summary !== notice.title && (
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {notice.summary}
                  </p>
                )}
              </div>

              {notice.fileUrl && notice.fileUrl !== "#" && (
                <div className="pt-4 border-t border-slate-100 flex items-center justify-end text-xs">
                  <a
                    href={notice.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-blue-700 text-white font-semibold transition-colors shadow-xs"
                  >
                    {notice.isExternal ? (
                      <>
                        <span>{notice.actionLabel || (notice.category === "Live Broadcast" ? "Watch" : "Open Link")}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{notice.actionLabel || "PDF"}</span>
                      </>
                    )}
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
