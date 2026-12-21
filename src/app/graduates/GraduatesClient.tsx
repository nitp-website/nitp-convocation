"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Search, 
  GraduationCap, 
  Medal, 
  BookOpen, 
  FlaskConical, 
  Building2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Copy, 
  Check, 
  ArrowRight 
} from "lucide-react";

interface Graduate {
  name: string;
  roll: string;
  prog: string;
  dept: string;
  honor?: string | null;
  minor?: string | null;
  image?: string | null;
}

const DEFAULT_GRADUATE_IMAGE = "/images/default_graduate.png";

const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  if (!e.currentTarget.src.endsWith(DEFAULT_GRADUATE_IMAGE)) {
    e.currentTarget.src = DEFAULT_GRADUATE_IMAGE;
  }
};

export default function GraduatesDirectoryClient({ data }: { data: any }) {
  const { INSTITUTE_INFO } = data.info;

  const graduates: Graduate[] = useMemo(() => data.graduates || [], [data.graduates]);
  const [loading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | "PHD" | "PG" | "UG" | "MEDALIST">("ALL");
  const [selectedDept, setSelectedDept] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState<Graduate | null>(null);
  const [copiedRoll, setCopiedRoll] = useState(false);
  const pageSize = 30;

  useEffect(() => {
    if (!selectedStudent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedStudent(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedStudent]);

  const isMedalist = (g: Graduate) => Boolean(g.honor && g.honor !== "Doctor of Philosophy");

  

  const departments = useMemo(() => {
    const set = new Set<string>();
    graduates.forEach((g) => {
      if (g.dept) set.add(g.dept);
    });
    return Array.from(set).sort();
  }, [graduates]);

  const filteredGraduates = useMemo(() => {
    return graduates.filter((student: any) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        student.name.toLowerCase().includes(q) ||
        student.roll.toLowerCase().includes(q) ||
        student.dept.toLowerCase().includes(q) ||
        Boolean(student.minor?.toLowerCase().includes(q));

      let matchesCategory = true;
      if (selectedCategory === "PHD") {
        matchesCategory = Boolean(student.prog?.startsWith("Ph.D"));
      } else if (selectedCategory === "PG") {
        matchesCategory = student.prog === "M.Tech" || student.prog === "M.Arch" || student.prog === "MURP";
      } else if (selectedCategory === "UG") {
        matchesCategory = student.prog === "B.Tech" || student.prog === "B.Arch";
      } else if (selectedCategory === "MEDALIST") {
        matchesCategory = isMedalist(student);
      }

      const matchesDept = selectedDept === "ALL" || student.dept === selectedDept;

      return matchesSearch && matchesCategory && matchesDept;
    });
  }, [graduates, searchQuery, selectedCategory, selectedDept]);

  const totalPages = Math.ceil(filteredGraduates.length / pageSize);
  const paginatedGraduates = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredGraduates.slice(start, start + pageSize);
  }, [filteredGraduates, currentPage]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedRoll(true);
    setTimeout(() => setCopiedRoll(false), 2000);
  };



  return (
    <div className="min-h-screen flex flex-col font-sans bg-transparent text-slate-900">
      {/* Unified Navbar */}
      <Navbar />

      {/* Hero Banner Header */}
      <section className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white pt-32 sm:pt-36 pb-14 px-4 sm:px-6 lg:px-8 shadow-inner relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-3 relative z-10">
          <h1 className="text-4xl sm:text-6xl font-serif font-extrabold tracking-tight text-white">
            Directory of Degree Recipients
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {INSTITUTE_INFO.isUpcoming
              ? `Official searchable directory of degree recipients across PhD, Post-Graduate, and Under-Graduate programmes of NIT Patna (${data.year || "2026"}).`
              : /^\d+[\d,]*\+?$/.test(String(INSTITUTE_INFO.phdScholars ?? "").trim())
              ? `Search and verify all ${INSTITUTE_INFO.totalGraduates || graduates.length} degree recipients across PhD, Post-Graduate, and Under-Graduate programmes of NIT Patna.`
              : `Search and verify ${graduates.length} UG & PG degree recipients of NIT Patna (PhD scholars list will be updated soon).`}
          </p>
        </div>
      </section>

      {/* Search & Filters Area */}
      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        {graduates.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 sm:p-16 border border-blue-200/90 shadow-xl shadow-slate-200/50 text-center max-w-3xl mx-auto space-y-6 my-8">
            <div className="w-20 h-20 rounded-3xl bg-blue-50 border-2 border-blue-200 flex items-center justify-center mx-auto shadow-inner">
              <GraduationCap className="w-10 h-10 text-blue-700 animate-pulse" />
            </div>
            <div className="space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-extrabold uppercase tracking-widest">
                Degree Clearance &amp; Verification In Progress
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-slate-900">
                Graduate Directory Coming Soon
              </h2>
              <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
                The official directory of eligible degree recipients for B.Tech, B.Arch, M.Tech, MURP, and PhD programmes for the {INSTITUTE_INFO.editionRoman || "15th Convocation"} ({data.year || "2026"}) is currently being compiled by the Academic Section. Verification instructions will be posted under Official Notices.
              </p>
            </div>
            
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-4 text-xs font-bold">
              <Link
                href="/2025/graduates"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-blue-900 text-white transition-colors"
              >
                <span>Browse 2025 Graduate Directory (985 Recipients)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/2024/graduates"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 transition-colors"
              >
                <span>Browse 2024 Graduate Directory (1,042 Recipients)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <>
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {[
            { id: "ALL", label: "All Candidates", count: graduates.length, icon: <GraduationCap className="w-4 h-4" /> },
            {
              id: "PHD",
              label: "PhD Scholars",
              count: graduates.filter(g => g.prog?.startsWith("Ph.D")).length,
              badgeText: !/^\d+[\d,]*\+?$/.test(String(INSTITUTE_INFO.phdScholars ?? "").trim()) && graduates.filter(g => g.prog?.startsWith("Ph.D")).length === 0 ? "Updated Soon" : undefined,
              icon: <FlaskConical className="w-4 h-4" />
            },
            { id: "PG", label: "Postgraduates (M.Tech/M.Arch/MURP)", count: graduates.filter(g => ["M.Tech", "M.Arch", "MURP"].includes(g.prog)).length, icon: <BookOpen className="w-4 h-4" /> },
            { id: "UG", label: "Undergraduates (B.Tech/B.Arch)", count: graduates.filter(g => ["B.Tech", "B.Arch"].includes(g.prog)).length, icon: <Building2 className="w-4 h-4" /> },
            { id: "MEDALIST", label: "Gold Medalists", count: graduates.filter(isMedalist).length, icon: <Medal className="w-4 h-4" /> },
          ].map((tab: any) => (
            <button
              key={tab.id}
              onClick={() => {
                setSelectedCategory(tab.id as any);
                setCurrentPage(1);
              }}
              className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer shadow-xs ${
                selectedCategory === tab.id
                  ? "bg-blue-700 text-white shadow-md shadow-blue-700/20 scale-102"
                  : "bg-white text-slate-700 border border-slate-200/80 hover:bg-slate-50 hover:border-slate-300"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                selectedCategory === tab.id ? "bg-white/20 text-white" : tab.badgeText ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
              }`}>
                {tab.badgeText || tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-3xl shadow-sm border border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Search Input */}
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name, roll number, or department..." 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-700 focus:border-blue-700 outline-none bg-slate-50/50"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="absolute right-3.5 top-3 text-xs font-bold text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Department Filter */}
          <div>
            <select 
              value={selectedDept}
              onChange={(e) => {
                setSelectedDept(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none bg-white focus:ring-2 focus:ring-blue-700 cursor-pointer"
            >
              <option value="ALL">All Departments ({departments.length})</option>
              {departments.map((dept: any) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Counter & Active Filter Tags */}
        <div className="flex flex-wrap justify-between items-center text-xs font-semibold text-slate-500 px-1 gap-2">
          <span>
            Showing <strong className="text-slate-900">{filteredGraduates.length}</strong> of {graduates.length} degree recipients
          </span>
          {(searchQuery || selectedCategory !== "ALL" || selectedDept !== "ALL") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("ALL");
                setSelectedDept("ALL");
                setCurrentPage(1);
              }}
              className="text-blue-700 hover:underline font-bold cursor-pointer"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* Loading Skeleton or Empty State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10">
            {[...Array(6)].map((_: any, i: any) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 animate-pulse space-y-4">
                <div className="w-16 h-16 bg-slate-200 rounded-2xl mx-auto" />
                <div className="h-4 bg-slate-200 rounded w-3/4 mx-auto" />
                <div className="h-3 bg-slate-200 rounded w-1/2 mx-auto" />
              </div>
            ))}
          </div>
        ) : filteredGraduates.length === 0 ? (
          <div className="bg-white rounded-3xl p-14 text-center border border-slate-200 space-y-3">
            <GraduationCap className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">
              {selectedCategory === "PHD" && !/^\d+[\d,]*\+?$/.test(String(INSTITUTE_INFO.phdScholars ?? "").trim())
                ? "PhD Scholars — Updated Soon"
                : "No degree recipients found"}
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {selectedCategory === "PHD" && !/^\d+[\d,]*\+?$/.test(String(INSTITUTE_INFO.phdScholars ?? "").trim())
                ? "The official list of PhD scholars for this convocation is not finalized yet and will be updated soon."
                : "Try adjusting your search query, department filter, or degree category."}
            </p>
          </div>
        ) : (
          /* Graduates Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedGraduates.map((student: any, idx: any) => (
              <div
                key={student.roll + idx}
                onClick={() => setSelectedStudent(student)}
                className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 hover:shadow-xl hover:border-blue-300 transition-all duration-200 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Gold Medalist Accent Badge */}
                {isMedalist(student) && (
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500 to-amber-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-bl-2xl shadow-xs flex items-center space-x-1 z-10">
                    <Medal className="w-3 h-3" />
                    <span>Medalist</span>
                  </div>
                )}

                <div>
                  {/* Top row with avatar/photo and basic info */}
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-16 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border-2 border-amber-300/80 shadow-sm group-hover:scale-105 transition-transform">
                      <img 
                        src={student.image || DEFAULT_GRADUATE_IMAGE}
                        alt={student.image ? student.name : ""}
                        loading="lazy"
                        onError={handleImageError}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="flex-1 min-w-0 pr-2">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                          student.prog?.startsWith("Ph.D")
                            ? "bg-rose-50 text-rose-800 border border-rose-200"
                            : ((student.prog || "").startsWith("M.") || student.prog === "MURP")
                            ? "bg-indigo-50 text-indigo-800 border border-indigo-200"
                            : "bg-blue-50 text-blue-800 border border-blue-200"
                        }`}>
                          {student.prog?.startsWith("Ph.D") ? "PhD" : student.prog}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-500">
                          {student.roll}
                        </span>
                      </div>
                      
                      <h3 className="text-base font-bold text-slate-900 font-serif leading-snug group-hover:text-blue-700 transition-colors truncate">
                        {student.prog?.startsWith("Ph.D") && !student.name.startsWith("Dr.") ? `Dr. ${student.name}` : student.name}
                      </h3>

                      {/* Branch Name below Student Name */}
                      <p className="text-xs font-semibold text-slate-600 flex items-center mt-1">
                        <Building2 className="w-3.5 h-3.5 mr-1.5 text-slate-400 shrink-0" />
                        <span className="truncate">{student.dept}</span>
                      </p>
                    </div>
                  </div>

                  {/* Citation / Award Note */}
                  {student.honor && (
                    <div className="mt-3 p-2.5 rounded-xl bg-amber-50 border border-amber-200/70 text-[11px] font-semibold text-amber-900 leading-snug">
                      {student.honor}
                    </div>
                  )}

                  {/* Minor Specialization Note */}
                  {student.minor && (
                    <div className="mt-2.5 p-2 rounded-xl bg-indigo-50/80 border border-indigo-200/70 text-[11px] font-semibold text-indigo-900 leading-snug">
                      Minor: {student.minor}
                    </div>
                  )}
                </div>


              </div>
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-3 pt-6">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 disabled:opacity-40 hover:bg-slate-50 cursor-pointer inline-flex items-center space-x-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <span className="text-xs font-semibold text-slate-600">
              Page <strong className="text-slate-900">{currentPage}</strong> of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 disabled:opacity-40 hover:bg-slate-50 cursor-pointer inline-flex items-center space-x-1"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
        </>
        )}

      </main>

      {/* Candidate Details Modal */}
      {selectedStudent && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="graduate-modal-title"
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in duration-150 relative"
            onClick={(e) => e.stopPropagation()}
          >
            
            <button
              type="button"
              onClick={() => setSelectedStudent(null)}
              aria-label="Close student details"
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 text-xl font-bold cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Header / Avatar */}
            <div className="flex items-center space-x-5 pb-4 border-b border-slate-100">
              <div className="w-20 h-24 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border-2 border-amber-400 shadow-md">
                <img
                  src={selectedStudent.image || DEFAULT_GRADUATE_IMAGE}
                  alt={selectedStudent.image ? selectedStudent.name : ""}
                  onError={handleImageError}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold bg-blue-50 text-blue-800 px-2.5 py-1 rounded-md border border-blue-200">
                  {selectedStudent.prog?.startsWith("Ph.D") ? "PhD" : selectedStudent.prog}
                </span>
                <h3 id="graduate-modal-title" className="text-xl font-bold font-serif text-slate-900">
                  {selectedStudent.prog?.startsWith("Ph.D") && !selectedStudent.name.startsWith("Dr.") ? `Dr. ${selectedStudent.name}` : selectedStudent.name}
                </h3>
                <p className="text-xs font-semibold text-slate-500">
                  NIT Patna &bull; {data.info?.INSTITUTE_INFO?.editionRoman} {data.year || "2025"}
                </p>
              </div>
            </div>

            {/* Details Table */}
            <div className="space-y-3 text-xs text-slate-700">
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Roll Number:</span>
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-bold text-slate-900">{selectedStudent.roll}</span>
                  <button
                    onClick={() => copyToClipboard(selectedStudent.roll)}
                    className="text-slate-400 hover:text-blue-700 cursor-pointer"
                    title="Copy Roll Number"
                  >
                    {copiedRoll ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Department:</span>
                <span className="font-semibold text-slate-900 text-right max-w-[250px]">{selectedStudent.dept}</span>
              </div>



              {selectedStudent.honor && (
                <div className="py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium block mb-1">Academic Distinction / Medal:</span>
                  <span className="font-bold text-amber-900 bg-amber-50 p-2 rounded-xl block border border-amber-200">
                    {selectedStudent.honor}
                  </span>
                </div>
              )}

              {selectedStudent.minor && (
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Minor Specialization:</span>
                  <span className="font-semibold text-indigo-900 text-right max-w-[250px]">{selectedStudent.minor}</span>
                </div>
              )}


            </div>

            {/* Modal Actions */}
            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => setSelectedStudent(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                Close
              </button>

            </div>

          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
