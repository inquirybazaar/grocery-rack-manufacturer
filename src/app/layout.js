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

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://groceryracks.in/#organization",
      name: "Arya Insulation Pvt. Ltd.",
      url: "https://groceryracks.in/",
      description:
        "Manufacturer and supplier of grocery racks, supermarket racks, departmental store racks, retail display racks, fruit and vegetable racks, and shop shelving solutions.",
    },
    {
      "@type": "WebSite",
      "@id": "https://groceryracks.in/#website",
      url: "https://groceryracks.in/",
      name: "Grocery Racks",
      publisher: {
        "@id": "https://groceryracks.in/#organization",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://groceryracks.in/#webpage",
      url: "https://groceryracks.in/",
      name: "Grocery Racks Manufacturer in India",
      description:
        "Explore grocery racks, supermarket display racks and retail shelving solutions for grocery stores and departmental stores.",
      isPartOf: {
        "@id": "https://groceryracks.in/#website",
      },
      about: {
        "@id": "https://groceryracks.in/#organization",
      },
      inLanguage: "en-IN",
    },
  ],
};

export const metadata = {
  title: "Grocery Racks for Shops & Supermarkets | Arya Insulation",
  description: "Explore grocery racks for kirana shops and supermarkets. Compare wall, gondola, produce and storage options, then contact Arya Insulation for details today.",
  alternates: {
    canonical: "https://groceryracks.in/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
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