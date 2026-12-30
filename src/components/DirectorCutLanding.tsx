"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { domAnimation, LazyMotion } from "framer-motion";
import { AboutSection } from "./AboutSection";
import { CinemaChrome } from "./CinemaChrome";
import { ContactFooter } from "./ContactFooter";
import { FaqSection } from "./FaqSection";
import { HeroSection } from "./HeroSection";
import { ScheduleSection } from "./ScheduleSection";

const RegistrationModal = dynamic(() => import("./RegistrationModal"), {
  ssr: false,
});

export function DirectorCutLanding() {
  const [registrationOpen, setRegistrationOpen] = useState(false);

  return (
    <LazyMotion features={domAnimation} strict>
      <CinemaChrome onOpenRegistration={() => setRegistrationOpen(true)} />

      <main className="relative bg-[#060608] text-[#FAFAFA]">
        {/* 1. ชื่องาน */}
        <HeroSection onOpenRegistration={() => setRegistrationOpen(true)} />

        {/* 2. หลักการและวัตถุประสงค์ */}
        <AboutSection />

        {/* 3. กำหนดการกิจกรรม */}
        <ScheduleSection />

        {/* 4. FAQ (5 คำถาม) */}
        <FaqSection />

        {/* 5. ติดต่อเรา */}
        <ContactFooter onOpenRegistration={() => setRegistrationOpen(true)} />
      </main>

      {registrationOpen && (
        <RegistrationModal
          isOpen={registrationOpen}
          onClose={() => setRegistrationOpen(false)}
        />
      )}
    </LazyMotion>
  );
}
