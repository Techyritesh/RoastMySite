import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Website Roast AI — Get Your Website Brutally Audited",
  description:
    "Paste any URL and get an AI-powered website audit with SEO, conversion, and UX scores. Plus a brutally honest roast.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-white antialiased">{children}</body>
    </html>
  );
}
