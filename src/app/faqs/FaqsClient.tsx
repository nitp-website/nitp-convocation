"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronDown, ExternalLink, HelpCircle, Mail, Phone, Search, ArrowRight } from "lucide-react";

interface FaqItem {
  id: number;
  category: string;
  question: string;
  answer: string[];
  linkLabel?: string;
  linkUrl?: string;
  email?: string;
  phone?: string;
}

/**
 * Full-page client view for searchable and categorized Convocation FAQs.
 */
export default function FaqsClient({ data }: { data: { year?: string; info?: { INSTITUTE_INFO?: { edition?: string; date?: string } }; faqs?: FaqItem[] } }) {
  const faqs: FaqItem[] = useMemo(() => data?.faqs || [], [data?.faqs]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [openId, setOpenId] = useState<number | null>(1);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    faqs.forEach((f) => {
      if (f.category) seen.add(f.category);
    });
    return ["ALL", ...Array.from(seen)];
  }, [faqs]);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return faqs.filter((item) => {
      const matchesCat = selectedCategory === "ALL" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.answer.some((line) => line.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [faqs, searchQuery, selectedCategory]);

  const editionLabel = data?.info?.INSTITUTE_INFO?.edition || `${data?.year || "2026"} Convocation Ceremony`;

  return (
    <div className="min-h-screen bg-[#FBF9F5] flex flex-col font-sans text-slate-900">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white pt-32 sm:pt-36 pb-14 px-4 sm:px-6 lg:px-8 text-center shadow-inner relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Frequently Asked Questions</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-extrabold tracking-tight text-white">
            Convocation FAQs &amp; Guidelines
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Official answers regarding registration, dress code, accommodation, guests, and ceremony protocols for the {editionLabel} of NIT Patna.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex-1 w-full">
        {faqs.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 sm:p-14 text-center border border-slate-200/90 shadow-sm space-y-5">
            <HelpCircle className="w-12 h-12 text-blue-700 mx-auto" aria-hidden="true" />
            <div className="space-y-2">
              <h2 className="text-2xl font-serif font-bold text-slate-900">
                15th Convocation (2026) FAQs Available
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Dedicated frequently asked questions are published for the current 15th Convocation edition.
              </p>
            </div>
            <Link
              href="/faqs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <span>View 2026 Convocation FAQs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <>
            {/* Search & Category Filter */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-sm mb-8 space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search FAQs (e.g. dress code, accommodation, guest, registration)..."
                  aria-label="Search convocation FAQs"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? "bg-blue-700 text-white shadow-xs"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {cat === "ALL" ? `All (${faqs.length})` : cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accordion List */}
            {filteredFaqs.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 text-sm text-slate-500">
                No matching questions found. Try clearing your search filter.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredFaqs.map((faq) => {
                  const isOpen = openId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                        isOpen ? "border-blue-300 shadow-md" : "border-slate-200/90 hover:border-slate-300"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenId(isOpen ? null : faq.id)}
                        className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer hover:bg-slate-50/70 transition-colors"
                      >
                        <div className="space-y-1">
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                            {faq.category}
                          </span>
                          <h2 className="text-sm sm:text-base font-serif font-bold text-slate-900 leading-snug">
                            {faq.question}
                          </h2>
                        </div>
                        <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180 text-blue-700" : ""}`}
                            aria-hidden="true"
                          />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2.5">
                          {faq.answer.length > 1 ? (
                            <ul className="list-disc pl-5 space-y-1.5 pt-1">
                              {faq.answer.map((line, i) => (
                                <li key={i}>{line}</li>
                              ))}
                            </ul>
                          ) : (
                            <p className="pt-1">{faq.answer[0]}</p>
                          )}

                          {(faq.linkUrl || faq.email || faq.phone) && (
                            <div className="pt-2 flex flex-wrap items-center gap-3">
                              {faq.linkUrl && (
                                faq.linkUrl.startsWith("/") ? (
                                  <Link
                                    href={faq.linkUrl}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition-colors"
                                  >
                                    <span>{faq.linkLabel || "View Details"}</span>
                                  </Link>
                                ) : (
                                  <a
                                    href={faq.linkUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition-colors"
                                  >
                                    <span>{faq.linkLabel || "Open Portal"}</span>
                                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                  </a>
                                )
                              )}
                              {faq.email && (
                                <a
                                  href={`mailto:${faq.email}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                                >
                                  <Mail className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                                  <span>{faq.email}</span>
                                </a>
                              )}
                              {faq.phone && (
                                <a
                                  href={`tel:${faq.phone.replace(/\s+/g, "")}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                                >
                                  <Phone className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                                  <span>{faq.phone}</span>
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
