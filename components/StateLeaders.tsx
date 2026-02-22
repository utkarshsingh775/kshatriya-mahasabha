"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, User } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import IndiaMap from "@/components/map/IndiaMap";
import { statesData } from "@/lib/data";

export default function StateLeaders() {
  const { t } = useI18n();
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const stateIds = statesData.map((s) => s.id);
  const activeState = statesData.find((s) => s.id === selectedState);

  return (
    <section id="states" className="bg-[#FFF8F0] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleHi="राज्य नेतृत्व"
          titleEn="State Leadership"
          subtitleHi="भारत के मानचित्र पर अपने राज्य को चुनें और नेतृत्व देखें"
          subtitleEn="Click on a state on the map to view its leadership"
        />

        <div className="grid items-start gap-8 lg:grid-cols-2">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto aspect-[3/4] w-full max-w-md rounded-2xl border border-[#C5930A]/20 bg-white p-6 shadow-sm"
          >
            <h3 className="mb-4 text-center text-lg font-bold text-[#800020]">
              {t("भारत का मानचित्र", "Map of India")}
            </h3>
            <IndiaMap
              selectedState={selectedState}
              onStateClick={setSelectedState}
              stateIds={stateIds}
            />
            <p className="mt-2 text-center text-xs text-[#3D3D3D]/60">
              {t(
                "रंगीन राज्यों पर क्लिक करें",
                "Click on colored states to view leaders"
              )}
            </p>
          </motion.div>

          {/* Leader Panel */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeState ? (
                <motion.div
                  key={activeState.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-2xl border border-[#FF6B00]/20 bg-white p-6 shadow-sm"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-[#FF6B00]" />
                      <h3 className="text-2xl font-bold text-[#800020]">
                        {t(activeState.nameHi, activeState.nameEn)}
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelectedState(null)}
                      className="rounded-full p-1 text-[#3D3D3D]/40 hover:bg-gray-100 hover:text-[#1A1A1A]"
                      aria-label="Close"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {activeState.leaders.map((leader, i) => (
                      <motion.div
                        key={`${leader.roleEn}-${i}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-4 rounded-xl bg-[#FFF8F0] p-4"
                      >
                        {leader.image ? (
                          <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-full border-2 border-[#C5930A]/30">
                            <Image
                              src={leader.image}
                              alt={leader.name}
                              fill
                              className="object-cover"
                              sizes="56px"
                            />
                          </div>
                        ) : (
                          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border-2 border-[#C5930A]/30 bg-gradient-to-br from-[#800020] to-[#FF6B00]">
                            <User className="h-6 w-6 text-white" />
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                            {t(leader.role, leader.roleEn)}
                          </p>
                          {(leader.name || leader.nameEn) && (
                            <p className="mt-0.5 text-base font-bold text-[#1A1A1A]">
                              {t(leader.name, leader.nameEn)}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#C5930A]/30 bg-white/50 p-8 text-center"
                >
                  <MapPin className="mb-4 h-12 w-12 text-[#C5930A]/40" />
                  <h3 className="text-xl font-bold text-[#800020]/60">
                    {t("राज्य चुनें", "Select a State")}
                  </h3>
                  <p className="mt-2 text-sm text-[#3D3D3D]/50">
                    {t(
                      "मानचित्र पर किसी भी राज्य पर क्लिक करके वहाँ के नेतृत्व की जानकारी देखें",
                      "Click on any state on the map to see the leadership details"
                    )}
                  </p>

                  {/* Quick state buttons */}
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {statesData.slice(0, 8).map((state) => (
                      <button
                        key={state.id}
                        onClick={() => setSelectedState(state.id)}
                        className="rounded-full bg-[#800020]/10 px-3 py-1 text-xs font-semibold text-[#800020] transition-all hover:bg-[#800020] hover:text-white"
                      >
                        {t(state.nameHi, state.nameEn)}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
