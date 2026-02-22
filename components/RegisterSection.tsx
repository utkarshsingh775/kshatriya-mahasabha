"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, UserPlus, Briefcase } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { interestAreasHi, interestAreasEn, statesData } from "@/lib/data";

type RegType = "member" | "office-bearer";

export default function RegisterSection() {
  const { t, locale } = useI18n();
  const [regType, setRegType] = useState<RegType>("member");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    district: "",
    interest: "",
    position: "",
    message: "",
  });

  const interests = locale === "hi" ? interestAreasHi : interestAreasEn;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "", state: "", district: "", interest: "", position: "", message: "" });
    }, 3000);
  };

  const update = (field: string, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  return (
    <section id="register" className="bg-[#FFF8F0] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleHi="सदस्य बनें"
          titleEn="Join the Mission"
          subtitleHi="क्षत्रिय महासभा से जुड़ें, सदस्य या पदाधिकारी के रूप में"
          subtitleEn="Join the Kshatriya Mahasabha as a Member or Office Bearer"
        />

        <ScrollReveal>
          <div className="mx-auto max-w-2xl">
            {/* Toggle: Member vs Padaadhikari */}
            <div className="mb-8 flex justify-center gap-2">
              <button
                onClick={() => setRegType("member")}
                className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  regType === "member"
                    ? "bg-[#800020] text-white shadow-md"
                    : "bg-white text-[#3D3D3D] hover:bg-gray-50"
                }`}
              >
                <UserPlus className="h-4 w-4" />
                {t("सदस्य पंजीकरण", "Member Registration")}
              </button>
              <button
                onClick={() => setRegType("office-bearer")}
                className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  regType === "office-bearer"
                    ? "bg-[#FF6B00] text-white shadow-md"
                    : "bg-white text-[#3D3D3D] hover:bg-gray-50"
                }`}
              >
                <Briefcase className="h-4 w-4" />
                {t("पदाधिकारी पंजीकरण", "Office Bearer Registration")}
              </button>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center rounded-2xl bg-[#800020]/5 py-16 text-center"
                >
                  <CheckCircle className="mb-4 h-16 w-16 text-[#800020]" />
                  <h3 className="text-2xl font-bold text-[#1A1A1A]">
                    {t("धन्यवाद!", "Thank You!")}
                  </h3>
                  <p className="mt-2 text-[#3D3D3D]">
                    {t(
                      "आपका पंजीकरण सफलतापूर्वक प्राप्त हुआ। हमारी टीम शीघ्र ही आपसे संपर्क करेगी।",
                      "Your registration has been received. Our team will contact you soon."
                    )}
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key={regType}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 rounded-2xl border border-gray-100 bg-white p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                        {t("पूरा नाम", "Full Name")} *
                      </label>
                      <input
                        id="name" type="text" required value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
                        placeholder={t("अपना नाम लिखें", "Enter your name")}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                        {t("मोबाइल नम्बर", "Phone Number")} *
                      </label>
                      <input
                        id="phone" type="tel" required value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                        {t("ईमेल", "Email")}
                      </label>
                      <input
                        id="email" type="email" value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="state" className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                        {t("राज्य", "State")} *
                      </label>
                      <select
                        id="state" required value={form.state}
                        onChange={(e) => update("state", e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
                      >
                        <option value="">{t("राज्य चुनें", "Select State")}</option>
                        {statesData.map((s) => (
                          <option key={s.id} value={s.id}>
                            {t(s.nameHi, s.nameEn)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="district" className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                        {t("ज़िला", "District")}
                      </label>
                      <input
                        id="district" type="text" value={form.district}
                        onChange={(e) => update("district", e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
                        placeholder={t("अपना ज़िला लिखें", "Enter your district")}
                      />
                    </div>
                    {regType === "member" ? (
                      <div>
                        <label htmlFor="interest" className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                          {t("रुचि क्षेत्र", "Area of Interest")}
                        </label>
                        <select
                          id="interest" value={form.interest}
                          onChange={(e) => update("interest", e.target.value)}
                          className="w-full rounded-lg border border-gray-200 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
                        >
                          <option value="">{t("चुनें", "Select")}</option>
                          {interests.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label htmlFor="position" className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                          {t("वर्तमान पद", "Current Position")} *
                        </label>
                        <input
                          id="position" type="text" required={regType === "office-bearer"}
                          value={form.position}
                          onChange={(e) => update("position", e.target.value)}
                          className="w-full rounded-lg border border-gray-200 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
                          placeholder={t("जैसे: ज़िला अध्यक्ष", "e.g. District President")}
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                      {t("सन्देश (वैकल्पिक)", "Message (optional)")}
                    </label>
                    <textarea
                      id="message" rows={3} value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      className="w-full resize-none rounded-lg border border-gray-200 bg-[#FFF8F0] px-4 py-2.5 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
                      placeholder={t("अपना सन्देश लिखें...", "Write your message...")}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`inline-flex items-center gap-2 rounded-full px-8 py-3 font-semibold text-white transition-all hover:shadow-lg ${
                      regType === "member"
                        ? "bg-[#800020] hover:bg-[#5C0017]"
                        : "bg-[#FF6B00] hover:bg-[#E05500]"
                    }`}
                  >
                    <Send className="h-4 w-4" />
                    {t("पंजीकरण जमा करें", "Submit Registration")}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
