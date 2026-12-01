
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const reasons = [
    {
        title: "Premium Quality",
        description:
            "We manufacture high-quality retail display racks using durable materials and precision engineering to ensure long-lasting performance.",
        image: "/categories/11.webp",
        color: "bg-[#EAF0F5]",
    },
    {
        title: "Custom Rack Solutions",
        description:
            "Every retail space is different. We provide customized rack designs according to your store layout, product requirements and available space.",
        image: "/categories/15.webp",
        color: "bg-[#FFF0E3]",
    },
    {
        title: "Smart Space Utilization",
        description:
            "Our innovative shelving systems help maximize storage capacity, improve product visibility and create organized shopping environments.",
        image: "/categories/13.webp",
        color: "bg-[#EEF2ED]",
    },
    {
        title: "Trusted Manufacturing",
        description:
            "From design and manufacturing to final delivery, we focus on quality, reliability and customer satisfaction at every stage.",
        image: "/categories/14.webp",
        color: "bg-[#F2EDF5]",
    },
];

export default function WhyChooseUs() {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % reasons.length);
        }, 3500);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="w-full bg-white py-16 overflow-hidden">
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

                    <a
                        href="/about-us"
                        className="group hidden items-center gap-2 text-xs font-bold uppercase text-[#102A43] sm:flex"
                    >
                        Read More

                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F3F5] transition group-hover:bg-[#F58220] group-hover:text-white">
                            <ArrowUpRight size={15} />
                        </span>
                    </a>

                </div>

                {/* Why Choose Cards */}
                <div id="why-choose"
                    className="flex flex-col gap-3 md:h-[245px] md:flex-row"
                >
                    {reasons.map((reason, index) => {
                        const isActive = active === index;

                        return (
                            <motion.div
                                key={reason.title}
                                layout
                                onMouseEnter={() => setActive(index)}
                                onClick={() => setActive(index)}
                                animate={{
                                    flex: isActive ? 2.2 : 1,
                                }}
                                transition={{
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className={`group relative flex min-h-[180px] cursor-pointer overflow-hidden rounded-2xl p-5 md:min-h-0 ${reason.color}`}
                            >

                                {/* Content */}
                                <div
                                    className={`relative z-10 flex min-w-0 flex-col ${isActive
                                        ? "flex-1"
                                        : "w-full h-full items-center justify-center text-center"
                                        }`}
                                >
                                    {isActive ? (
                                        <>
                                            <h3 className="max-w-[190px] text-base font-bold leading-tight text-[#102A43] md:text-lg">
                                                {reason.title}
                                            </h3>

                                            <AnimatePresence mode="wait">
                                                <motion.p
                                                    key={reason.title}
                                                    initial={{ opacity: 0, y: 12 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 5 }}
                                                    transition={{ duration: 0.35 }}
                                                    className="mt-3 max-w-[210px] text-[11px] leading-[1.8] text-gray-600 md:text-sm"
                                                >
                                                    {reason.description}
                                                </motion.p>
                                            </AnimatePresence>

                                            <Link href="/about-us" className="mt-auto flex items-center gap-2">
                                                <span className="text-[12px] font-semibold text-[#102A43]">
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
                                            <span className="absolute inset-0 flex items-center justify-center text-[110px] md:text-[130px] font-black text-[#102A43]/[0.045] select-none pointer-events-none">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            {/* Center Content */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.4 }}
                                                className="relative z-10 flex flex-col items-center justify-center"
                                            >
                                                <span className="mb-3 text-[10px] font-bold tracking-[3px] text-[#F58220]">
                                                    WHY ARYA
                                                </span>

                                                <h3 className="max-w-[190px] text-lg md:text-xl font-bold leading-tight text-[#102A43]">
                                                    {reason.title}
                                                </h3>

                                                <div className="mt-4 flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#102A43]">
                                                    Explore More

                                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#F58220] group-hover:bg-[#F58220] group-hover:text-white transition-all duration-300">
                                                        <ArrowUpRight size={13} />
                                                    </span>
                                                </div>
                                            </motion.div>
                                        </>
                                    )}
                                </div>

                                {/* Active Card Image */}
                                <AnimatePresence>
                                    {isActive && (
                                        <motion.div
                                            initial={{
                                                opacity: 0,
                                                scale: 0.9,
                                                x: 20,
                                            }}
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
                                            transition={{
                                                duration: 0.5,
                                            }}
                                            className="relative ml-2 hidden w-[44%] rounded-xl md:block"
                                        >
                                            <img
                                                src={reason.image}
                                                alt={reason.title}
                                                className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                                            />
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Mobile Image */}
                                <div className="absolute right-4 top-4 h-20 w-20 overflow-hidden rounded-lg md:hidden">
                                    <img
                                        src={reason.image}
                                        alt={reason.title}
                                        className="h-full w-full object-contain"
                                    />
                                </div>

                            </motion.div>
                        );
                    })}
                </div>

                {/* Mobile Read More */}
                <div className="mt-5 flex justify-end sm:hidden">
                    <a
                        href="/about-us"
                        className="flex items-center gap-2 text-[10px] font-bold uppercase text-[#102A43]"
                    >
                        Read More
                        <ArrowUpRight size={15} />
                    </a>
                </div>

            </div>
        </section>
    );
}
