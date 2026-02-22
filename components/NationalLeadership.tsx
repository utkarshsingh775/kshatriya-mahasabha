"use client";

import { useState } from "react";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { nationalLeadership } from "@/lib/data";
import { User } from "lucide-react";

function LeaderAvatar({ src, name, size }: { src: string; name: string; size: number }) {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div
        className="flex items-center justify-center rounded-full bg-gradient-to-br from-[#800020] to-[#FF6B00]"
        style={{ width: size, height: size }}
      >
        <User className="text-white" style={{ width: size * 0.45, height: size * 0.45 }} />
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-full" style={{ width: size, height: size }}>
      <Image
        src={src}
        alt={name}
        fill
        className="object-cover"
        sizes={`${size}px`}
        onError={() => setError(true)}
      />
    </div>
  );
}

export default function NationalLeadership() {
  const { t } = useI18n();

  const president = nationalLeadership[0];
  const others = nationalLeadership.slice(1);

  return (
    <section id="national" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleHi="राष्ट्रीय समिति"
          titleEn="National Committee"
          subtitleHi="महासभा के केंद्रीय पदाधिकारी"
          subtitleEn="Central office bearers of the Mahasabha"
        />

        {/* President - featured full photo card */}
        <ScrollReveal className="mb-12">
          <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border-2 border-[#C5930A]/30 bg-gradient-to-br from-[#800020]/5 to-[#C5930A]/5 shadow-lg">
            <div className="relative aspect-[3/4] w-full sm:aspect-[4/5]">
              {president.image ? (
                <Image
                  src={president.image}
                  alt={t(president.name, president.nameEn)}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, 672px"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#800020] to-[#FF6B00]">
                  <User className="h-24 w-24 text-white" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-6 pb-6 pt-20">
                <span className="mb-2 inline-block rounded-full bg-[#C5930A] px-5 py-1.5 text-xs font-bold tracking-wide text-white">
                  {t(president.role, president.roleEn)}
                </span>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  {t(president.name, president.nameEn)}
                </h3>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Other leaders grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((leader, i) => (
            <ScrollReveal key={`${leader.roleEn}-${leader.nameEn}`} delay={i * 0.08}>
              <div className="group flex items-center gap-4 rounded-xl border border-transparent bg-[#FFF8F0] p-5 transition-all hover:border-[#C5930A]/20 hover:shadow-md">
                <div className="flex-shrink-0 rounded-full border-2 border-[#FF6B00]/30 p-0.5">
                  <LeaderAvatar src={leader.image} name={leader.name} size={64} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                    {t(leader.role, leader.roleEn)}
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-[#1A1A1A]">
                    {t(leader.name, leader.nameEn)}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
