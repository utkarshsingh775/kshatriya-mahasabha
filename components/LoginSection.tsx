"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LogIn, UserCircle, Briefcase, Eye, EyeOff } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";

type LoginType = "member" | "office-bearer";

export default function LoginSection() {
  const { t } = useI18n();
  const [loginType, setLoginType] = useState<LoginType>("member");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ phone: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t("लॉगिन सुविधा जल्द ही उपलब्ध होगी।", "Login feature coming soon."));
  };

  return (
    <section id="login" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          titleHi="लॉगिन"
          titleEn="Login"
          subtitleHi="अपने खाते में प्रवेश करें"
          subtitleEn="Sign in to your account"
        />

        <ScrollReveal>
          <div className="mx-auto max-w-md">
            <div className="mb-6 flex justify-center gap-2">
              <button
                onClick={() => setLoginType("member")}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  loginType === "member"
                    ? "bg-[#800020] text-white shadow-md"
                    : "bg-[#FFF8F0] text-[#3D3D3D] hover:bg-gray-100"
                }`}
              >
                <UserCircle className="h-4 w-4" />
                {t("सदस्य लॉगिन", "Member Login")}
              </button>
              <button
                onClick={() => setLoginType("office-bearer")}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  loginType === "office-bearer"
                    ? "bg-[#FF6B00] text-white shadow-md"
                    : "bg-[#FFF8F0] text-[#3D3D3D] hover:bg-gray-100"
                }`}
              >
                <Briefcase className="h-4 w-4" />
                {t("पदाधिकारी लॉगिन", "Office Bearer Login")}
              </button>
            </div>

            <motion.form
              key={loginType}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-gray-100 bg-[#FFF8F0] p-8"
            >
              <div>
                <label htmlFor="login-phone" className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                  {t("मोबाइल नम्बर", "Phone Number")}
                </label>
                <input
                  id="login-phone" type="tel" required
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                  {t("पासवर्ड", "Password")}
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={form.password}
                    onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 pr-10 text-sm text-[#1A1A1A] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3D3D3D]/50"
                    aria-label="Toggle password"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className={`flex w-full items-center justify-center gap-2 rounded-full py-3 font-semibold text-white transition-all hover:shadow-lg ${
                  loginType === "member"
                    ? "bg-[#800020] hover:bg-[#5C0017]"
                    : "bg-[#FF6B00] hover:bg-[#E05500]"
                }`}
              >
                <LogIn className="h-4 w-4" />
                {t("प्रवेश करें", "Sign In")}
              </button>

              <p className="text-center text-xs text-[#3D3D3D]/60">
                {t(
                  "खाता नहीं है? ऊपर पंजीकरण करें।",
                  "Don't have an account? Register above."
                )}
              </p>
            </motion.form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
