"use client";

import { Target, Eye, Swords, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function MissionVision() {
  const { t } = useI18n();

  const items = [
    {
      icon: Target,
      titleHi: "हमारा ध्येय",
      titleEn: "Our Mission",
      textHi:
        "सम्पूर्ण भारत के क्षत्रिय समाज को एकजुट कर एक सशक्त संगठन का निर्माण करना। शिक्षा, रोज़गार, और सामाजिक सुरक्षा के क्षेत्र में समाज को आगे बढ़ाना।",
      textEn:
        "To unite the Kshatriya community across India and build a powerful organization. To advance the community in education, employment, and social security.",
      color: "bg-[#800020]",
      lightBg: "bg-[#800020]/10",
    },
    {
      icon: Eye,
      titleHi: "हमारी दृष्टि",
      titleEn: "Our Vision",
      textHi:
        "एक ऐसा भारत जहाँ क्षत्रिय समाज अपनी गौरवशाली परम्परा को बनाए रखते हुए आधुनिक युग में नेतृत्व करे। हर राज्य, हर ज़िले में संगठन की मजबूत उपस्थिति हो।",
      textEn:
        "An India where the Kshatriya community leads in the modern era while preserving its glorious traditions. A strong organizational presence in every state and district.",
      color: "bg-[#FF6B00]",
      lightBg: "bg-[#FF6B00]/10",
    },
    {
      icon: Swords,
      titleHi: "शौर्य एवं सम्मान",
      titleEn: "Valour & Honour",
      textHi:
        "क्षत्रिय समाज की वीरता और बलिदान की परम्परा को जीवित रखना। नई पीढ़ी को इतिहास और संस्कृति से जोड़ना।",
      textEn:
        "Keeping alive the tradition of Kshatriya bravery and sacrifice. Connecting the new generation with history and culture.",
      color: "bg-[#C5930A]",
      lightBg: "bg-[#C5930A]/10",
    },
    {
      icon: Users,
      titleHi: "सामाजिक एकता",
      titleEn: "Social Unity",
      textHi:
        "जाति और उपजाति के भेदभाव को मिटाकर सम्पूर्ण क्षत्रिय समाज को एक मंच पर लाना। परस्पर सहयोग और भाईचारे को बढ़ावा देना।",
      textEn:
        "Eliminating caste and sub-caste divisions to bring the entire Kshatriya community on one platform. Promoting mutual cooperation and brotherhood.",
      color: "bg-[#800020]",
      lightBg: "bg-[#800020]/10",
    },
  ];

  return (
    <section id="mission" className="bg-[#FFF8F0] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleHi="ध्येय एवं दृष्टि"
          titleEn="Mission & Vision"
          subtitleHi="हमारे संगठन के मूल सिद्धांत और लक्ष्य"
          subtitleEn="Core principles and goals of our organization"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <ScrollReveal
                key={item.titleEn}
                direction={i % 2 === 0 ? "left" : "right"}
                delay={i * 0.1}
              >
                <div className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-lg">
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${item.lightBg}`}
                  >
                    <Icon className={`h-7 w-7 ${item.color === "bg-[#800020]" ? "text-[#800020]" : item.color === "bg-[#FF6B00]" ? "text-[#FF6B00]" : "text-[#C5930A]"}`} />
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-[#1A1A1A]">
                    {t(item.titleHi, item.titleEn)}
                  </h3>
                  <p className="leading-relaxed text-[#3D3D3D]">
                    {t(item.textHi, item.textEn)}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
