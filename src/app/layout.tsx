import type { Metadata } from "next";
import { Fraunces, Cabin } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const cabin = Cabin({
  variable: "--font-cabin",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Community Fridge CLE",
    template: "%s | Community Fridge CLE",
  },
  description:
    "Free food for everyone. The Community Fridge CLE operates community fridges across Little Rock, AR — take what you need, leave what you can.",
  openGraph: {
    title: "Community Fridge CLE",
    description:
      "Free food for everyone. Take what you need, leave what you can.",
    url: "https://communityfridgecollective.org",
    siteName: "Community Fridge CLE",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Community Fridge CLE",
    description:
      "Free food for everyone. Take what you need, leave what you can.",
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
      className={`${fraunces.variable} ${cabin.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
