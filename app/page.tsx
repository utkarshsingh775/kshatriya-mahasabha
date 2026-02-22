"use client";

import { I18nProvider } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MissionVision from "@/components/MissionVision";
import AboutSection from "@/components/AboutSection";
import NationalLeadership from "@/components/NationalLeadership";
import StateLeaders from "@/components/StateLeaders";
import KshatriyaDirectory from "@/components/KshatriyaDirectory";
import Gallery from "@/components/Gallery";
import Events from "@/components/Events";
import RegisterSection from "@/components/RegisterSection";
import LoginSection from "@/components/LoginSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <I18nProvider>
      <Navbar />
      <HeroSection />
      <MissionVision />
      <AboutSection />
      <NationalLeadership />
      <StateLeaders />
      <KshatriyaDirectory />
      <Gallery />
      <Events />
      <RegisterSection />
      <LoginSection />
      <Footer />
    </I18nProvider>
  );
}
