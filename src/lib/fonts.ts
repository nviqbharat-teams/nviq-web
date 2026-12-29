// The only place fonts are loaded. Inter for text, Barlow Semi Condensed for headings.
// Both are set on <html> in app/layout.tsx, so no page needs its own font loader.
import { Barlow_Semi_Condensed, Geist_Mono, Inter, Source_Sans_3, Source_Serif_4 } from "next/font/google";

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const barlow = Barlow_Semi_Condensed({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Home page theme (same faces as /profile): a serif for headings, a humanist sans for text.
export const homeSerif = Source_Serif_4({
  variable: "--font-home-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});
export const homeSans = Source_Sans_3({
  variable: "--font-home-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
