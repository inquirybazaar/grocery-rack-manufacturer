import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layouts/Navbar";
import SmoothScroll from "@/components/layouts/SmoothScroll";
import Footer from "@/components/layouts/Footer";
import StickyButtons from "@/components/layouts/StickyButtons";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Grocery Rack Manufacturer in Delhi | Arya Insulation",
  description:
    "Grocery rack manufacturer in Delhi for kirana, provision and departmental stores. Wall, double-sided, heavy-duty and fruit racks, supplied across India.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <StickyButtons />
        </SmoothScroll>
      </body>
    </html>
  );
}