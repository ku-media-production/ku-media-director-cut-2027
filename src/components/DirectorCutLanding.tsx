"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { domAnimation, LazyMotion } from "framer-motion";
import { AboutSection } from "./AboutSection";
import { CinemaChrome } from "./CinemaChrome";
import { ContactFooter } from "./ContactFooter";
import { FaqSection } from "./FaqSection";
import { FilmStripDivider } from "./HandwritingMarks";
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
        {/* Section 1: ชื่องาน (Hero) */}
        <HeroSection onOpenRegistration={() => setRegistrationOpen(true)} />

        <FilmStripDivider label="SCENE 02 • THE UNTOLD STORIES • เรื่องของหนังที่(ยัง)ไม่ได้เล่า • KU MEDIA PRODUCTION" />

        {/* Section 2: หลักการและวัตถุประสงค์ */}
        <AboutSection />

        <FilmStripDivider
          reverse
          label="24 – 25 FEB 2027 • หอประชุมใหญ่ มหาวิทยาลัยเกษตรศาสตร์ • 16.00 – 21.00 น."
        />

        {/* Section 3: กำหนดการกิจกรรม */}
        <ScheduleSection />

        <FilmStripDivider label="ADMIT ONE • FREE ENTRY • THAIPBS • THE STANDARD • THE GHOST STUDIO • โครตคูล • ครูบ้านนอก" />

        {/* Section 4: FAQ (5 คำถาม) */}
        <FaqSection />

        {/* Section 5: ติดต่อเรา & End Credits */}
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
