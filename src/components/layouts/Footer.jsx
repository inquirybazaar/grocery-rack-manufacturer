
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
import { handleCallClick, handleWhatsappClick } from "@/libs/track";

const WHATSAPP = "https://wa.me/918587901795";
const EMAIL = "aryaindustry36@gmail.com";
const PHONE = "+918587901795";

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

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Our Products", href: "/our-products" },
  { name: "Our Projects", href: "/our-projects" },
  { name: "Contact Us", href: "/contact-us" },
  { name: "Our Articles", href: "/our-articles" },
  { name: "Sitemap", href: "/sitemap" },
];

const contactLinks = [
  {
    href: `tel:${PHONE}`,
    icon: FaPhoneAlt,
    content: "+91 85879 01795",
  },
  {
    href: `mailto:${EMAIL}`,
    icon: FaEnvelope,
    content: EMAIL,
    breakAll: true,
  },
  {
    href: WHATSAPP,
    icon: FaWhatsapp,
    content: "Chat with us on WhatsApp",
    external: true,
  },
];

function SocialLinks({ bottom = false }) {
  return (
    <div className={`flex items-center ${bottom ? "gap-2" : "gap-3"}`}>
      {socialLinks.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className={
            bottom
              ? "flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-[#F58220] hover:text-[#102A43]"
              : "flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition duration-300 hover:border-[#F58220] hover:bg-[#F58220] hover:text-[#102A43]"
          }
        >
          <Icon size={bottom ? 14 : 15} />
        </a>
      ))}
    </div>
  );
}

function FooterCTA() {
  return (
    <div className="relative mx-auto max-w-[1440px] px-4 pt-5 md:px-8 md:pt-8">
      <div className="relative min-h-[300px] overflow-hidden rounded-xl bg-[#102A43] md:min-h-[340px]">
        <Image
          src="/2.webp"
          alt="Premium supermarket grocery display racks"
          fill
          priority={false}
          sizes="(max-width: 768px) 100vw, 1440px"
          className="object-cover"
        />

        {/* Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#fff]/50 via-[#fff]/30 to-[#fff]/20"
        />

        {/* Brand and Tagline */}
        <div className="absolute left-6 top-6 z-10 md:left-10 md:top-8">
          <Link href="/" className="inline-block">
            <Image
              src="/logo.webp"
              alt="Arya Insulation Pvt Ltd company logo"
              width={145}
              height={65}
              sizes="(max-width: 768px) 80px, 90px"
              className="h-auto w-[80px] object-contain md:w-[90px]"
            />
          </Link>

          <p className="w-fit rounded-md bg-[#102A43] px-2 py-1 text-xs font-bold text-white!">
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
              onClick={() => handleWhatsappClick({ source: "Website Navbar" })}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-md bg-[#F58220] px-4 py-3 text-sm font-bold text-[#102A43] transition hover:bg-[#102A43] text-white!"
            >
              Get a Free Quote
              <FaArrowRight />
            </a>

            <a
              href={`tel:${PHONE}`}
              onClick={() => handleCallClick({ source: "Website Navbar" })}
              className="flex items-center justify-center gap-2 text-xs font-semibold text-[#102A43] hover:text-[#F58220]"
            >
              <FaPhoneAlt className="text-[#F58220]" />
              Talk to Our Team
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-black text-white">
      <FooterCTA />

      {/* Main Footer */}
      <div className="mx-auto max-w-[1440px] px-6 pb-5 pt-14 md:px-10 md:pt-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* Company */}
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

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F58220]">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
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

          {/* Products */}
          <div className="lg:col-span-3">
            <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F58220]">
              Our Products
            </h4>

            <ul className="space-y-3">
              {products.slice(0, 6).map((product) => (
                <li key={product.slug}>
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

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-[#F58220]">
              Get In Touch
            </h4>

            <div className="space-y-5">
              {contactLinks.map(
                ({ href, icon: Icon, content, breakAll, external }) => (
                  <a
                    key={href}
                    href={href}
                    onClick={href === WHATSAPP
                      ? () => handleWhatsappClick({ source: "Website Navbar" })
                      : href.startsWith("tel:")
                        ? () => handleCallClick({ source: "Website Navbar" })
                        : undefined}
                    {...(external
                      ? {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        }
                      : {})}
                    className="group flex items-start gap-3"
                  >
                    <Icon className="mt-1 shrink-0 text-[#F58220]" />

                    <span
                      className={`text-sm text-white/80 transition group-hover:text-white ${
                        breakAll ? "break-all" : ""
                      }`}
                    >
                      {content}
                    </span>
                  </a>
                )
              )}

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-[#F58220]" />

                <span className="text-sm leading-6 text-white/80">
                  Contact us for our office and factory location.
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-7">
              <SocialLinks />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-5 md:flex-row">

          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/logo.webp"
              alt="Arya Insulation Pvt Ltd company logo"
              width={90}
              height={20}
              sizes="60px"
              className="h-auto w-[60px] object-contain"
            />
          </Link>

          {/* Copyright */}
          <p className="text-center text-xs text-white/80">
            Website Designed By{" "}
            <a
              href="https://inquirybazaar.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F58220]! hover:underline!"
            >
              Inquiry Bazaar Pvt. Ltd.
            </a>{" "}
            B2B Marketplace
          </p>

          {/* Bottom Socials */}
          <SocialLinks bottom />
        </div>
      </div>
    </footer>
  );
}
