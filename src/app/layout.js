import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
 import { LiveTicker } from "@/components/LiveTicker";
 import { Footer } from "@/components/Footer";
import { Toaster } from "sonner";

// Heading font
const syne = Syne({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["700", "800"],
});

// Body font
const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// Numbers ke liye font
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Inrinvester | Stock Market News & Finance Tools India",
    template: "%s | Inrinvester",
  },
  description:
    "Real-time market insights and free financial tools for every Indian investor.",
  keywords: [
    "Stock Market India",
    "Finance Tools",
    "SIP Calculator",
    "EMI Calculator",
    "Sensex",
    "Nifty",
    "Indian Investor",
    "Market News",
  ],
  authors: [{ name: "Inrinvester" }],
  creator: "Inrinvester",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://inrinvester.in",
    title: "Inrinvester | Stock Market News & Finance Tools India",
    description:
      "Real-time market insights and free financial tools for every Indian investor.",
    siteName: "Inrinvester",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inrinvester | Stock Market News & Finance Tools India",
    description: "Real-time market insights and free financial tools.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} ${syne.variable} ${jetbrainsMono.variable} flex min-h-screen flex-col antialiased`}
      >
        <Providers>
          <Navbar />
           <LiveTicker />
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </main>
           <Footer />
          <Toaster position="bottom-right" theme="dark" />
        </Providers>
      </body>
    </html>
  );
}