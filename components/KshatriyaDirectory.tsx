"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Search, Filter, User, Database } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  directoryEntries,
  allStatesForFilter,
  allRolesForFilter,
} from "@/lib/data";

export default function KshatriyaDirectory() {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  const filtered = useMemo(() => {
    return directoryEntries.filter((entry) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        entry.nameHi.toLowerCase().includes(q) ||
        entry.nameEn.toLowerCase().includes(q) ||
        entry.roleHi.toLowerCase().includes(q) ||
        entry.roleEn.toLowerCase().includes(q);

      const matchesState = !stateFilter || entry.stateEn === stateFilter;
      const matchesRole = !roleFilter || entry.roleEn === roleFilter;

      return matchesSearch && matchesState && matchesRole;
    });
  }, [search, stateFilter, roleFilter]);

  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  if (directoryEntries.length === 0) {
    return (
      <section id="directory" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            titleHi="क्षत्रिय डेटाबेस"
            titleEn="Kshatriya Directory"
            subtitleHi="सम्पूर्ण भारत के क्षत्रिय नेताओं का डेटाबेस"
            subtitleEn="A database of Kshatriya leaders across India"
          />
          <ScrollReveal>
            <div className="mx-auto max-w-md rounded-2xl border-2 border-dashed border-[#C5930A]/30 bg-[#FFF8F0] p-10 text-center">
              <Database className="mx-auto mb-4 h-12 w-12 text-[#C5930A]/40" />
              <h3 className="mb-2 text-lg font-bold text-[#800020]">
                {t("डेटाबेस निर्माणाधीन है", "Database under construction")}
              </h3>
              <p className="text-sm text-[#3D3D3D]/60">
                {t(
                  "सम्पूर्ण भारत के क्षत्रिय नेताओं का डेटा शीघ्र ही उपलब्ध होगा",
                  "Data of Kshatriya leaders from across India will be available soon"
                )}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  return (
    <section id="directory" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleHi="क्षत्रिय डेटाबेस"
          titleEn="Kshatriya Directory"
          subtitleHi="सम्पूर्ण भारत के क्षत्रिय नेताओं का खोजें और जानें"
          subtitleEn="Search and explore Kshatriya leaders across India"
        />

        {/* Filters */}
        <ScrollReveal className="mb-8">
          <div className="flex flex-col gap-3 rounded-2xl bg-[#FFF8F0] p-4 sm:flex-row sm:items-center sm:gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3D3D3D]/40" />
              <input
                type="text"
                placeholder={t("नाम से खोजें...", "Search by name...")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-[#C5930A]/20 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3D3D3D]/40" />
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#C5930A]/20 bg-white py-2.5 pl-10 pr-8 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 sm:w-48"
              >
                <option value="">{t("सभी राज्य", "All States")}</option>
                {allStatesForFilter.map((s) => (
                  <option key={s.en} value={s.en}>
                    {t(s.hi, s.en)}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3D3D3D]/40" />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#C5930A]/20 bg-white py-2.5 pl-10 pr-8 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 sm:w-52"
              >
                <option value="">{t("सभी पद", "All Positions")}</option>
                {allRolesForFilter.map((r) => (
                  <option key={r.en} value={r.en}>
                    {t(r.hi, r.en)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </ScrollReveal>

        {/* Results count */}
        <p className="mb-6 text-sm text-[#3D3D3D]/60">
          {t(
            `${filtered.length} परिणाम`,
            `${filtered.length} result${filtered.length !== 1 ? "s" : ""}`
          )}
        </p>

        {/* Directory grid */}
        {filtered.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.3) }}
                className="flex items-center gap-3 rounded-xl border border-transparent bg-[#FFF8F0] p-4 transition-all hover:border-[#C5930A]/20 hover:shadow-md"
              >
                {entry.image && !imgErrors[entry.id] ? (
                  <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full border-2 border-[#FF6B00]/30">
                    <Image
                      src={entry.image}
                      alt={t(entry.nameHi, entry.nameEn)}
                      fill
                      className="object-cover"
                      sizes="48px"
                      onError={() => setImgErrors((prev) => ({ ...prev, [entry.id]: true }))}
                    />
                  </div>
                ) : (
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-[#FF6B00]/30 bg-gradient-to-br from-[#800020] to-[#FF6B00]">
                    <User className="h-5 w-5 text-white" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#1A1A1A]">
                    {t(entry.nameHi, entry.nameEn)}
                  </p>
                  <p className="truncate text-xs font-semibold text-[#FF6B00]">
                    {t(entry.roleHi, entry.roleEn)}
                  </p>
                  <p className="truncate text-xs text-[#3D3D3D]/60">
                    {t(entry.stateHi, entry.stateEn)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-[#C5930A]/20 bg-[#FFF8F0] py-12 text-center">
            <Search className="mx-auto mb-3 h-10 w-10 text-[#C5930A]/30" />
            <p className="text-sm font-medium text-[#3D3D3D]/50">
              {t("कोई परिणाम नहीं मिला", "No results found")}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
