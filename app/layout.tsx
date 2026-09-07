import type { Metadata, Viewport } from "next";
import { Inter, Barriecito, Lacquer } from "next/font/google";
import "./globals.css";

const lacquer = Lacquer({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-lacquer",
  display: "swap",
});

const barriecito = Barriecito({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-barriecito",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/ajinkya-cell/rusper"),
  title: "Rusper — Minimal AI Voice Dictation for Windows",
  description:
    "Sub-300ms cloud inference, 25MB RAM footprint, 100% Free Forever via Bring-Your-Own-Key Groq LPUs. Open-source privacy-first voice dictation companion.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Rusper — Speak freely. Type effortlessly.",
    description: "The zero-subscription, ~25MB RAM AI voice dictation OS companion for Windows powered by Groq LPUs.",
    url: "https://github.com/ajinkya-cell/rusper",
    siteName: "Rusper",
    images: [
      {
        url: "/logo.png",
        width: 1024,
        height: 1024,
        alt: "Rusper Emblem",
      },
    ],
    locale: "en_US",
    type: "website",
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
      className={`${inter.variable} ${barriecito.variable} ${lacquer.variable} dark`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
        />
      </head>
      <body className="bg-[#000000] text-[#f3f4f8] antialiased selection:bg-[#FE551E]/30 selection:text-white min-h-screen flex flex-col justify-between">
        {children}
      </body>
    </html>
  );
}
