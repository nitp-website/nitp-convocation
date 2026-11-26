"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import { ExternalLink, QrCode, Radio, Maximize2, Download, X } from "lucide-react";
import { useConvocation } from "@/context/ConvocationContext";

/**
 * Displays the official convocation poster/banner alongside scannable QR cards
 * for registration and live streaming when configured for the edition.
 */
export default function ConvocationBannerSection() {
  const { data } = useConvocation();
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    if (!posterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPosterOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [posterOpen]);

  if (!data) return null;
  const info = data.info?.INSTITUTE_INFO || {};
  const {
    posterImage,
    registrationQrImage,
    liveStreamQrImage,
    registrationUrl,
    liveStreamUrl,
    edition,
    date,
    venue,
  } = info;

  if (!posterImage && !registrationQrImage && !liveStreamQrImage) {
    return null;
  }

  return (
    <section
      id="convocation-banner"
      className="py-14 sm:py-20 bg-white text-slate-900 border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Official Convocation Poster / Banner */}
          {posterImage && (
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-md bg-[#FBF9F5] rounded-3xl p-3 sm:p-4 border border-amber-200/80 shadow-xl shadow-slate-200/60">
                <button
                  type="button"
                  onClick={() => setPosterOpen(true)}
                  aria-label="Enlarge 15th Institute Convocation poster"
                  className="block w-full rounded-2xl overflow-hidden cursor-pointer group relative focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <Image
                    src={encodeURI(posterImage)}
                    alt="15th Institute Convocation official poster showing ceremony date, venue, and QR codes"
                    width={1049}
                    height={1499}
                    sizes="(max-width: 1024px) 92vw, 420px"
                    loading="lazy"
                    className="w-full h-auto aspect-[1049/1499] object-contain rounded-2xl"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/85 text-white text-xs font-semibold shadow-md opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Poster</span>
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Right Column: QR Access Cards for Registration & Live Stream */}
          <div className={posterImage ? "lg:col-span-7 space-y-8" : "lg:col-span-12 space-y-8"}>
            <div className="space-y-3 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-slate-950 tracking-tight">
                Official Banner &amp; <span className="text-blue-700">Quick Access QRs</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {edition || "15th Annual Convocation Ceremony"} &bull; {date} &bull; {venue}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* 1. Registration QR Card */}
              {registrationQrImage && (
                <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all flex flex-col items-center justify-between text-center gap-5">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-bold uppercase tracking-wider">
                      <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Registration</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-slate-900">
                      Register Here
                    </h3>
                    <p className="text-xs text-slate-600">
                      Scan QR code to open the MIS registration portal
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-inner flex items-center justify-center">
                    <Image
                      src={encodeURI(registrationQrImage)}
                      alt="QR code linking to NIT Patna MIS registration portal"
                      width={150}
                      height={147}
                      unoptimized
                      loading="lazy"
                      style={{ imageRendering: "pixelated" }}
                      className="w-36 h-36 object-contain"
                    />
                  </div>

                  {registrationUrl && (
                    <a
                      href={registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm transition-colors shadow-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      <span>Open MIS Portal</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              {/* 2. Live Stream QR Card */}
              {liveStreamQrImage && (
                <div className="bg-[#F8FAFC] rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-rose-300 transition-all flex flex-col items-center justify-between text-center gap-5">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[11px] font-bold uppercase tracking-wider">
                      <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Broadcast</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-slate-900">
                      Live Streaming
                    </h3>
                    <p className="text-xs text-slate-600">
                      Scan QR code to watch the live convocation broadcast
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-inner flex items-center justify-center">
                    <Image
                      src={encodeURI(liveStreamQrImage)}
                      alt="QR code linking to 15th Convocation YouTube live stream"
                      width={153}
                      height={153}
                      unoptimized
                      loading="lazy"
                      style={{ imageRendering: "pixelated" }}
                      className="w-36 h-36 object-contain"
                    />
                  </div>

                  {liveStreamUrl && (
                    <a
                      href={liveStreamUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm transition-colors shadow-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                    >
                      <span>Watch Live Stream</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Size Poster Lightbox Dialog */}
      {posterOpen && posterImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setPosterOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="poster-dialog-title"
            className="bg-white rounded-3xl max-w-2xl w-full p-4 sm:p-6 shadow-2xl border border-slate-200 flex flex-col gap-4 max-h-[92dvh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
              <h3 id="poster-dialog-title" className="text-base sm:text-lg font-serif font-bold text-slate-900">
                15th Institute Convocation Poster
              </h3>
              <div className="flex items-center gap-2">
                <a
                  href={encodeURI(posterImage)}
                  download="NIT_Patna_15th_Convocation_Poster.png"
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPosterOpen(false)}
                  aria-label="Close poster view"
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto flex justify-center bg-[#FBF9F5] rounded-2xl p-2">
              <Image
                src={encodeURI(posterImage)}
                alt="15th Institute Convocation official poster"
                width={1049}
                height={1499}
                sizes="(max-width: 768px) 92vw, 600px"
                className="w-auto max-h-[75dvh] h-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
