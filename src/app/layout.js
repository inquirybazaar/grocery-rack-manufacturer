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
  title: "Arya Insulation Pvt. Ltd. | Grocery Rack Manufacturer",
  description:
    "Arya Insulation Pvt. Ltd. manufactures premium supermarket racks, grocery display racks, retail shelving and customized storage solutions.",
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