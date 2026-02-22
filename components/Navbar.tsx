"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Shield, Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const { locale, setLocale, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleLocale = () => setLocale(locale === "hi" ? "en" : "hi");

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 shadow-lg backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6B00]">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className={`text-sm font-bold transition-colors sm:text-base ${
                  scrolled ? "text-[#800020]" : "text-white"
                }`}
              >
                {t("अखिल भारतीय", "Akhil Bharatiya")}
              </span>
              <span
                className={`text-xs font-semibold transition-colors sm:text-sm ${
                  scrolled ? "text-[#FF6B00]" : "text-[#C5930A]"
                }`}
              >
                {t("क्षत्रिय महासभा", "Kshatriya Mahasabha")}
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleClick(link.href)}
                className={`text-sm font-medium transition-colors hover:text-[#FF6B00] ${
                  scrolled ? "text-[#3D3D3D]" : "text-white/90"
                }`}
              >
                {t(link.hi, link.en)}
              </button>
            ))}

            <button
              onClick={toggleLocale}
              className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                scrolled
                  ? "border-[#FF6B00]/30 text-[#FF6B00] hover:bg-[#FF6B00]/10"
                  : "border-white/40 text-white hover:bg-white/10"
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              {locale === "hi" ? "EN" : "हि"}
            </button>

            <div className="flex gap-2">
              <button
                onClick={() => handleClick("#login")}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  scrolled
                    ? "border border-[#800020] text-[#800020] hover:bg-[#800020] hover:text-white"
                    : "border border-white/60 text-white hover:bg-white/10"
                }`}
              >
                {t("लॉगिन", "Login")}
              </button>
              <button
                onClick={() => handleClick("#register")}
                className="rounded-full bg-[#FF6B00] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[#E05500] hover:shadow-lg"
              >
                {t("सदस्य बनें", "Join Us")}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={toggleLocale}
              className={`flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-semibold ${
                scrolled
                  ? "border-[#FF6B00]/30 text-[#FF6B00]"
                  : "border-white/40 text-white"
              }`}
            >
              <Globe className="h-3 w-3" />
              {locale === "hi" ? "EN" : "हि"}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu
                className={`h-6 w-6 ${scrolled ? "text-[#1A1A1A]" : "text-white"}`}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-50 h-full w-72 bg-white p-6 shadow-2xl"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="mb-8 ml-auto block"
                aria-label="Close menu"
              >
                <X className="h-6 w-6 text-[#1A1A1A]" />
              </button>
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleClick(link.href)}
                    className="text-left text-lg font-medium text-[#1A1A1A] transition-colors hover:text-[#FF6B00]"
                  >
                    {t(link.hi, link.en)}
                  </button>
                ))}
                <hr className="my-2 border-gray-200" />
                <button
                  onClick={() => handleClick("#login")}
                  className="rounded-full border border-[#800020] px-5 py-2.5 text-center font-semibold text-[#800020] transition-all hover:bg-[#800020] hover:text-white"
                >
                  {t("लॉगिन", "Login")}
                </button>
                <button
                  onClick={() => handleClick("#register")}
                  className="rounded-full bg-[#FF6B00] px-5 py-2.5 text-center font-semibold text-white transition-all hover:bg-[#E05500]"
                >
                  {t("सदस्य बनें", "Join Us")}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
