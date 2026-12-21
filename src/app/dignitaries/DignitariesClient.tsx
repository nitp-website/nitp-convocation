"use client";

import React, { useState, useEffect, useMemo, useCallback, useSyncExternalStore } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, Building, Users, ChevronDown, ChevronUp, ExternalLink, X } from "lucide-react";

interface Dignitary {
  name: string;
  designation: string;
  role: string;
  org: string;
  image: string;
  badge: string;
  highlight?: boolean;
  bio?: string[];
  profileUrl?: string;
}

interface CommitteeMember {
  slNo?: number;
  name: string;
  designation: string;
  role?: string;
  image?: string;
  profileUrl?: string;
}

interface Committee {
  id: string;
  name: string;
  members?: CommitteeMember[];
}

const ROLE_BADGE_STYLES: Record<string, string> = {
  chairman: "bg-amber-100 text-amber-900 border-amber-300",
  convenor: "bg-blue-100 text-blue-900 border-blue-200",
  convener: "bg-blue-100 text-blue-900 border-blue-200",
  "co-convenor": "bg-indigo-100 text-indigo-900 border-indigo-200",
  "co-convener": "bg-indigo-100 text-indigo-900 border-indigo-200",
  coordinator: "bg-purple-100 text-purple-900 border-purple-200",
};

const HONORIFIC_RE = /^(prof|dr|ar|shri|smt|sri|mr|mrs|ms|miss|er)\.?$/i;

function getMemberInitials(name: string): string {
  const words = (name || "")
    .replace(/[^a-zA-Z\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter((w) => w && !HONORIFIC_RE.test(w));
  if (words.length === 0) return "NP";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

/**
 * Renders a committee member or dean card with NIT Patna portrait/initials fallback
 * and optional external redirect to their official NITP profile page.
 */
function FacultyMemberCard({ member }: { member: CommitteeMember }) {
  const [imgFailed, setImgFailed] = useState(false);
  const roleNormalized = (member.role || "").trim().toLowerCase();
  const roleBadgeClass =
    ROLE_BADGE_STYLES[roleNormalized] || "bg-slate-100 text-slate-700 border-slate-200";
  const showImage = Boolean(member.image && !imgFailed);

  const cardContent = (
    <>
      <div className="flex items-start gap-3.5">
        <div className="w-14 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 border border-slate-200/90 shadow-xs shrink-0 flex items-center justify-center">
          {showImage ? (
            <img
              src={member.image}
              alt={member.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <span className="text-sm font-bold text-indigo-800 tracking-wide">
              {getMemberInitials(member.name)}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          {member.role && (
            <div>
              <span
                className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-md border ${roleBadgeClass}`}
              >
                {member.role}
              </span>
            </div>
          )}

          <h4 className="font-serif font-bold text-sm sm:text-base text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
            {member.name}
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            {member.designation}
          </p>
        </div>
      </div>

      {member.profileUrl && (
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-blue-700 group-hover:text-blue-800">
          <span>View NITP Profile</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </div>
      )}
    </>
  );

  const baseClass =
    "bg-slate-50/70 rounded-2xl p-4 border border-slate-200/90 flex flex-col justify-between text-left transition-all duration-200";

  if (member.profileUrl) {
    return (
      <a
        href={member.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${member.name} NIT Patna profile`}
        className={`${baseClass} group hover:bg-white hover:border-blue-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700`}
      >
        {cardContent}
      </a>
    );
  }

  return <div className={baseClass}>{cardContent}</div>;
}

const toDignitarySlug = (name: string) =>
  (name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const subscribeToPopstate = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};
const getClientProfileSlug = () => new URLSearchParams(window.location.search).get("profile");
const getServerProfileSlug = () => null;

export default function DignitariesPageClient({ data }: { data: { year?: string; dignitaries: Dignitary[]; info: { INSTITUTE_INFO: { edition?: string; date?: string; bihtaCampus?: string } }; committees: { committees: Committee[]; deans: CommitteeMember[] } } }) {
  const ALL_DIGNITARIES: Dignitary[] = useMemo(() => data.dignitaries || [], [data.dignitaries]);
  const administrativeDeans: CommitteeMember[] = data.committees?.deans || [];
  const commiteesList: Committee[] = data.committees?.committees || [];

  const [expandedCommittee, setExpandedCommittee] = useState<string | null>(commiteesList[0]?.id || "management");
  const [manualDignitary, setManualDignitary] = useState<Dignitary | null>(null);
  const [dismissedUrlSlug, setDismissedUrlSlug] = useState<string | null>(null);

  const urlProfileSlug = useSyncExternalStore(subscribeToPopstate, getClientProfileSlug, getServerProfileSlug);

  const urlMatchedDignitary = useMemo(() => {
    if (!urlProfileSlug || urlProfileSlug === dismissedUrlSlug) return null;
    return (
      ALL_DIGNITARIES.find(
        (p) => toDignitarySlug(p.name) === urlProfileSlug && ((p.bio && p.bio.length > 0) || Boolean(p.profileUrl))
      ) || null
    );
  }, [ALL_DIGNITARIES, urlProfileSlug, dismissedUrlSlug]);

  const selectedDignitary = manualDignitary || urlMatchedDignitary;

  const closeDignitaryModal = useCallback(() => {
    setManualDignitary(null);
    if (urlProfileSlug) setDismissedUrlSlug(urlProfileSlug);
  }, [urlProfileSlug]);

  useEffect(() => {
    if (!selectedDignitary) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDignitaryModal();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedDignitary, closeDignitaryModal]);

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans text-slate-900">
      {/* Unified Navbar */}
      <Navbar />

      {/* Hero Header */}
      <section className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white pt-32 sm:pt-36 pb-16 px-6 text-center shadow-inner relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <h1 className="text-4xl md:text-5xl font-serif font-extrabold tracking-tight text-white">
            Distinguished Dignitaries
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Presiding over the {data.info?.INSTITUTE_INFO?.edition || "Annual Convocation Ceremony"} of National Institute of Technology Patna ({data.info?.INSTITUTE_INFO?.date || "2024"}).
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16 flex-1 w-full">
        {/* National & State Dignitaries Grid with Official Photos from Souvenir */}
        <section>


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ALL_DIGNITARIES.map((person: Dignitary, idx: number) => {
              const hasProfile = Boolean((person.bio && person.bio.length > 0) || person.profileUrl);
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl shadow-sm border border-slate-200/90 p-7 flex flex-col justify-between items-center text-center relative hover:shadow-xl hover:border-amber-400/60 transition-all duration-200 group overflow-hidden"
                >
                  <div className="w-full flex flex-col items-center">
                    {/* Official Photo from Souvenir */}
                    <div className="relative w-32 h-36 rounded-2xl overflow-hidden bg-slate-100 mb-5 border-2 border-amber-300/80 shadow-md group-hover:scale-105 transition-transform">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <h3 className="text-xl font-bold font-serif text-slate-900 mb-1 leading-snug">{person.name}</h3>
                    <p className="text-xs font-bold text-amber-800 mb-1">{person.designation}</p>
                    <p className="text-xs text-slate-600 font-medium">{person.role}</p>
                    <p className="text-[11px] text-slate-400 mt-2">{person.org}</p>
                  </div>

                  {hasProfile && (
                    <button
                      type="button"
                      onClick={() => setManualDignitary(person)}
                      className="mt-6 w-full min-h-[40px] py-2 px-4 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 text-slate-600 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors border border-slate-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      View Dignitary Profile
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bihta Campus Dedication Highlight Banner */}
        {data.info?.INSTITUTE_INFO?.bihtaCampus && (
          <section className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 rounded-3xl p-8 border border-amber-200/80 shadow-sm flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-800 shrink-0 shadow-xs">
              <Building className="w-8 h-8" />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-md">
                  NATIONAL MILESTONE &bull; 4TH OCTOBER 2025
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
                125-Acre Bihta Campus Dedicated to the Nation
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                The Bihta Campus of NIT Patna was dedicated to the Nation by Hon’ble Prime Minister <strong>Shri Narendra Modi</strong> on 4th October 2025 in the august presence of Minister of Education Shri Dharmendra Pradhan, Chief Minister of Bihar Shri Nitish Kumar, Union Minister Shri Jual Oram, Union MoS (IC) Shri Jayant Choudhary, Union MoS (Education) Shri Sukanta Majumdar, and Speaker Bihar Vidhan Sabha Shri Nand Kishor Yadav.
              </p>
            </div>
          </section>
        )}

        {/* Administrative Deans */}
        {administrativeDeans && administrativeDeans.length > 0 && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 shadow-xs">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900">
                  Institute Administration &amp; Deans
                </h3>
                <p className="text-xs text-slate-500">Executive administration of NIT Patna</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {administrativeDeans.map((dean, idx) => (
                <FacultyMemberCard key={dean.profileUrl || idx} member={dean} />
              ))}
            </div>
          </section>
        )}

        {/* Convocation Coordination Committees */}
        {commiteesList && commiteesList.length > 0 && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-700 shadow-xs">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900">
                  Convocation Coordination Committees
                </h3>
                <p className="text-xs text-slate-500">
                  Official committees and sub-committees constituted for the {data.info?.INSTITUTE_INFO?.edition || `${data.year || '2026'} Convocation Ceremony`}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {commiteesList.map((comm) => {
                const isExpanded = expandedCommittee === comm.id;
                const leadMember = comm.members?.find((m) => m.role === 'Chairman') || 
                                   comm.members?.find((m) => m.role === 'Convenor' || m.role === 'Convener') || 
                                   comm.members?.[0];

                return (
                  <div 
                    key={comm.id} 
                    className="border border-slate-200/90 rounded-2xl overflow-hidden transition-all shadow-xs"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedCommittee(isExpanded ? null : comm.id)}
                      className="w-full flex items-center justify-between p-4 sm:p-5 bg-slate-50/80 hover:bg-slate-100/90 text-left transition-colors cursor-pointer"
                    >
                      <div className="pr-4">
                        <h4 className="font-serif font-bold text-base sm:text-lg text-slate-900">
                          {comm.name}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 font-sans">
                          {comm.members?.length} Members &bull; {leadMember?.role || 'Lead'}: <span className="font-semibold text-slate-700">{leadMember?.name}</span>
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-4 sm:p-6 bg-white border-t border-slate-200/80">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {comm.members?.map((m, mIdx) => (
                            <FacultyMemberCard
                              key={m.profileUrl ? `${comm.id}-${m.profileUrl}-${mIdx}` : `${comm.id}-${mIdx}`}
                              member={m}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Dignitary Profile Modal */}
      {selectedDignitary && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={closeDignitaryModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dignitary-modal-title"
            className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 relative">
              <button
                type="button"
                onClick={closeDignitaryModal}
                aria-label="Close dignitary profile"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pr-8">
                <div className="w-24 h-28 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border-2 border-amber-400 shadow-md">
                  <img
                    src={selectedDignitary.image}
                    alt={selectedDignitary.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="text-center sm:text-left space-y-1">
                  {selectedDignitary.badge && (
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-200 border border-amber-400/30">
                      {selectedDignitary.badge}
                    </span>
                  )}
                  <h3 id="dignitary-modal-title" className="text-2xl font-serif font-bold text-white leading-snug">
                    {selectedDignitary.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-amber-300">
                    {selectedDignitary.designation}
                  </p>
                  <p className="text-xs text-blue-200">
                    {selectedDignitary.role} &bull; {selectedDignitary.org}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-sm text-slate-700 leading-relaxed">
              {selectedDignitary.bio && selectedDignitary.bio.length > 0 ? (
                selectedDignitary.bio.map((para, i) => (
                  <p key={i}>{para}</p>
                ))
              ) : (
                <p className="text-slate-600">
                  Official profile available via the external link below.
                </p>
              )}

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
                {selectedDignitary.profileUrl && (
                  <a
                    href={selectedDignitary.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition-colors"
                  >
                    <span>Official Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={closeDignitaryModal}
                  className="min-h-[40px] px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
