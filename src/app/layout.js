import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";
import { getMosqueConfig } from "@/lib/mosqueConfigServer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata() {
  const config = await getMosqueConfig();
  const mosqueName = config?.identity?.mosqueName || siteConfig.mosqueName;
  const locationText =
    config?.identity?.locationText || siteConfig.locationText;

  return {
    title: `${mosqueName} | UK Salah Timetable & Mosque Display`,
    description: `Live UK Salah times, Jumu'ah schedule, mosque announcements, and 36"+ hall display for ${mosqueName}, ${locationText}.`,
  };
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
