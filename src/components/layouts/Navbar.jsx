
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    Menu,
    X,
    ChevronDown,
    ArrowUpRight,
    MessageCircle,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";
import { products } from "@/utils/data";
import { handleWhatsappClick } from "@/libs/track";
import { usePathname } from "next/navigation";
import Popup from "./Popup";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    {
        name: "Products",
        href: "/our-products",
        dropdown: [
            ...products,
        ],
    },
    { name: "Projects", href: "/our-projects" },
    { name: "Contact Us", href: "/contact-us" },
];

const WHATSAPP_NUMBER = "918587901795";

export default function Navbar() {
    const pathName = usePathname()
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    if (pathName.startsWith("/admin")) {
        return null;
    }

    const [mobileOpen, setMobileOpen] = useState(false);
    const [productOpen, setProductOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">

            <nav className="container-custom h-[76px] flex items-center justify-between">

                {/* LOGO */}
                <Link href="/" className="shrink-0 flex items-center gap-2">
                    <img
                        src="/logo.webp"
                        alt="Arya Insulation Pvt Ltd company logo"
                        className="h-14 w-14 object-contain"
                    />
                    <div>
                        <p className="font-bold text-lg">Arya Insulation Pvt. Ltd.</p>
                        <p className="text-xs text-gray-500">Grocery Rack Manufacturer</p>
                    </div>
                </Link>

                {/* DESKTOP NAVIGATION */}
                <div className="hidden lg:flex items-center h-full gap-8 xl:gap-10">

                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="relative h-full flex items-center group"
                        >
                            <Link
                                href={link.href}
                                className="flex items-center gap-1.5 text-[14px] font-semibold text-primary hover:text-secondary transition-colors duration-300"
                            >
                                {link.name}

                                {link.dropdown && (
                                    <ChevronDown
                                        size={14}
                                        className="transition-transform duration-300 group-hover:rotate-180"
                                    />
                                )}
                            </Link>

                            {/* DROPDOWN */}
                            {link.dropdown && (
                                <div
                                    onWheel={(e) => e.stopPropagation()}
                                    onTouchMove={(e) => e.stopPropagation()}
                                    className="absolute top-12 left-0 w-[280px] max-h-[400px] overflow-y-auto overflow-x-hidden overscroll-contain pt-2 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 scrollbar-thin"
                                >
                                    <div className="bg-white border border-gray-100 shadow-xl rounded-md overflow-hidden">

                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.slug}
                                                className="block px-5 py-4 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-secondary transition-all border-b border-gray-100 last:border-0"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}

                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                </div>

                {/* RIGHT BUTTONS */}
                <div className="hidden lg:flex items-center gap-3">

                    {/* WHATSAPP */}
                    <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 flex  items-center justify-center rounded-full border border-green-500 text-green-600! hover:bg-green-500 hover:text-white! transition-all duration-300"
                        aria-label="Chat on WhatsApp"
                    >
                        <FaWhatsapp size={20} />
                    </a>

                    {/* GET QUOTE */}
                    <button onClick={() => setIsPopupOpen(true)}
                        className="group flex items-center gap-3 bg-secondary hover:bg-primary text-white! px-5 h-11 rounded-full transition-all duration-300"
                    >
                        <span className="text-[13px] font-bold whitespace-nowrap">
                            Get A Quote
                        </span>

                        <ArrowUpRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </button>

                </div>

                {/* MOBILE TOGGLE */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="lg:hidden w-10 h-10 flex items-center justify-center text-primary"
                    aria-label="Toggle navigation"
                >
                    {mobileOpen ? <X size={25} /> : <Menu size={25} />}
                </button>
            </nav>

            {/* MOBILE MENU */}
            <div
                className={`lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl overflow-hidden transition-all duration-300 ${mobileOpen
                    ? "max-h-[600px] opacity-100 visible"
                    : "max-h-0 opacity-0 invisible"
                    }`}
            >
                <div className="container-custom py-4">

                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="border-b border-gray-100"
                        >
                            {link.dropdown ? (
                                <>
                                    <button
                                        onClick={() => setProductOpen(!productOpen)}
                                        className="w-full flex items-center justify-between py-4 text-sm font-semibold text-primary"
                                    >
                                        {link.name}

                                        <ChevronDown
                                            size={17}
                                            className={`transition-transform ${productOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    {productOpen && (
                                        <div className="pb-3 pl-4">
                                            {link.dropdown.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.slug}
                                                    onClick={() => {
                                                        setMobileOpen(false);
                                                        setProductOpen(false);
                                                    }}
                                                    className="block py-3 text-sm text-gray-500 hover:text-secondary"
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <Link
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-4 text-sm font-semibold text-primary hover:text-secondary"
                                >
                                    {link.name}
                                </Link>
                            )}
                        </div>
                    ))}

                    {/* MOBILE ACTIONS */}
                    <div className="flex gap-3 pt-5">

                        <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}`}
                            onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 border border-green-500 text-green-600! py-3 rounded-full text-sm font-bold"
                        >
                            <FaWhatsapp size={18} />
                            WhatsApp
                        </a>

                        <Link
                            href="/contact-us"
                            onClick={() => setMobileOpen(false)}
                            className="flex-1 flex items-center justify-center gap-2 bg-secondary text-white! py-3 rounded-full text-sm font-bold"
                        >
                            Get A Quote
                            <ArrowUpRight size={17} />
                        </Link>

                    </div>

                </div>
            </div>

            <Popup
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
            />
        </header>
    );
}
