import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeScript } from "@/components/theme-script";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Christy John Biju | AI & Full Stack Developer",
  description:
    "Developer portfolio for Christy John Biju showcasing AI, full stack, IoT, and computer vision projects.",
  keywords: [
    "Christy John Biju",
    "AI Developer",
    "Full Stack Developer",
    "Next.js Portfolio",
    "Computer Vision",
  ],
  openGraph: {
    title: "Christy John Biju | AI & Full Stack Developer",
    description:
      "A clean, modern developer portfolio featuring AI, full stack, and IoT project work.",
    type: "website",
  },
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${jetBrainsMono.variable} bg-background text-foreground`}
      >
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
