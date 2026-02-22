"use client";

import { Calendar, Bell } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Events() {
  const { t } = useI18n();

  return (
    <section id="events" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleHi="कार्यक्रम"
          titleEn="Events"
          subtitleHi="हमारे संगठन के आगामी कार्यक्रम और सम्मेलन"
          subtitleEn="Upcoming programs and conferences of our organization"
        />

        <ScrollReveal>
          <div className="mx-auto max-w-2xl rounded-2xl border-2 border-dashed border-[#C5930A]/30 bg-[#FFF8F0] p-10 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#FF6B00]/10">
              <Calendar className="h-10 w-10 text-[#FF6B00]" />
            </div>
            <h3 className="mb-3 text-2xl font-bold text-[#800020]">
              {t(
                "कार्यक्रम शीघ्र घोषित किये जाएँगे",
                "Events will be announced soon"
              )}
            </h3>
            <p className="mb-8 text-sm leading-relaxed text-[#3D3D3D]/70">
              {t(
                "अखिल भारतीय क्षत्रिय महासभा के आगामी सम्मेलन, शिविर और कार्यक्रमों की जानकारी यहाँ प्रकाशित की जाएगी। सूचना पाने के लिए पंजीकरण करें।",
                "Information about upcoming conferences, camps, and events of the Akhil Bharatiya Kshatriya Mahasabha will be published here. Register to receive notifications."
              )}
            </p>
            <a
              href="#register"
              className="inline-flex items-center gap-2 rounded-full bg-[#800020] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-[#5C0017] hover:shadow-lg"
            >
              <Bell className="h-4 w-4" />
              {t("सूचना के लिए पंजीकरण करें", "Register for Notifications")}
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
