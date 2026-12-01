"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";

const PHONE_NUMBER = "+918587901795";
const WHATSAPP_NUMBER = "918587901795";

export default function StickyButtons() {
    const pathname = usePathname();

    if (pathname.startsWith("/admin")) {
        return null;
    }

    return (
        <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:bottom-7 sm:right-6">
            <a
                href={`tel:${PHONE_NUMBER}`}
                aria-label="Call us"
                className="flex justify-center h-12 items-center animate-pulse gap-3 rounded-full bg-red-500 px-4 text-sm font-semibold text-white! shadow-lg shadow-slate-900/20 transition duration-200 hover:-translate-y-0.5 hover:bg-red-600 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                <Phone size={20} aria-hidden="true" />
                <span>Call Us</span>
            </a>
            <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="flex h-12 items-center gap-3 animate-pulse rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white! shadow-lg shadow-green-900/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#1fb95a] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
            >
                <FaWhatsapp size={22} aria-hidden="true" />
                <span>WhatsApp</span>
            </a>
        </div>
    );
}
