import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jhonas Cabutin — Multimedia Artist & Creative Designer",
  description: "Selected work, visual experiments and stories in motion by Jhonas Cabutin.",
  openGraph: {
    title: "Jhonas Cabutin — Creative Portfolio",
    description: "Multimedia artist, creative designer and visual storyteller."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}