"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import { ExternalLink, QrCode, Radio, Video, History, Compass, Maximize2, Download, X } from "lucide-react";
import { useConvocation } from "@/context/ConvocationContext";

interface QrCardConfig {
  id: string;
  badge: string;
  title: string;
  description: string;
  qrImage?: string;
  qrAlt: string;
  qrWidth: number;
  qrHeight: number;
  url?: string;
  ctaLabel: string;
  icon: React.ReactNode;
  badgeClass: string;
  hoverBorderClass: string;
  buttonClass: string;
  pixelated?: boolean;
}

/**
 * Displays quick-access scannable QR cards (registration, live stream,
 * rehearsal, and previous convocation reference) alongside an optional poster.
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
    rehearsalQrImage,
    convocation2025QrImage,
    journeyQrImage,
    registrationUrl,
    liveStreamUrl,
    rehearsalVideoUrl,
    convocation2025VideoUrl,
    journeyVideoUrl,
    edition,
    date,
    venue,
  } = info;

  const qrCards: QrCardConfig[] = [
    {
      id: "registration",
      badge: "Registration",
      title: "Register Here",
      description: "Scan QR code to open the MIS registration portal",
      qrImage: registrationQrImage,
      qrAlt: "QR code linking to NIT Patna MIS registration portal",
      qrWidth: 150,
      qrHeight: 147,
      url: registrationUrl,
      ctaLabel: "Open MIS Portal",
      icon: <QrCode className="w-3.5 h-3.5" aria-hidden="true" />,
      badgeClass: "bg-blue-50 border-blue-200 text-blue-800",
      hoverBorderClass: "hover:border-blue-300",
      buttonClass: "bg-blue-700 hover:bg-blue-800 focus-visible:outline-blue-700",
      pixelated: true,
    },
    {
      id: "livestream",
      badge: "Broadcast",
      title: "Live Streaming",
      description: "Scan QR code to watch the live convocation broadcast",
      qrImage: liveStreamQrImage,
      qrAlt: "QR code linking to 15th Convocation YouTube live stream",
      qrWidth: 153,
      qrHeight: 153,
      url: liveStreamUrl,
      ctaLabel: "Watch Live Stream",
      icon: <Radio className="w-3.5 h-3.5" aria-hidden="true" />,
      badgeClass: "bg-rose-50 border-rose-200 text-rose-800",
      hoverBorderClass: "hover:border-rose-300",
      buttonClass: "bg-slate-900 hover:bg-rose-700 focus-visible:outline-slate-900",
      pixelated: true,
    },
    {
      id: "rehearsal",
      badge: "Rehearsal",
      title: "Convocation Rehearsal",
      description: "Scan QR code to watch the rehearsal proceedings video",
      qrImage: rehearsalQrImage,
      qrAlt: "QR code linking to 15th Convocation rehearsal video",
      qrWidth: 1024,
      qrHeight: 1024,
      url: rehearsalVideoUrl,
      ctaLabel: "Watch Rehearsal",
      icon: <Video className="w-3.5 h-3.5" aria-hidden="true" />,
      badgeClass: "bg-amber-50 border-amber-200 text-amber-800",
      hoverBorderClass: "hover:border-amber-300",
      buttonClass: "bg-amber-700 hover:bg-amber-800 focus-visible:outline-amber-700",
    },
    {
      id: "convocation-2025",
      badge: "XIV Edition",
      title: "2025 Convocation",
      description: "Scan QR code to watch the 14th Convocation (2025) video",
      qrImage: convocation2025QrImage,
      qrAlt: "QR code linking to 2025 Convocation video",
      qrWidth: 1024,
      qrHeight: 1024,
      url: convocation2025VideoUrl,
      ctaLabel: "Watch 2025 Video",
      icon: <History className="w-3.5 h-3.5" aria-hidden="true" />,
      badgeClass: "bg-indigo-50 border-indigo-200 text-indigo-800",
      hoverBorderClass: "hover:border-indigo-300",
      buttonClass: "bg-indigo-700 hover:bg-indigo-800 focus-visible:outline-indigo-700",
    },
    {
      id: "convocation-journey",
      badge: "Journey Guide",
      title: "Complete Journey of Convocation",
      description: "Scan QR code to watch the complete convocation journey video",
      qrImage: journeyQrImage,
      qrAlt: "QR code linking to Complete Journey of Convocation video",
      qrWidth: 414,
      qrHeight: 419,
      url: journeyVideoUrl,
      ctaLabel: "Watch Journey Video",
      icon: <Compass className="w-3.5 h-3.5" aria-hidden="true" />,
      badgeClass: "bg-emerald-50 border-emerald-200 text-emerald-800",
      hoverBorderClass: "hover:border-emerald-300",
      buttonClass: "bg-emerald-700 hover:bg-emerald-800 focus-visible:outline-emerald-700",
    },
  ].filter((card) => Boolean(card.qrImage));

  if (!posterImage && qrCards.length === 0) {
    return null;
  }

  const useCenteredFlex = !posterImage && qrCards.length === 5;
  const qrGridClass = posterImage
    ? "grid grid-cols-1 sm:grid-cols-2 gap-6"
    : useCenteredFlex
    ? "flex flex-wrap justify-center gap-6"
    : qrCards.length >= 4
    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
    : qrCards.length === 3
    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    : "grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto gap-6";
  const qrCardWidthClass = useCenteredFlex
    ? "w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
    : "";

  return (
    <section
      id="convocation-banner"
      className="py-14 sm:py-20 bg-white/45 text-slate-900 border-b border-sky-200/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Optional Convocation Poster / Banner */}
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

          {/* QR Access Cards */}
          <div className={posterImage ? "lg:col-span-7 space-y-8" : "lg:col-span-12 space-y-8"}>
            <div className={`space-y-3 ${posterImage ? "text-center lg:text-left" : "text-center"}`}>
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-slate-950 tracking-tight">
                {posterImage ? (
                  <>
                    Official Banner &amp; <span className="text-blue-700">Quick Access QRs</span>
                  </>
                ) : (
                  <>
                    Convocation <span className="text-blue-700">Quick Access QRs</span>
                  </>
                )}
              </h2>
              <p
                className={`text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed ${
                  posterImage ? "mx-auto lg:mx-0" : "mx-auto"
                }`}
              >
                {edition || "15th Annual Convocation Ceremony"} &bull; {date} &bull; {venue}
              </p>
            </div>

            <div className={qrGridClass}>
              {qrCards.map((card) => (
                <div
                  key={card.id}
                  className={`${qrCardWidthClass} bg-white/90 backdrop-blur-sm rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm hover:shadow-lg ${card.hoverBorderClass} transition-all flex flex-col items-center justify-between text-center gap-5`}
                >
                  <div className="space-y-2">
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${card.badgeClass}`}
                    >
                      {card.icon}
                      <span>{card.badge}</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-slate-900">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {card.description}
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-inner flex items-center justify-center">
                    <Image
                      src={encodeURI(card.qrImage!)}
                      alt={card.qrAlt}
                      width={card.qrWidth}
                      height={card.qrHeight}
                      unoptimized
                      loading="lazy"
                      style={card.pixelated ? { imageRendering: "pixelated" } : undefined}
                      className="w-36 h-36 object-contain"
                    />
                  </div>

                  {card.url && (
                    <a
                      href={card.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl text-white font-bold text-xs sm:text-sm transition-colors shadow-sm focus-visible:outline-3 focus-visible:outline-offset-2 ${card.buttonClass}`}
                    >
                      <span>{card.ctaLabel}</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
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
