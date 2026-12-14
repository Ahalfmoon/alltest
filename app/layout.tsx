import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "AllTest – Free Personality Quizzes & Fun Tests",
    template: "%s | AllTest",
  },
  description:
    "Free personality quizzes with instant, shareable results: introvert vs extrovert, attachment style, love style, leadership, animal personality and more. 12 questions, about 2 minutes.",
  verification: {
    google: "L0h3_gf_qahxwGo6iWOquLdXVw-BKRpIt0L72K_NYEA",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} font-sans antialiased`}>
        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
