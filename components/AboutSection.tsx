"use client";

import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Shield, Crown, Flame, BookOpen } from "lucide-react";

export default function AboutSection() {
  const { t } = useI18n();

  const values = [
    {
      icon: Shield,
      hi: "धर्म रक्षा",
      en: "Protectors of Dharma",
      descHi: "क्षत्रिय समाज सदैव धर्म और न्याय की रक्षा करता आया है।",
      descEn: "The Kshatriya community has always stood as protectors of righteousness and justice.",
    },
    {
      icon: Crown,
      hi: "नेतृत्व",
      en: "Leadership",
      descHi: "शासन और संगठन चलाने की जन्मजात क्षमता।",
      descEn: "An innate ability to govern and lead organizations.",
    },
    {
      icon: Flame,
      hi: "शौर्य",
      en: "Valour",
      descHi: "अदम्य साहस और वीरता की अनूठी परम्परा।",
      descEn: "An unmatched tradition of indomitable courage and bravery.",
    },
    {
      icon: BookOpen,
      hi: "संस्कृति",
      en: "Heritage",
      descHi: "हजारों वर्षों की समृद्ध सांस्कृतिक विरासत।",
      descEn: "A rich cultural heritage spanning thousands of years.",
    },
  ];

  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleHi="हमारे बारे में"
          titleEn="About Us"
          subtitleHi="अखिल भारतीय क्षत्रिय महासभा, सम्पूर्ण भारत के क्षत्रिय समाज का प्रतिनिधि संगठन"
          subtitleEn="Akhil Bharatiya Kshatriya Mahasabha, the representative organization of the Kshatriya community across India"
        />

        <ScrollReveal>
          <div className="mx-auto mb-12 max-w-3xl rounded-2xl border border-[#C5930A]/20 bg-gradient-to-br from-[#800020]/5 to-[#C5930A]/5 p-8 text-center">
            <p className="text-lg leading-relaxed text-[#3D3D3D]">
              {t(
                "अखिल भारतीय क्षत्रिय महासभा की स्थापना सम्पूर्ण भारत के क्षत्रिय समाज को एक मंच पर लाने के उद्देश्य से की गई है। हमारा लक्ष्य है कि हर राज्य, हर ज़िले और हर गाँव तक संगठन की पहुँच हो। शिक्षा, रोज़गार, सामाजिक सुरक्षा और सांस्कृतिक संरक्षण, ये हमारे चार स्तम्भ हैं।",
                "The Akhil Bharatiya Kshatriya Mahasabha was established with the goal of bringing the Kshatriya community from across India onto one platform. Our mission is to have organizational presence in every state, district, and village. Education, employment, social security, and cultural preservation: these are our four pillars."
              )}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((val, i) => {
            const Icon = val.icon;
            return (
              <ScrollReveal key={val.en} delay={i * 0.1}>
                <div className="flex flex-col items-center rounded-2xl bg-[#FFF8F0] p-6 text-center transition-all hover:shadow-md">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FF6B00]/10">
                    <Icon className="h-7 w-7 text-[#FF6B00]" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-[#800020]">
                    {t(val.hi, val.en)}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3D3D3D]">
                    {t(val.descHi, val.descEn)}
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
