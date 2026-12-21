"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Calendar,
  Download,
  ExternalLink,
  ShieldAlert,
  Sparkles,
  X,
  Search,
  Tag,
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

export default function NoticesClient({
  data,
}: {
  data: {
    year?: string;
    notices?: NoticeItem[];
    info?: {
      INSTITUTE_INFO?: {
        nameEnglish?: string;
        edition?: string;
        editionRoman?: string;
        date?: string;
      };
    };
  };
}) {
  const notices: NoticeItem[] = useMemo(() => data.notices || [], [data.notices]);
  const currentYear = data.year || "2026";
  const { INSTITUTE_INFO } = data.info || {};
  const isCurrentYear = currentYear === "2026";

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = useMemo(() => {
    const cats = notices.map((n) => n.category).filter((c): c is string => Boolean(c));
    return cats.length > 1 ? ["All", ...Array.from(new Set(cats))] : [];
  }, [notices]);

  const filteredNotices = useMemo(() => {
    return notices.filter((notice) => {
      const matchesCategory = activeCategory === "All" || notice.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        notice.title.toLowerCase().includes(q) ||
        (notice.summary && notice.summary.toLowerCase().includes(q)) ||
        (notice.referenceNo && notice.referenceNo.toLowerCase().includes(q)) ||
        (notice.category && notice.category.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [notices, activeCategory, searchQuery]);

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
    <div className="min-h-screen bg-transparent flex flex-col font-sans text-slate-900">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white pt-32 sm:pt-36 pb-16 px-6 text-center shadow-inner relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-serif font-extrabold tracking-tight text-white">
            {isCurrentYear ? "Official Notice Board" : `Archived Notices (${currentYear})`}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Official notifications for the {INSTITUTE_INFO?.edition || `${currentYear} Convocation`}.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full space-y-8">
        {/* Search and Category Filter Bar */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search notices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200/80">
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 px-2.5 py-1 uppercase tracking-wider">
                <Tag className="w-3 h-3" aria-hidden="true" />
                Category:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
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
        {filteredNotices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredNotices.map((notice, idx) => (
              <div
                key={notice.id || idx}
                className={`bg-white rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-xl relative ${
                  notice.isUrgent
                    ? "border-amber-300 ring-1 ring-amber-200/70"
                    : "border-slate-200/90 hover:border-blue-300"
                }`}
              >
                {notice.isUrgent && (
                  <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 rounded-t-full" />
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

                    <div className="flex items-center text-slate-500 text-xs font-semibold gap-1.5 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                      <span>{notice.date}</span>
                    </div>
                  </div>

                  {notice.referenceNo && (
                    <div className="text-[11px] font-mono text-slate-500 mb-2 font-medium tracking-tight">
                      Ref: {notice.referenceNo}
                    </div>
                  )}

                  <h2 className="text-lg sm:text-xl font-bold font-serif text-slate-900 leading-snug mb-3">
                    {notice.title}
                  </h2>

                  {notice.summary && notice.summary !== notice.title && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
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
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-blue-700 text-white font-semibold transition-colors shadow-xs"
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
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-xl mx-auto space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 font-serif">
              No matching notices found
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              No notices match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-blue-900 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
