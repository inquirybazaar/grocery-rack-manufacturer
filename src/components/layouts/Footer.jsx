
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
    FaInstagram,
    FaFacebook,
    FaYoutube,
    FaWhatsapp,
    FaPhoneAlt,
    FaEnvelope,
    FaArrowRight,
    FaMapMarkerAlt,
} from "react-icons/fa";
import { products } from "@/utils/data";
import { usePathname } from "next/navigation";

const socialLinks = [
    {
        name: "Instagram",
        href: "https://www.instagram.com/aryadisplay/?igsh=MTJlaDFhaGgxeXl4eQ%3D%3D#",
        icon: FaInstagram,
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/people/Arya-Industries/61571410907364/",
        icon: FaFacebook,
    },
    {
        name: "Youtube",
        href: "https://www.youtube.com/@aryaindustry1074",
        icon: FaYoutube,
    },
];

const WHATSAPP = "https://wa.me/918587901795";
const EMAIL = "aryaindustry36@gmail.com";
const PHONE = "+918587901795";

const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    { name: "Our Products", href: "/our-products" },
    { name: "Our Projects", href: "/our-projects" },
    { name: "Contact Us", href: "/contact-us" },
    { name: "Our Articles", href: "/our-articles" },
    { name: "Sitemap", href: "/sitemap" },
];

const productsLink = [
    ...products
];

export default function Footer() {
    const pathName = usePathname()

    if (pathName.startsWith("/admin")) {
        return null;
    }
    return (
        <footer className="bg-black text-white">

            {/* TOP BANNER / CTA */}
            <div className="relative mx-auto max-w-[1440px] px-4 pt-5 md:px-8 md:pt-8">

                <div className="relative min-h-[300px] overflow-hidden rounded-xl bg-[#102A43] md:min-h-[340px]">

                    {/* Background Image */}
                    <Image
                        src="/2.webp"
                        alt="Premium supermarket grocery display racks"
                        fill
                        priority
                        className="object-cover"
                        sizes="100vw"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#fff]/50 via-[#fff]/30 to-[#fff]/20" />

                    {/* Brand and Tagline */}
                    <div className="absolute left-6 top-6 z-10 md:left-10 md:top-8">

                        <Link href="/" className="inline-block">
                            <Image
                                src="/logo.webp"
                                alt="Arya Display"
                                width={145}
                                height={65}
                                className="h-auto w-[80px] object-contain md:w-[90px]"
                            />
                        </Link>

                        <p className="w-fit text-xs font-bold bg-[#102A43] text-white! px-2 py-1 rounded-md">
                            GSTIN: 07ECEPM6891P1ZN
                        </p>

                        <p className="mt-2 max-w-[230px] text-xs font-bold leading-5 text-[#102A43]">
                            Smart shelving solutions for modern retail spaces.
                        </p>

                    </div>

                    {/* Enquiry Card */}
                    <div className="absolute bottom-5 right-5 top-5 z-10 flex w-[calc(100%-40px)] max-w-[360px] flex-col justify-center rounded-xl bg-white p-5 text-[#102A43] shadow-2xl md:bottom-auto md:right-10 md:top-1/2 md:w-[340px] md:-translate-y-1/2 md:p-7">

                        <span className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F58220]">
                            Let's Get Started
                        </span>

                        <h3 className="text-2xl font-bold leading-tight md:text-[27px]">
                            Planning Your
                            <br />
                            New Retail Store?
                        </h3>

                        <p className="mt-3 text-xs leading-5 text-[#64748B]">
                            Get the right shelving solutions for your store.
                            Connect with our team for a customized quotation.
                        </p>

                        <div className="mt-5 flex flex-col gap-3">

                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between rounded-md bg-[#F58220] px-4 py-3 text-sm font-bold text-[#102A43] transition hover:bg-[#102A43] text-white!"
                            >
                                Get a Free Quote
                                <FaArrowRight />
                            </a>

                            <a
                                href={`tel:${PHONE}`}
                                className="flex items-center justify-center gap-2 text-xs font-semibold text-[#102A43] hover:text-[#F58220]"
                            >
                                <FaPhoneAlt className="text-[#F58220]" />
                                Talk to Our Team
                            </a>

                        </div>
                    </div>

                </div>
            </div>

            {/* MAIN FOOTER */}
            <div className="mx-auto max-w-[1440px] px-6 pb-5 pt-14 md:px-10 md:pt-16">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

                    {/* COMPANY */}
                    <div className="lg:col-span-3">

                        <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F58220]">
                            Company
                        </h4>

                        <p className="max-w-[280px] text-sm leading-7 text-white/80">
                            Arya Insulation provides quality grocery and supermarket
                            shelving solutions designed to organize retail spaces
                            and improve product presentation.
                        </p>

                        <Link
                            href="/about-us"
                            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white transition hover:text-[#F58220]"
                        >
                            Know More <FaArrowRight size={11} />
                        </Link>

                    </div>

                    {/* QUICK LINKS */}
                    <div className="lg:col-span-2">

                        <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F58220]">
                            Quick Links
                        </h4>

                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/55 transition hover:pl-1 hover:text-white"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                    </div>

                    {/* PRODUCTS */}
                    <div className="lg:col-span-3">

                        <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F58220]">
                            Our Products
                        </h4>

                        <ul className="space-y-3">
                            {productsLink.slice(0, 6).map((product) => (
                                <li key={product.name}>
                                    <Link
                                        href={product.slug}
                                        className="text-sm text-white/55 transition hover:pl-1 hover:text-white"
                                    >
                                        {product.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                    </div>

                    {/* CONTACT */}
                    <div className="lg:col-span-4">

                        <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F58220]">
                            Get In Touch
                        </h4>

                        <div className="space-y-5">

                            <a
                                href={`tel:${PHONE}`}
                                className="group flex items-start gap-3"
                            >
                                <FaPhoneAlt className="mt-1 shrink-0 text-[#F58220]" />
                                <span className="text-sm text-white/80 transition group-hover:text-white">
                                    +91 85879 01795
                                </span>
                            </a>

                            <a
                                href={`mailto:${EMAIL}`}
                                className="group flex items-start gap-3"
                            >
                                <FaEnvelope className="mt-1 shrink-0 text-[#F58220]" />
                                <span className="break-all text-sm text-white/80 transition group-hover:text-white">
                                    {EMAIL}
                                </span>
                            </a>

                            <a
                                href={WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-start gap-3"
                            >
                                <FaWhatsapp className="mt-1 shrink-0 text-[#F58220]" />
                                <span className="text-sm text-white/80 transition group-hover:text-white">
                                    Chat with us on WhatsApp
                                </span>
                            </a>

                            <div className="flex items-start gap-3">
                                <FaMapMarkerAlt className="mt-1 shrink-0 text-[#F58220]" />
                                <span className="text-sm leading-6 text-white/80">
                                    Contact us for our office and factory location.
                                </span>
                            </div>

                        </div>

                        {/* Social Links */}
                        <div className="mt-7 flex items-center gap-3">

                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition duration-300 hover:border-[#F58220] hover:bg-[#F58220] hover:text-[#102A43]"
                                    >
                                        <Icon size={15} />
                                    </a>
                                );
                            })}

                        </div>

                    </div>

                </div>

                {/* BOTTOM BAR */}
                <div className="mt-8 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-5 md:flex-row">

                    {/* Logo */}
                    <Link href="/" className="shrink-0">
                        <Image
                            src="/logo.webp"
                            alt="Arya Display"
                            width={90}
                            height={20}
                            className="h-auto w-[60px] object-contain"
                        />
                    </Link>

                    {/* Copyright */}
                    <p className="text-center text-xs text-white/80">
                        Website Designed By <a href="https://inquirybazaar.com/" target="_blank" rel="noopener noreferrer" className="text-[#F58220]! hover:underline!">Inquiry Bazaar Pvt. Ltd.</a> B2B Marketplace
                    </p>

                    {/* Bottom Socials */}
                    <div className="flex items-center gap-2">
                        {socialLinks.map((social) => {
                            const Icon = social.icon;

                            return (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-[#F58220] hover:text-[#102A43]"
                                >
                                    <Icon size={14} />
                                </a>
                            );
                        })}
                    </div>

                </div>

            </div>
        </footer>
    );
}
