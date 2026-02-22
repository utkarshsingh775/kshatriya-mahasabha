"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  id: number;
  nameHi: string;
  nameEn: string;
  titleHi: string;
  titleEn: string;
  quoteHi: string;
  quoteEn: string;
  image: string;
  gradient: string;
}

// ──────────────────────────────────────────────────────────────
// HERO CAROUSEL SLIDES
// To update: place images in  public/images/crousel/
// and update the `image` path below.
// ──────────────────────────────────────────────────────────────
const heroSlides: HeroSlide[] = [
  {
    id: 1,
    nameHi: "भगवान श्री राम",
    nameEn: "Bhagwan Shri Ram",
    titleHi: "मर्यादा पुरुषोत्तम",
    titleEn: "The Supreme Ideal of Righteousness",
    quoteHi: "धर्म की रक्षा करने वाले की धर्म स्वयं रक्षा करता है",
    quoteEn: "Dharma protects those who protect Dharma",
    image: "/images/crousel/ram.png",
    gradient: "from-[#8B4513]/80 via-[#800020]/60 to-[#1A1A1A]/90",
  },
  {
    id: 2,
    nameHi: "महाराणा प्रताप",
    nameEn: "Maharana Pratap",
    titleHi: "मेवाड़ का शेर, अदम्य साहस का प्रतीक",
    titleEn: "The Lion of Mewar, Symbol of Indomitable Courage",
    quoteHi: "माँ भूमि के लिए प्राण तक न्योछावर, पर स्वाभिमान कभी न झुके",
    quoteEn: "Life may be sacrificed for the motherland, but self-respect shall never bow",
    image: "/images/crousel/ranapratap.png",
    gradient: "from-[#2F4F2F]/80 via-[#800020]/60 to-[#1A1A1A]/90",
  },
  {
    id: 3,
    nameHi: "पृथ्वीराज चौहान",
    nameEn: "Prithviraj Chauhan",
    titleHi: "राय पिथौरा, भारत का अंतिम हिन्दू सम्राट",
    titleEn: "Rai Pithora, The Last Hindu Emperor of India",
    quoteHi: "शत्रु को क्षमा देना क्षत्रिय का धर्म है, पर उसकी रक्षा में शस्त्र उठाना भी कर्तव्य है",
    quoteEn: "To forgive the enemy is a Kshatriya's dharma, but to raise arms in defence is also a sacred duty",
    image: "/images/crousel/prithviraj.png",
    gradient: "from-[#4A3728]/80 via-[#800020]/60 to-[#1A1A1A]/90",
  },
  {
    id: 4,
    nameHi: "जयपुर",
    nameEn: "Jaipur",
    titleHi: "गुलाबी नगरी, राजपूताना की शान",
    titleEn: "The Pink City, Pride of Rajputana",
    quoteHi: "महाराजाओं की नगरी, जहाँ हर दीवार इतिहास कहती है",
    quoteEn: "City of Maharajas, where every wall tells a story of history",
    image: "/images/crousel/jaisalmer.jpg",
    gradient: "from-[#C5930A]/70 via-[#800020]/50 to-[#1A1A1A]/90",
  },
  {
    id: 5,
    nameHi: "पद्मावती, चित्तौड़गढ़",
    nameEn: "Padmavati, Chittorgarh",
    titleHi: "राजपूती स्वाभिमान और बलिदान की अमर गाथा",
    titleEn: "The Immortal Saga of Rajput Honour and Sacrifice",
    quoteHi: "जौहर की ज्वाला में जला स्वाभिमान, पर झुका नहीं कभी मान",
    quoteEn: "Honour burned in the flames of Jauhar, but pride never bowed",
    image: "/images/crousel/chittor.png",
    gradient: "from-[#6B3A2A]/80 via-[#800020]/60 to-[#1A1A1A]/90",
  },
  {
    id: 6,
    nameHi: "क्षत्रिय गौरव",
    nameEn: "Kshatriya Glory",
    titleHi: "क्षत्रिय वीरों की भूमि, शौर्य और संस्कृति का संगम",
    titleEn: "Land of Kshatriya Warriors, where Valour meets Culture",
    quoteHi: "हर दुर्ग, हर गाथा, हर परम्परा हमारी पहचान है",
    quoteEn: "Every fort, every saga, every tradition is our identity",
    image: "/images/crousel/glory.png",
    gradient: "from-[#4A3728]/70 via-[#800020]/60 to-[#1A1A1A]/90",
  },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
};

function SlideBackground({ slide }: { slide: HeroSlide }) {
  const [imgError, setImgError] = useState(false);

  if (imgError || !slide.image) {
    return (
      <div className={`absolute inset-0 bg-gradient-to-b ${slide.gradient.replace(/\/[0-9]+/g, "")}`}>
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <span className="text-[20rem] font-bold text-white">क्ष</span>
        </div>
        <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/80`} />
      </div>
    );
  }

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={slide.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        onError={() => setImgError(true)}
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${slide.gradient}`} />
    </>
  );
}

export default function HeroSection() {
  const { t } = useI18n();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  const slide = heroSlides[current];

  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background images */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={slide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-0"
        >
          <SlideBackground slide={slide} />
        </motion.div>
      </AnimatePresence>

      {/* Decorative pattern overlay */}
      <div className="absolute inset-0 z-[1] opacity-[0.06]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C5930A' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        {/* Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#C5930A] bg-[#FF6B00]/20 backdrop-blur-sm sm:h-28 sm:w-28"
        >
          <span className="text-3xl font-bold text-[#C5930A] sm:text-4xl">क्ष</span>
        </motion.div>

        {/* Organisation Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-6xl"
        >
          {t(
            "अखिल भारतीय क्षत्रिय महासभा",
            "Akhil Bharatiya Kshatriya Mahasabha"
          )}
        </motion.h1>

        {/* Hero Name & Title */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mt-8"
          >
            <div className="mb-2 inline-block rounded-full border border-[#C5930A]/40 bg-[#C5930A]/15 px-5 py-1.5 backdrop-blur-sm">
              <span className="text-sm font-semibold tracking-wide text-[#C5930A] sm:text-base">
                {t(slide.nameHi, slide.nameEn)}
              </span>
            </div>
            <p className="mx-auto max-w-2xl text-base font-medium text-white/90 sm:text-lg">
              {t(slide.titleHi, slide.titleEn)}
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm italic text-white/70 sm:text-base">
              &ldquo;{t(slide.quoteHi, slide.quoteEn)}&rdquo;
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mx-auto mt-6 max-w-2xl text-sm text-white/70 sm:text-base"
        >
          {t(
            "सम्पूर्ण भारत के क्षत्रिय समाज को एकजुट करने का महाअभियान। एकता, सम्मान, शौर्य",
            "A grand mission to unite the Kshatriya community across India. Unity, Honour, Valour"
          )}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#states"
            className="rounded-full bg-[#FF6B00] px-8 py-3 font-bold text-white transition-all hover:bg-[#E05500] hover:shadow-xl"
          >
            {t("राज्य नेतृत्व देखें", "Explore State Leaders")}
          </a>
          <a
            href="#register"
            className="rounded-full border-2 border-[#C5930A] px-8 py-3 font-bold text-[#C5930A] transition-all hover:bg-[#C5930A] hover:text-white"
          >
            {t("सदस्य बनें", "Become a Member")}
          </a>
        </motion.div>

        {/* Carousel dots */}
        <div className="mt-8 flex items-center gap-3">
          {heroSlides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-8 bg-[#C5930A]"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-10"
        >
          <a href="#mission" aria-label="Scroll down">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <ChevronDown className="h-8 w-8 text-white/60" />
            </motion.div>
          </a>
        </motion.div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/20 p-2 text-white/70 backdrop-blur-sm transition-all hover:bg-black/40 hover:text-white sm:left-6 sm:p-3"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/20 p-2 text-white/70 backdrop-blur-sm transition-all hover:bg-black/40 hover:text-white sm:right-6 sm:p-3"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      {/* Bottom progress bar */}
      <div className="absolute bottom-0 left-0 z-20 h-1 w-full bg-black/20">
        <motion.div
          key={slide.id}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 6, ease: "linear" }}
          className="h-full bg-[#C5930A]"
        />
      </div>
    </section>
  );
}
