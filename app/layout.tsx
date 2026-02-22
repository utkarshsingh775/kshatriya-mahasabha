import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hindi",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "अखिल भारतीय क्षत्रिय महासभा | Akhil Bharatiya Kshatriya Mahasabha",
  description:
    "सम्पूर्ण भारत के क्षत्रिय समाज को एकजुट करने का अभियान। Uniting the Kshatriya community across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" className={`${inter.variable} ${notoDevanagari.variable}`}>
      <body className="font-[family-name:var(--font-hindi)] antialiased">
        {children}
      </body>
    </html>
  );
}
