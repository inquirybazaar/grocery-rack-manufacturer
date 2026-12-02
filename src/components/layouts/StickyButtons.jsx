"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { FaHome, FaInfoCircle, FaLayerGroup, FaPhone } from "react-icons/fa";

const PHONE_NUMBER = "+918587901795";
const WHATSAPP_NUMBER = "918587901795";

export default function StickyButtons() {
    const pathname = usePathname();

    if (pathname.startsWith("/admin")) {
        return null;
    }

    return (
        <>
            <div className="fixed sm:flex hidden bottom-5 right-4 z-40  flex-col gap-3 sm:bottom-7 sm:right-6">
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

            <div className="fixed px-1 -bottom-1 left-0 right-0 z-50 border-t border-[#102A43]/10 bg-white shadow-[0_-3px_15px_rgba(16,42,67,0.15)] sm:hidden">
                <div className="flex items-center justify-between px-1 py-3">

                    {/* Navigation */}
                    <div className="flex flex-1 items-center justify-around">
                        <a href="/" className="flex flex-col items-center gap-1 text-[#102A43]! transition-colors hover:text-[#F58220]">
                            <FaHome size={25} />
                            <span className="text-[11px] font-bold text-[#102A43]">Home</span>
                        </a>

                        <a href="/about-us" className="flex flex-col items-center gap-1 text-[#102A43]! transition-colors hover:text-[#F58220]">
                            <FaInfoCircle size={25} />
                            <span className="text-[11px] font-bold text-[#102A43]">About</span>
                        </a>

                        <a href="/our-products" className="flex flex-col items-center gap-1 text-[#F58220]! transition-colors hover:text-[#F58220]">
                            <FaLayerGroup size={25} />
                            <span className="text-[11px] font-bold text-[#102A43]">Products</span>
                        </a>

                        <a
                            href="https://wa.me/918587901795"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center gap-1 text-green-500! transition-transform active:scale-90"
                        >
                            <FaWhatsapp size={30} />
                            <span className="text-[11px] font-bold text-[#102A43]!">WhatsApp</span>
                        </a>

                        <a
                            href="tel:+918587901795"
                            className="flex flex-col items-center gap-1 text-red-500! transition-transform active:scale-90"
                        >
                            <FaPhoneAlt size={25} />
                            <span className="text-[11px] font-bold text-[#102A43]!">Call</span>
                        </a>
                    </div>

                </div>
            </div>
        </>
    );
}
