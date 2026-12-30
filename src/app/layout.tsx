import type { Metadata } from "next";
import {
  Caveat,
  IBM_Plex_Sans_Thai,
  JetBrains_Mono,
  Oswald,
  Sriracha,
} from "next/font/google";
import "@flaticon/flaticon-uicons/css/regular/rounded.css";
import "@flaticon/flaticon-uicons/css/brands/all.css";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const sriracha = Sriracha({
  variable: "--font-handwriting-th",
  subsets: ["thai", "latin"],
  weight: "400",
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-handwriting-en",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  preload: false,
});

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  variable: "--font-sans-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "The Director Cut: เรื่องของหนังที่(ยัง)ไม่ได้เล่า 2027 | KU Media Production",
  description:
    "24–25 กุมภาพันธ์ 2570 ณ หอประชุมใหญ่ มหาวิทยาลัยเกษตรศาสตร์ — เวทีเสวนา การแสดงดนตรี และรอบฉายภาพยนตร์และสารคดี โดยกลุ่มกิจกรรมการผลิตสื่อ มหาวิทยาลัยเกษตรศาสตร์ (KU Media Production)",
  openGraph: {
    title: "The Director Cut: เรื่องของหนังที่(ยัง)ไม่ได้เล่า 2027",
    description:
      "24–25 กุมภาพันธ์ 2570 • หอประชุมใหญ่ มหาวิทยาลัยเกษตรศาสตร์ • โดย KU Media Production",
    type: "website",
    locale: "th_TH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${oswald.variable} ${sriracha.variable} ${caveat.variable} ${ibmPlexSansThai.variable} ${jetBrainsMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#060608] text-[#FAFAFA] font-sans selection:bg-[#D90429] selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
