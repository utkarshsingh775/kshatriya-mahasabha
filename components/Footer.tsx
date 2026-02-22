"use client";

import { ArrowUp, Shield, Mail, Phone, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { navLinks } from "@/lib/data";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer id="contact" className="bg-[#1A1A1A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Org Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6B00]">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-bold">
                  {t("अखिल भारतीय", "Akhil Bharatiya")}
                </span>
                <span className="block text-xs text-[#C5930A]">
                  {t("क्षत्रिय महासभा", "Kshatriya Mahasabha")}
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              {t(
                "सम्पूर्ण भारत के क्षत्रिय समाज को एकजुट करने का महाअभियान।",
                "A grand mission to unite the Kshatriya community across India."
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">
              {t("त्वरित लिंक", "Quick Links")}
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-[#FF6B00]"
                  >
                    {t(link.hi, link.en)}
                  </a>
                </li>
              ))}
              <li>
                <a href="#register" className="text-sm text-white/60 transition-colors hover:text-[#FF6B00]">
                  {t("सदस्य बनें", "Join Us")}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">
              {t("संपर्क", "Contact")}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#FF6B00]" />
                <span className="text-sm text-white/60">
                  {t("नई दिल्ली, भारत", "New Delhi, India")}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-[#FF6B00]" />
                <a href="mailto:info@abkm.org" className="text-sm text-white/60 transition-colors hover:text-[#FF6B00]">
                  info@abkm.org
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-[#FF6B00]" />
                <a href="tel:+911234567890" className="text-sm text-white/60 transition-colors hover:text-[#FF6B00]">
                  +91 123 456 7890
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">
              {t("सोशल मीडिया", "Social Media")}
            </h4>
            <div className="flex gap-3">
              {["Facebook", "Twitter", "Instagram", "YouTube"].map((name) => (
                <a
                  key={name}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white/60 transition-all hover:bg-[#FF6B00] hover:text-white"
                  aria-label={name}
                >
                  {name[0]}
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-white/40">
              {t(
                "हमसे जुड़े रहें। नवीनतम समाचार और कार्यक्रम।",
                "Stay connected. Latest news and events."
              )}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()}{" "}
            {t(
              "अखिल भारतीय क्षत्रिय महासभा। सर्वाधिकार सुरक्षित।",
              "Akhil Bharatiya Kshatriya Mahasabha. All rights reserved."
            )}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1 text-sm text-white/40 transition-colors hover:text-[#FF6B00]"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
            {t("ऊपर जाएँ", "Back to top")}
          </button>
        </div>
      </div>
    </footer>
  );
}
