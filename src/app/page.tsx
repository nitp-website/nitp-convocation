import { ConvocationProvider } from "@/context/ConvocationContext";
import { getConvocationData } from "@/lib/dataFetcher";
import { notFound } from "next/navigation";
import React from "react";
import Navbar from "@/components/Navbar";
import HeroBannerSection from "@/components/HeroBannerSection";
import HeroSection from "@/components/HeroSection";
import ConvocationBannerSection from "@/components/ConvocationBannerSection";
import DignitariesSection from "@/components/DignitariesSection";
import AwardeesSection from "@/components/AwardeesSection";
import DegreeRecipientsSection from "@/components/DegreeRecipientsSection";
import ConvocationGallery from "@/components/ConvocationGallery";
import CeremonySchedule from "@/components/CeremonySchedule";
import Footer from "@/components/Footer";

export default async function Home() {
  const data = await getConvocationData("2026");
  if (!data) notFound();
  
  return (
    <ConvocationProvider data={data} year="2026">
    <div className="min-h-screen flex flex-col font-sans bg-transparent text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* 1. Official Sticky Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 1. Primary Convocation Banner */}
        <HeroBannerSection />

        {/* 2, 3, 4. Hero Section + Stats + Announcement Strip + Notice Board */}
        <HeroSection />

        {/* Official Convocation Poster & QR Access */}
        <ConvocationBannerSection />

        {/* Dignitaries */}
        <DignitariesSection />

        {/* 6. Medals & Honours / Clean Grid Section */}
        <AwardeesSection />

        {/* Degree Recipients Stats */}
        <DegreeRecipientsSection />

        {/* Ceremony Schedule */}
        <CeremonySchedule />

        {/* 9. Convocation Moments Gallery Section */}
        <ConvocationGallery />
      </main>

      {/* 12. Institutional Footer */}
      <Footer />
    </div>
    </ConvocationProvider>
  );
}
