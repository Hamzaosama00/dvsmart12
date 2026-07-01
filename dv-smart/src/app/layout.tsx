import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dvsmart.com.pk"),
  title: {
    default: "DV Smart | Engineering Smarter Solutions for Tomorrow",
    template: "%s | DV Smart",
  },
  description:
    "DV Smart is a Pakistan-based industrial engineering company specializing in smart industrial machines — solar auto cleaning, smart vending, industrial automation and custom engineering solutions.",
  keywords: [
    "DV Smart",
    "industrial machines Pakistan",
    "solar auto cleaning machine",
    "smart vending machine",
    "industrial automation",
    "custom engineering Pakistan",
    "engineering company Pakistan",
    "Ayaz DV Smart",
    "manufacturing automation",
  ],
  authors: [{ name: "Ayaz — DV Smart" }],
  creator: "DV Smart",
  publisher: "DV Smart",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "DV Smart | Engineering Smarter Solutions for Tomorrow",
    description:
      "DV Smart designs and manufactures intelligent industrial machines that improve productivity, automate operations, and deliver reliable engineering solutions.",
    url: "https://dvsmart.com.pk",
    siteName: "DV Smart",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "DV Smart | Engineering Smarter Solutions for Tomorrow",
    description:
      "Smart industrial machines engineered in Pakistan — solar auto cleaning, smart vending, automation and custom manufacturing.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} antialiased bg-white text-charcoal font-body`}
      >
        {children}
        <SonnerToaster position="bottom-right" />
      </body>
    </html>
  );
}
