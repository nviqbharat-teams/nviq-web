import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import StickyContactBar from "@/components/sticky-contact-bar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { LeadModalProvider } from "@/context/lead-modal-context";
import { IsAppProvider } from "@/context/is-app-context";
import AppDownloadBand from "@/components/app/app-download-band";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.naviqbharat.com"),
  // Stop phones from turning digits on the page into tap-to-call links.
  formatDetection: { telephone: false },
  title: {
    default: "NViQ | AIS 140 VLTD & Mines VLTD Tracker Platform India",
    template: "%s | NViQ",
  },
  description:
    "AIS 140 VLTD and mines VLTD for commercial vehicles in India: fitted at your yard, tagged on Vahan, with a live tracking app.",
  keywords: [
    "AIS 140 VLTD GPS",
    "Mines VLTD GPS tracker",
    "Khanij portal GPS fitment",
    "Rajasthan DMG approved GPS",
    "MP Khanij approved VLTD",
    "Gujarat i-Khanij GPS",
    "Haryana e-Ravanna GPS",
    "Vahan 4.0 fitness passing GPS certificate",
    "RTO consultant VLTD dealer",
    "Fleet GPS tracking India",
    "Commercial vehicle tracking system",
    "Dumper tipper GPS tracker",
  ],
  authors: [{ name: "NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED" }],
  creator: "NViQ Bharat",
  publisher: "NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED",
  openGraph: {
    title: "NViQ | AIS 140 VLTD & Mines VLTD Tracker Platform India",
    description:
      "AIS 140 VLTD with a panic button, fitted at your yard and tagged on Vahan.",
    url: "https://www.naviqbharat.com",
    siteName: "NViQ Bharat",
    images: [
      {
        url: "/logo.jpeg",
        width: 800,
        height: 600,
        alt: "NViQ AIS 140 VLTD & Fleet VLTD Tracking",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NViQ | AIS 140 VLTD & Mines VLTD Tracker Platform India",
    description:
      "AIS 140 VLTD with a panic button, fitted at your yard and tagged on Vahan.",
    images: ["/logo.jpeg"],
  },
  alternates: {
    canonical: "https://www.naviqbharat.com",
  },
  icons: {
    icon: "/logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Google Analytics (GA4) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GRTHEYLXK1"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-GRTHEYLXK1');
          `}
        </Script>

        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var params = new URLSearchParams(window.location.search);
                  var isApp = params.get('isApp') || params.get('isapp');
                  if (isApp === 'true' || isApp === '1') {
                    sessionStorage.setItem('isApp', 'true');
                    document.documentElement.classList.add('is-app');
                  } else if (isApp === 'false' || isApp === '0') {
                    sessionStorage.removeItem('isApp');
                    document.documentElement.classList.remove('is-app');
                  } else if (sessionStorage.getItem('isApp') === 'true') {
                    document.documentElement.classList.add('is-app');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />

        {/* DarkReader extension hydration lock */}
        <meta name="darkreader-lock" />
      </head>
      <body className="min-h-full flex flex-col bg-white" suppressHydrationWarning>
        <IsAppProvider>
          <LeadModalProvider>
            <Navbar />
            <main className="flex-grow">{children}</main>
            <AppDownloadBand />
            <Footer />
            <StickyContactBar />
          </LeadModalProvider>
        </IsAppProvider>
      </body>
    </html>
  );
}

