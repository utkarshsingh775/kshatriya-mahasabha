"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

interface SectionHeadingProps {
  titleHi: string;
  titleEn: string;
  subtitleHi?: string;
  subtitleEn?: string;
  light?: boolean;
}

export default function SectionHeading({
  titleHi,
  titleEn,
  subtitleHi,
  subtitleEn,
  light = false,
}: SectionHeadingProps) {
  const { t } = useI18n();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-12 text-center"
    >
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#1A1A1A]"
        }`}
      >
        {t(titleHi, titleEn)}
      </h2>
      {subtitleHi && subtitleEn && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-lg ${
            light ? "text-white/80" : "text-[#3D3D3D]"
          }`}
        >
          {t(subtitleHi, subtitleEn)}
        </p>
      )}
      <div
        className={`mx-auto mt-4 h-1 w-20 rounded-full ${
          light ? "bg-[#C5930A]" : "bg-[#FF6B00]"
        }`}
      />
    </motion.div>
  );
}
