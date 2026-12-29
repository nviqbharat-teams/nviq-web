// The only place fonts are loaded. Inter for text, Barlow Semi Condensed for headings.
// Both are set on <html> in app/layout.tsx, so no page needs its own font loader.
import { Barlow_Semi_Condensed, Geist_Mono, Inter, Noto_Sans_Devanagari, Noto_Serif_Devanagari } from "next/font/google";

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

// Hindi pages: Barlow and Inter have no Devanagari, so <SitePage lang="hi"> adds these two as the
// first choice for Hindi text. English text on Hindi pages still falls through to Barlow and Inter.
export const homeSerifHi = Noto_Serif_Devanagari({
  variable: "--font-home-serif-hi",
  subsets: ["devanagari", "latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});
export const homeSansHi = Noto_Sans_Devanagari({
  variable: "--font-home-sans-hi",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
