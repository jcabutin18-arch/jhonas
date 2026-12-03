import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700", "800"] });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", weight: ["400", "500", "600", "700"] });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Jhonas Cabutin — Multimedia Artist & Creative Designer",
  description: "Selected work, visual experiments and stories in motion by Jhonas Cabutin.",
  openGraph: {
    title: "Jhonas Cabutin — Creative Portfolio",
    description: "Multimedia artist, creative designer and visual storyteller."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${syne.variable} ${space.variable} ${dm.variable}`}>{children}</body></html>;
}