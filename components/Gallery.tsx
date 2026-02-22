"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ImageIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { galleryImages } from "@/lib/data";

export default function Gallery() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<number | null>(null);

  if (galleryImages.length === 0) {
    return (
      <section id="gallery" className="bg-[#FFF8F0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            titleHi="फोटो गैलरी"
            titleEn="Photo Gallery"
            subtitleHi="हमारे कार्यक्रमों और सम्मेलनों की झलकियाँ"
            subtitleEn="Glimpses from our events and conferences"
          />
          <ScrollReveal>
            <div className="mx-auto max-w-md rounded-2xl border-2 border-dashed border-[#C5930A]/30 bg-white p-10 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF6B00]/10">
                <ImageIcon className="h-8 w-8 text-[#FF6B00]" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-[#800020]">
                {t("फोटो शीघ्र उपलब्ध होंगी", "Photos coming soon")}
              </h3>
              <p className="text-sm text-[#3D3D3D]/60">
                {t(
                  "कार्यक्रमों की तस्वीरें यहाँ प्रदर्शित की जाएँगी",
                  "Event photographs will be displayed here"
                )}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="bg-[#FFF8F0] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleHi="फोटो गैलरी"
          titleEn="Photo Gallery"
          subtitleHi="हमारे कार्यक्रमों और सम्मेलनों की झलकियाँ"
          subtitleEn="Glimpses from our events and conferences"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((img, i) => (
            <ScrollReveal key={img.src} delay={i * 0.05}>
              <button
                onClick={() => setSelected(i)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl"
              >
                <Image
                  src={img.src}
                  alt={t(img.captionHi, img.captionEn)}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <p className="absolute inset-x-0 bottom-0 translate-y-full p-3 text-left text-sm font-semibold text-white transition-transform group-hover:translate-y-0">
                  {t(img.captionHi, img.captionEn)}
                </p>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-h-[85vh] max-w-5xl overflow-hidden rounded-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[selected].src}
                alt={t(galleryImages[selected].captionHi, galleryImages[selected].captionEn)}
                width={1200}
                height={800}
                className="h-auto max-h-[80vh] w-auto rounded-xl object-contain"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <p className="text-center text-sm font-semibold text-white">
                  {t(galleryImages[selected].captionHi, galleryImages[selected].captionEn)}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/70"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
