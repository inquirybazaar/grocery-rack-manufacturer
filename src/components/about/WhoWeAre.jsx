
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Popup from "../layouts/Popup";

const cards = [
    {
        id: 1,
        type: "experience",
        years: "15+",
        label: "Years of Experience",
        image: "/products/7.webp",
        alt: "Blue and white double-sided grocery gondola rack with multiple display shelves",
    },
    {
        id: 2,
        type: "image",
        image: "/about-1.webp",
        alt: "Arya Insulation retail rack manufacturing and company overview image",
    },
    {
        id: 3,
        type: "imageText",
        image: "/categories/1.webp",
        imageAlt: "Modern supermarket interior with central gondola racks and wall-mounted grocery shelving",
        eyebrow: "OUR EXPERTISE",
        title: "Built for Strength. Designed for Retail.",
    },
    {
        id: 4,
        type: "image",
        image: "/categories/2.webp",
        imageAlt: "Modern retail store interior with wall-mounted and central grocery display shelving",
        alt: "Modern supermarket interior",
    },
    {
        id: 5,
        type: "imageText",
        image: "/categories/5.webp",
        imageAlt: "Supermarket produce section with fruit and vegetable display racks and grocery shelving",
        eyebrow: "SMART SOLUTIONS",
        title: "Making Every Retail Space Count.",
    },
    {
        id: 6,
        type: "text",
        eyebrow: "WHO WE ARE",
        title: "The Journey of Retail Excellence",
        description:
            "At Arya Display, we specialize in manufacturing quality grocery and supermarket racks. From smart designs to dependable manufacturing, we create shelving solutions that help businesses organize, display and grow.",
    },
    {
        id: 7,
        type: "image",
        image: "/categories/9.webp",
        alt: "Retail shop shelving displaying stationery, toys, gifts and assorted merchandise",
    },
    {
        id: 8,
        type: "imageText",
        image: "/categories/6.webp",
        imageAlt: "Supermarket interior with grocery aisles, product shelves and refrigerated display cases",
        eyebrow: "OUR COMMITMENT",
        title: "Quality in Every Detail.",
    },
];

function BentoCard({ card }) {
    return (
        <div
            className={`group relative isolate min-h-[170px] overflow-hidden rounded-[18px] ${card.id === 4 || card.id === 6
                ? "md:col-span-2"
                : "md:col-span-1"
                } ${card.type === "experience"
                    ? "bg-[#DDF3E6]"
                    : card.type === "text"
                        ? "bg-[#F7DCEB]"
                        : "bg-[#102A43]"
                }`}
        >

            {/* CARD 1 - EXPERIENCE */}
            {card.type === "experience" && (
                <>
                    <div className="absolute inset-0 bg-gradient-to-br from-[#DDF3E6] to-[#BDE5D1]" />

                    <div className="absolute inset-0 flex items-center justify-end">
                        <Image
                            src={card.image}
                            alt="Arya Display grocery rack"
                            width={230}
                            height={230}
                            className="w-40 h-48 sm:h-[75%] sm:w-[60%] object-contain transition-transform duration-700 group-hover:scale-110"
                        />
                    </div>

                    <div className="absolute bottom-5 left-5 z-10">
                        <p className="text-[11px] font-medium text-[#102A43]/70">
                            {card.label}
                        </p>
                        <h3 className="mt-1 text-3xl font-bold text-[#102A43] md:text-4xl">
                            {card.years}
                        </h3>
                    </div>
                </>
            )}

            {/* CARD 2 - IMAGE ONLY */}
            {card.type === "image" && card.id === 2 && (
                <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 20vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
            )}

            {/* CARD 3 - IMAGE WITH TEXT */}
            {card.type === "imageText" && card.id === 3 && (
                <>
                    <Image
                        src={card.image}
                        alt={card?.imageAlt || card.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 20vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/90 via-[#102A43]/35 to-transparent" />

                    <div className="absolute bottom-5 left-5 right-5 z-10">
                        <span className="text-[9px] font-bold tracking-[0.2em] text-[#FFAB62]">
                            {card.eyebrow}
                        </span>
                        <h3 className="mt-1 text-lg font-semibold leading-tight text-white">
                            {card.title}
                        </h3>
                    </div>
                </>
            )}

            {/* CARD 4 - IMAGE ONLY */}
            {card.type === "image" && card.id === 4 && (
                <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
            )}

            {/* CARD 5 - IMAGE WITH TEXT */}
            {card.type === "imageText" && card.id === 5 && (
                <>
                    <Image
                        src={card.image}
                        alt={card?.imageAlt || card.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 20vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/90 via-[#102A43]/35 to-transparent" />

                    <div className="absolute bottom-5 left-5 right-5 z-10">
                        <span className="text-[9px] font-bold tracking-[0.2em] text-[#FFAB62]">
                            {card.eyebrow}
                        </span>
                        <h3 className="mt-1 text-lg font-semibold leading-tight text-white">
                            {card.title}
                        </h3>
                    </div>
                </>
            )}

            {/* CARD 6 - TEXT ONLY */}
            {card.type === "text" && (
                <div className="flex h-full min-h-[170px] flex-col justify-center p-6 md:p-7">
                    <span className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#DF6B0C]">
                        {card.eyebrow}
                    </span>

                    <h3 className="max-w-md text-xl font-semibold leading-snug text-[#102A43] md:text-2xl">
                        {card.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-xs leading-6 text-[#475569] md:text-sm">
                        {card.description}
                    </p>
                </div>
            )}

            {/* CARD 7 - IMAGE ONLY */}
            {card.type === "image" && card.id === 7 && (
                <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 20vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
            )}

            {/* CARD 8 - IMAGE WITH TEXT */}
            {card.type === "imageText" && card.id === 8 && (
                <>
                    <Image
                        src={card.image}
                        alt={card?.imageAlt || card.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 20vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/90 via-[#102A43]/35 to-transparent" />

                    <div className="absolute bottom-5 left-5 right-5 z-10">
                        <span className="text-[9px] font-bold tracking-[0.2em] text-[#FFAB62]">
                            {card.eyebrow}
                        </span>
                        <h3 className="mt-1 text-lg font-semibold leading-tight text-white">
                            {card.title}
                        </h3>
                    </div>
                </>
            )}

        </div>
    );
}

export default function WhoWeAre() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    return (
        <section className="bg-[#F8FAFC] px-3 py-10 md:px-10 md:py-16">
            <div className="mx-auto max-w-[1440px]">
                {/* Heading */}
                <div className="mb-10 text-center">

                    <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.25em] text-[#F58220]">
                        Get to Know Us
                    </span>

                    <h1 className="text-3xl font-semibold tracking-tight text-[#102A43] md:text-5xl">
                        Transforming Retail Spaces
                        <br className="hidden md:block" />
                        <span className="text-[#F58220]">
                            with Smarter Display Solutions.
                        </span>
                    </h1>

                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:grid-cols-5 md:gap-3">

                    {cards.map((card) => (
                        <BentoCard key={card.id} card={card} />
                    ))}

                </div>

                {/* Bottom CTA */}
                <div className="mt-9 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:flex-row md:px-8">

                    <div>
                        <h3 className="text-lg font-semibold text-[#102A43]">
                            Planning your next retail space?
                        </h3>
                        <p className="mt-1 text-sm text-[#64748B]">
                            Let's create a smarter shelving solution together.
                        </p>
                    </div>

                    <button
                        onClick={() => setIsPopupOpen(true)}
                        className="inline-flex items-center gap-3 rounded-full bg-[#102A43] px-6 py-3 text-sm font-semibold text-white! transition hover:bg-[#F58220] hover:text-[#102A43]"
                    >
                        Get in Touch
                        <ArrowUpRight size={17} />
                    </button>

                </div>
            </div>

            <Popup
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
            />
        </section>
    );
}
