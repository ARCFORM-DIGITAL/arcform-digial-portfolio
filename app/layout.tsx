import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import "./demo-projects.css";
import "./contact.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: "ARCFORM DIGITAL | Web Development & Digital Solutions",
  description:
    "ARCFORM DIGITAL is a web development and digital solutions brand founded by Kyle Stirling.",
  openGraph: {
    title: "ARCFORM DIGITAL",
    description:
      "Thoughtful web development and practical digital solutions, founded by Kyle Stirling.",
    siteName: "ARCFORM DIGITAL",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ARCFORM DIGITAL",
    description:
      "Web development and digital solutions founded by Kyle Stirling.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
