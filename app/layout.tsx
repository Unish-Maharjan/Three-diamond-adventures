import type { Metadata } from "next";
import { Oswald, Inter, Lora } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LenisProvider from "@/components/provider/LenisProvider";
import PageTransition from "@/components/provider/PageTransition";
import MountainPreloader from "@/components/provider/MountainPreloader";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Three Diamond Adventures",
  description: "Trekking and High-Altitude Expeditions",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${inter.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          <MountainPreloader />
          <Header />
          {children}
          <Footer />
          <PageTransition />
        </LenisProvider>
      </body>
    </html>
  );
}
