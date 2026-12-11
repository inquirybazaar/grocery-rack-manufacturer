
"use client";

import React, { memo, useEffect, useRef } from "react";
import Image from "next/image";

const steps = [
    {
        number: "01",
        title: "Understanding Your Needs",
        description:
            "We understand your store size, product categories and display requirements to plan the right shelving solution.",
        tag: "PLANNING",
        media: "/how-1.webp",
        alt: "Retail rack planning and design process",
        type: "image",
        layout: "lg:col-span-1",
    },
    {
        number: "02",
        title: "Smart Rack Design",
        description:
            "From gondola racks to wall shelving, we create practical and customized layouts that maximize your retail space.",
        tag: "DESIGN & CUSTOMIZATION",
        type: "video",
        media: "/how-1.mp4",
        layout: "lg:col-span-2",
    },
    {
        number: "03",
        title: "Precision Manufacturing",
        description:
            "Our manufacturing process focuses on strong materials, precise fabrication and quality finishing for dependable racks.",
        tag: "MANUFACTURING",
        type: "video",
        media: "/how-2.mp4",
        layout: "lg:col-span-2",
    },
    {
        number: "04",
        title: "Ready for Your Store",
        description:
            "We ensure your racks are carefully prepared and delivered, helping you create an organized and customer-friendly store.",
        tag: "DELIVERY",
        type: "image",
        media: "/how-2.webp",
        alt: "Retail shelving solutions for modern stores",
        layout: "lg:col-span-1",
    },
];

const ProcessCard = memo(function ProcessCard({ step }) {
    const videoRef = useRef(null);
    const cardRef = useRef(null);

    useEffect(() => {
        if (step.type !== "video") return;

        const video = videoRef.current;
        const card = cardRef.current;

        if (!video || !card) return;

        let isVisible = false;

        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;

                if (isVisible) {
                    video.play().catch(() => { });
                } else {
                    video.pause();
                }
            },
            {
                rootMargin: "150px",
                threshold: 0.1,
            }
        );

        observer.observe(card);

        return () => {
            observer.disconnect();
            video.pause();
        };
    }, [step.type]);

    return (
        <div
            ref={cardRef}
            className={`group relative isolate min-h-[250px] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#102A43] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${step.layout} md:min-h-[350px]`}
        >
            {/* Background Media */}

            {step.type === "video" ? (
                <video
                    ref={videoRef}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={step.title}
                    className="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                >
                    <source src={step.media} type="video/mp4" />
                </video>
            ) : (
                <Image
                    src={step.media}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 66vw"
                    quality={75}
                    loading="lazy"
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
            )}

            {/* Dark Gradient Overlay */}

            <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#102A43]/40 via-[#102A43]/15 to-[#102A43]/5 transition-all duration-500 group-hover:from-[#102A43]/90" />

            {/* Top Details */}

            <div className="absolute left-2 right-2 top-2 z-20 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">

                <span className="text-sm font-bold tracking-widest text-white">
                    / {step.number}
                </span>

                <span className="rounded-full border border-white/30 bg-white/15 px-3 py-2 text-[9px] font-bold tracking-widest text-white backdrop-blur-md">
                    {step.tag}
                </span>

            </div>

            {/* Content */}

            <div className="absolute bottom-0 left-0 right-0 z-20 p-2 sm:p-7 md:p-9">

                <div className="mb-4 h-[3px] w-10 bg-[#F58220] transition-all duration-500 group-hover:w-16" />

                <h3 className="mb-3 max-w-md text-2xl font-semibold leading-tight text-white md:text-3xl">
                    {step.title}
                </h3>

                <p className="max-w-md text-sm leading-6 text-white/80">
                    {step.description}
                </p>

            </div>

            {/* Bottom Accent */}

            <div className="absolute bottom-0 left-0 z-30 h-1 w-0 bg-[#F58220] transition-all duration-500 group-hover:w-full" />

        </div>
    );
});

ProcessCard.displayName = "ProcessCard";

export default function HowWeWork() {
    return (
        <section className="relative overflow-hidden bg-[#F8FAFC] px-5 py-10 md:px-10 md:py-16">

            <div className="mx-auto max-w-[1440px]">

                {/* Header */}

                <div className="mb-10 flex flex-col justify-between gap-7 md:flex-row md:items-end">

                    <div>
                        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.25em] text-[#F58220]">
                            Our Process / 01 — 04
                        </span>

                        <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#102A43] md:text-6xl">
                            How We <span className="text-[#F58220]">Work.</span>
                        </h2>
                    </div>

                    <div className="hidden items-center gap-3 sm:flex">
                        <div className="h-px w-12 bg-[#F58220]" />

                        <span className="text-xs font-semibold uppercase tracking-widest text-[#102A43]/60">
                            Plan. Design. Manufacture. Deliver.
                        </span>
                    </div>

                </div>

                {/* Process Cards */}

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">

                    {steps.map((step) => (
                        <ProcessCard
                            key={step.number}
                            step={step}
                        />
                    ))}

                </div>

            </div>
        </section>
    );
}
