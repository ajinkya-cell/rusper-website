import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { NO_FLASH_SCRIPT } from "@/lib/themes";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f6f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f12" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/ajinkya-cell/rusper"),
  title: "Rusper — Say it. It types itself.",
  description:
    "Free voice dictation for Windows. Ramble into any app and get clean text back in about a second. Rust-light (~25 MB), bring your own free Gemini key, no subscription.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Rusper — Say it. It types itself.",
    description: "Ramble into any Windows app. Clean text lands at your cursor in about a second. Free forever.",
    url: "https://github.com/ajinkya-cell/rusper",
    siteName: "Rusper",
    images: [{ url: "/logo.png", width: 1024, height: 1024, alt: "Rusper" }],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={nunito.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH_SCRIPT }} />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=pally@700&display=swap" />
      </head>
      <body className="min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
