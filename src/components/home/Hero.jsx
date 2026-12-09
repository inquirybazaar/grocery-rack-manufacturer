
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
    {
        bgImg: "/hero-1.webp",
        label: "ARYA INSULATION PVT. LTD.",
        line1: "Transform Your Store",
        line2: "With Smart Racks.",
    },
    {
        bgImg: "/hero-2.webp",
        label: "SMART RETAIL DISPLAY SOLUTIONS",
        line1: "Redefining Spaces.",
        line2: "Organizing Retail.",
    },
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [typedLine1, setTypedLine1] = useState("");
    const [typedLine2, setTypedLine2] = useState("");

    const slide = slides[currentSlide];

    // Auto slide with proper cleanup
    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 8000);

        return () => clearTimeout(timer);
    }, [currentSlide]);

    // Typing animation
    useEffect(() => {
        let firstIndex = 0;
        let secondIndex = 0;
        let secondTimer;
        let firstTimer;

        setTypedLine1("");
        setTypedLine2("");

        firstTimer = setInterval(() => {
            firstIndex++;

            setTypedLine1(slide.line1.slice(0, firstIndex));

            if (firstIndex >= slide.line1.length) {
                clearInterval(firstTimer);

                secondTimer = setInterval(() => {
                    secondIndex++;

                    setTypedLine2(slide.line2.slice(0, secondIndex));

                    if (secondIndex >= slide.line2.length) {
                        clearInterval(secondTimer);
                    }
                }, 65);
            }
        }, 65);

        return () => {
            clearInterval(firstTimer);
            clearInterval(secondTimer);
        };
    }, [currentSlide]);

    return (
        <section className="relative h-[60vh] lg:h-[85vh] min-h-[450px] flex items-center justify-center overflow-hidden">

            {/* Optimized Background Image */}
            {slides.map((item, index) => (
                <div
                    key={item.bgImg}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                        currentSlide === index
                            ? "opacity-100"
                            : "opacity-0"
                    }`}
                    aria-hidden="true"
                >
                    <Image
                        src={item.bgImg}
                        alt=""
                        fill
                        priority={index === 0}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        sizes="100vw"
                        quality={75}
                        className={`object-cover ${
                            currentSlide === index
                                ? "animate-hero-zoom"
                                : ""
                        }`}
                    />
                </div>
            ))}

            {/* Overlay */}
            <div className="absolute inset-0 bg-[#102A43]/45" />

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-5 text-center text-white">

                <p className="text-sm md:text-lg font-bold tracking-[4px] text-[#F58220] mb-6">
                    {slide.label}
                </p>

                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight min-h-[130px] md:min-h-[180px]">
                    <span className="block">
                        {typedLine1}
                        {typedLine1.length < slide.line1.length && (
                            <span className="text-[#F58220] animate-pulse">|</span>
                        )}
                    </span>

                    <span className="block text-[#F58220]">
                        {typedLine2}
                        {typedLine1.length === slide.line1.length &&
                            typedLine2.length < slide.line2.length && (
                                <span className="animate-pulse">|</span>
                            )}
                    </span>
                </h1>

                <div className="flex mt-20 flex-wrap justify-center gap-4">

                    <a
                        href="/our-products"
                        className="bg-[#F58220] hover:bg-white hover:text-[#102A43]! text-white px-5 sm:px-8 py-4 rounded-full font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        Explore Products
                    </a>

                    <a
                        href="/contact-us"
                        className="border border-white hover:bg-white hover:text-[#102A43]! px-5 sm:px-8 py-4 rounded-full font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        Get A Quote
                    </a>

                </div>

                {/* Slide Indicators */}
                <div className="flex justify-center gap-3 mt-12">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`h-2 rounded-full transition-all duration-300 ${
                                currentSlide === index
                                    ? "w-10 bg-[#F58220]"
                                    : "w-3 bg-white/50"
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={
                                currentSlide === index ? "true" : undefined
                            }
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}
