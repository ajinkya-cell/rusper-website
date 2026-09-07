import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "To Community — Rusper | A Letter from the Lone Engineer",
  description:
    "The story behind building Rusper in 30 days: why AI voice dictation should be 100% free, privacy-first, and lightweight (~25MB RAM). Artifacts, contribution guide, and engineer hire details.",
  openGraph: {
    title: "To Community — Rusper",
    description:
      "Why I spent a month building an ultra-fast, 25MB voice dictation companion for Windows—and why the concept had to be completely free.",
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

export default function ToCommunityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
