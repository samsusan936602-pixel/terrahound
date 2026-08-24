import type { Metadata } from "next";
import { Familjen_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Toast } from "@/components/layout/Toast";

const familjenGrotesk = Familjen_Grotesk({
  variable: "--font-familjen-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "TerraHound — Gear for Treasure Hunters",
    template: "%s | TerraHound",
  },
  description:
    "Premium gear and accessories for metal detecting enthusiasts. Finds pouches, digging tools, detector bags, pinpointer holsters, and field accessories built for the hunt.",
  openGraph: {
    title: "TerraHound — Gear for Treasure Hunters",
    description:
      "Premium gear and accessories for metal detecting enthusiasts. Built for the hunt.",
    type: "website",
    url: "https://terrahound.com",
    siteName: "TerraHound",
  },
  twitter: {
    card: "summary_large_image",
    title: "TerraHound — Gear for Treasure Hunters",
    description:
      "Premium gear and accessories for metal detecting enthusiasts.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${familjenGrotesk.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-light)] text-[var(--color-dark)]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <CookieBanner />
        <Toast />
      </body>
    </html>
  );
}
