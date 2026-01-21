import type { Metadata } from "next";
import { Playfair_Display, Inter, Amiri } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import Overlay from "./components/Overlay";
import TouchRipple from "./components/TouchRipple";
import AnimatePresenceWrapper from "./components/AnimatePresenceWrapper";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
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

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Perfume Demo",
  description: "Next.js App with GSAP, Framer Motion, and Lenis",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfairDisplay.variable} ${inter.variable} ${amiri.variable} antialiased`}
        style={{ cursor: 'none' }}
      >
        <Overlay />
        <TouchRipple />
        <SmoothScroll>
          <AnimatePresenceWrapper>
            {children}
          </AnimatePresenceWrapper>
        </SmoothScroll>
      </body>
    </html>
  );
}
