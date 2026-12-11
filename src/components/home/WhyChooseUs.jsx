
"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const reasons = [
    {
        title: "Premium Quality",
        description:
            "We manufacture high-quality retail display racks using durable materials and precision engineering to ensure long-lasting performance.",
        image: "/categories/11.webp",
        imageAlt: "Blue double-sided grocery rack displaying packaged food, grains, spices and household products",
        color: "bg-[#EAF0F5]",
    },
    {
        title: "Custom Rack Solutions",
        description:
            "Every retail space is different. We provide customized rack designs according to your store layout, product requirements and available space.",
        image: "/categories/15.webp",
        imageAlt: "Fresh fruit and vegetable display rack with black produce baskets and green shelf edges",
        color: "bg-[#FFF0E3]",
    },
    {
        title: "Smart Space Utilization",
        description:
            "Our innovative shelving systems help maximize storage capacity, improve product visibility and create organized shopping environments.",
        image: "/categories/13.webp",
        imageAlt: "Grocery wall rack displaying packaged food, beverages, toiletries and household products",
        color: "bg-[#EEF2ED]",
    },
    {
        title: "Trusted Manufacturing",
        description:
            "From design and manufacturing to final delivery, we focus on quality, reliability and customer satisfaction at every stage.",
        image: "/categories/14.webp",
        imageAlt: "Retail pharmacy shelving displaying medicines, first aid, healthcare and personal care products",
        color: "bg-[#F2EDF5]",
    },
];

export default function WhyChooseUs() {
    const [active, setActive] = useState(0);
    const shouldReduceMotion = useReducedMotion();

    const handleActive = useCallback((index) => {
        setActive(index);
    }, []);

    const animationTransition = shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.4, ease: [0.22, 1, 0.36, 1] };

    return (
        <section className="w-full bg-white py-10 md:py-16 overflow-hidden">
            <div className="mx-auto max-w-[1400px] px-5 md:px-10">

                {/* Header */}
                <div className="mb-8 flex items-end justify-between gap-5">
                    <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#F58220]">
                            Why Choose Arya
                        </p>

                        <h2 className="text-2xl font-bold uppercase leading-[1.1] tracking-tight text-[#102A43] md:text-5xl">
                            The Right Racks
                            <br />
                            For{" "}
                            <span className="text-[#F58220]">
                                Better Retail.
                            </span>
                        </h2>
                    </div>

                    <Link
                        href="/about-us"
                        className="group hidden items-center gap-2 text-xs font-bold uppercase text-[#102A43] sm:flex"
                    >
                        Read More

                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F3F5] transition group-hover:bg-[#F58220] group-hover:text-white">
                            <ArrowUpRight size={15} />
                        </span>
                    </Link>
                </div>

                {/* DESKTOP + TABLET */}
                <div
                    id="why-choose"
                    className="hidden md:flex flex-row gap-3 h-[260px] lg:h-[280px]"
                >
                    {reasons.map((reason, index) => {
                        const isActive = active === index;

                        return (
                            <motion.div
                                key={reason.title}
                                onMouseEnter={() => handleActive(index)}
                                onFocus={() => handleActive(index)}
                                onClick={() => handleActive(index)}
                                animate={{
                                    flex: isActive ? 2.2 : 1,
                                }}
                                transition={animationTransition}
                                className={`group relative flex min-w-0 cursor-pointer overflow-hidden rounded-2xl p-3 md:p-4 lg:p-5 ${reason.color}`}
                            >
                                {/* Content */}
                                <div
                                    className={`relative z-10 flex min-w-0 flex-col ${isActive
                                        ? "flex-1"
                                        : "h-full w-full items-center justify-center text-center"
                                        }`}
                                >
                                    {isActive ? (
                                        <>
                                            <h3 className="max-w-[190px] text-sm font-bold leading-tight text-[#102A43] lg:text-lg">
                                                {reason.title}
                                            </h3>

                                            <motion.p
                                                key={reason.title}
                                                initial={
                                                    shouldReduceMotion
                                                        ? false
                                                        : { opacity: 0, y: 12 }
                                                }
                                                animate={{
                                                    opacity: 1,
                                                    y: 0,
                                                }}
                                                transition={{
                                                    duration: shouldReduceMotion ? 0 : 0.3,
                                                }}
                                                className="mt-3 max-w-[210px] text-[10px] leading-[1.7] text-gray-600 lg:text-sm"
                                            >
                                                {reason.description}
                                            </motion.p>

                                            <Link
                                                href="/about-us"
                                                onClick={(e) => e.stopPropagation()}
                                                className="mt-auto flex items-center gap-2 pt-2"
                                            >
                                                <span className="text-[11px] font-semibold text-[#102A43] lg:text-xs">
                                                    Read More
                                                </span>

                                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F58220] text-white">
                                                    <ArrowUpRight size={14} />
                                                </span>
                                            </Link>
                                        </>
                                    ) : (
                                        <>
                                            {/* Background Number */}
                                            <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[90px] font-black text-[#102A43]/[0.045] select-none lg:text-[130px]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            {/* Center Content */}
                                            <div className="relative z-10 flex flex-col items-center justify-center">
                                                <span className="mb-3 text-[9px] font-bold tracking-[2px] text-[#F58220] lg:text-[10px]">
                                                    WHY ARYA
                                                </span>

                                                <h3 className="max-w-[160px] text-center text-sm font-bold leading-tight text-[#102A43] lg:text-xl">
                                                    {reason.title}
                                                </h3>

                                                <div className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#102A43] lg:text-[12px]">
                                                    Explore More

                                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#F58220] transition-all duration-300 group-hover:bg-[#F58220] group-hover:text-white">
                                                        <ArrowUpRight size={13} />
                                                    </span>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>

                                {/* Active Image */}
                                <AnimatePresence initial={false}>
                                    {isActive && (
                                        <motion.div
                                            initial={
                                                shouldReduceMotion
                                                    ? false
                                                    : {
                                                        opacity: 0,
                                                        scale: 0.9,
                                                        x: 20,
                                                    }
                                            }
                                            animate={{
                                                opacity: 1,
                                                scale: 1,
                                                x: 0,
                                            }}
                                            exit={{
                                                opacity: 0,
                                                scale: 0.95,
                                                x: 15,
                                            }}
                                            transition={animationTransition}
                                            className="relative ml-2 w-[40%] min-w-0 rounded-xl lg:w-[44%]"
                                        >
                                            <Image
                                                src={reason.image}
                                                alt={reason.title}
                                                fill
                                                sizes="(max-width: 1023px) 40vw, 300px"
                                                quality={75}
                                                loading="lazy"
                                                className="object-contain transition-transform duration-700 group-hover:scale-105"
                                            />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {/* MOBILE - NORMAL CARDS */}
                <div className="flex flex-col gap-4 md:hidden">
                    {reasons.map((reason, index) => (
                        <div
                            key={reason.title}
                            className={`relative flex min-h-[160px] items-center gap-3 overflow-hidden rounded-2xl p-4 ${reason.color}`}
                        >
                            {/* Background Number */}
                            <span className="pointer-events-none absolute -bottom-5 left-2 text-[100px] font-black text-[#102A43]/[0.045]">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            {/* Text */}
                            <div className="relative z-10 flex flex-1 flex-col">
                                <span className="mb-2 text-[9px] font-bold tracking-[2px] text-[#F58220]">
                                    WHY ARYA
                                </span>

                                <h3 className="text-base font-bold leading-tight text-[#102A43]">
                                    {reason.title}
                                </h3>

                                <p className="mt-2 text-[10px] leading-[1.7] text-gray-600">
                                    {reason.description}
                                </p>

                                <Link
                                    href="/about-us"
                                    className="mt-3 flex items-center gap-2"
                                >
                                    <span className="text-[11px] font-semibold text-[#102A43]">
                                        Read More
                                    </span>

                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F58220] text-white">
                                        <ArrowUpRight size={13} />
                                    </span>
                                </Link>
                            </div>

                            {/* Image */}
                            <div className="relative z-10 h-[110px] w-[105px] shrink-0">
                                <Image
                                    src={reason.image}
                                    alt={reason.title}
                                    fill
                                    sizes="105px"
                                    quality={75}
                                    loading="lazy"
                                    className="object-contain"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile Read More */}
                <div className="mt-5 flex justify-end sm:hidden">
                    <Link
                        href="/about-us"
                        className="flex items-center gap-2 text-[10px] font-bold uppercase text-[#102A43]"
                    >
                        Read More
                        <ArrowUpRight size={15} />
                    </Link>
                </div>

            </div>
        </section>
    );
}
