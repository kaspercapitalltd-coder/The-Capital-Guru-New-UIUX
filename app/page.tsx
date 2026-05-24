import AnnouncementBar from "@/components/AnnouncementBar";
import Hero from "@/components/Hero";
import SignalPerformance from "@/components/SignalPerformance";
import TelegramMockup from "@/components/TelegramMockup";
import WhyUs from "@/components/WhyUs";
import StatsBar from "@/components/StatsBar";
import HowItWorks from "@/components/HowItWorks";
import PricingPlans from "@/components/PricingPlans";
import DhanReferral from "@/components/DhanReferral";
import FinalCTA from "@/components/FinalCTA";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const Testimonials = dynamic(() => import('@/components/Testimonials'));
const FAQ = dynamic(() => import('@/components/FAQ'));

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Suspense fallback={<div className="hero-skeleton" />}>
        <Hero />
      </Suspense>
      <SignalPerformance />
      <TelegramMockup />
      <WhyUs />
      <StatsBar />
      <HowItWorks />
      <PricingPlans />
      <Testimonials />
      <DhanReferral />
      <FAQ />
      <FinalCTA />
    </>
  );
}
