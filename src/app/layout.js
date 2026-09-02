import { Geist, Geist_Mono, Urbanist, Fontdiner_Swanky } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const urbanist = Urbanist({
  variable: "--font-urbanist-src",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const fontdinerSwanky = Fontdiner_Swanky({
  variable: "--font-swanky-src",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: "Vibe — Smart QR Logistics & Pipeline Tracking",
  description: "Seamlessly route, scan, and monitor shipping orders with our advanced digital pipeline and custom QR code telemetry.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${urbanist.variable} ${fontdinerSwanky.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
