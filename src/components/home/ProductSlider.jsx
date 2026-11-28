
"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
} from "lucide-react";

import "swiper/css";

const products = [
    {
        id: 1,
        name: "Grocery Display Racks",
        description: "Smart shelving solutions for organized grocery product displays.",
        image: "/products/2.webp",
        href: "/products/grocery-racks",
    },
    {
        id: 2,
        name: "Supermarket Gondola Racks",
        description: "Versatile double-sided shelving designed for modern supermarkets.",
        image: "/products/3.webp",
        href: "/products/gondola-racks",
    },
    {
        id: 3,
        name: "Wall Mounted Racks",
        description: "Space-saving wall shelving for efficient retail product presentation.",
        image: "/products/5.webp",
        href: "/products/wall-mounted-racks",
    },
    {
        id: 4,
        name: "Heavy Duty Racks",
        description: "Strong metal shelving solutions for demanding storage requirements.",
        image: "/products/6.webp",
        href: "/products/heavy-duty-racks",
    },
    {
        id: 5,
        name: "Checkout Counters",
        description: "Functional retail counters designed for smooth checkout experiences.",
        image: "/products/9.webp",
        href: "/products/checkout-counters",
    },
    {
        id: 6,
        name: "Supermarket Wall Racks",
        description: "Modern wall shelving systems for organized retail environments.",
        image: "/products/10.webp",
        href: "/products/wall-mounted-racks",
    },
    {
        id: 7,
        name: "Retail Display Racks",
        description: "Practical display solutions for attractive product presentation.",
        image: "/products/11.webp",
        href: "/products/grocery-racks",
    },
    {
        id: 8,
        name: "Storage Racks",
        description: "Durable metal storage systems for organized inventory management.",
        image: "/products/14.webp",
        href: "/products/heavy-duty-racks",
    },
    {
        id: 9,
        name: "Double Sided Racks",
        description: "Space-efficient shelving for high-capacity supermarket displays.",
        image: "/products/18.webp",
        href: "/products/gondola-racks",
    },
    {
        id: 10,
        name: "Retail Checkout Counters",
        description: "Professional checkout solutions for modern grocery stores.",
        image: "/products/23.webp",
        href: "/products/checkout-counters",
    },
];

export default function ProductSlider() {
    const [swiperInstance, setSwiperInstance] = useState(null);

    // Apply scale and opacity based on actual slide position
    const updateCardPositions = useCallback((swiper) => {
        if (!swiper || swiper.destroyed) return;

        swiper.slides.forEach((slide) => {
            const distance = Math.abs(slide.progress);
            const card = slide.querySelector(".arya-product-card");

            if (!card) return;

            let scale = 0.65;
            let opacity = 0.3;
            let zIndex = 1;
            let brightness = 0.88;

            if (distance < 0.5) {
                scale = 1;
                opacity = 1;
                zIndex = 30;
                brightness = 1;
            } else if (distance < 1.5) {
                scale = 0.88;
                opacity = 0.95;
                zIndex = 20;
                brightness = 0.98;
            } else if (distance < 2.5) {
                scale = 0.76;
                opacity = 0.75;
                zIndex = 10;
                brightness = 0.95;
            }

            slide.style.zIndex = zIndex;
            card.style.transform = `scale(${scale})`;
            card.style.opacity = opacity;
            card.style.filter = `brightness(${brightness})`;
        });
    }, []);

    const handleSlideChange = (swiper) => {
        updateCardPositions(swiper);
    };

    return (
        <section className="relative overflow-hidden bg-[#F8FAFC] pt-10 md:pt-15">

            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-40 top-10 h-[400px] w-[400px] rounded-full bg-[#F58220]/[0.07] blur-[120px]" />

            <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#102A43]/[0.06] blur-[120px]" />

            {/* Heading */}
            <div className="relative z-10 mx-auto mb-8 max-w-[1440px] px-5 text-center">

                <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.25em] text-[#F58220]">
                    Explore Our Products
                </span>

                <h2 className="text-3xl font-semibold tracking-tight text-[#102A43] md:text-5xl">
                    Smart Racks for{" "}
                    <span className="text-[#F58220]">
                        Smarter Retail.
                    </span>
                </h2>

                {/* <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#64748B]">
                    Discover our range of quality shelving and display
                    solutions designed for modern retail spaces.
                </p> */}

            </div>

            {/* Slider Viewport - IMPORTANT: Controls visible card count */}
            <div className="arya-slider-viewport relative z-10 mx-auto w-full max-w-[1400px] overflow-hidden px-0">

                <Swiper
                    modules={[Autoplay]}
                    onSwiper={(swiper) => {
                        setSwiperInstance(swiper);

                        requestAnimationFrame(() => {
                            updateCardPositions(swiper);
                        });
                    }}
                    onProgress={updateCardPositions}
                    onSetTranslate={updateCardPositions}
                    onSlideChange={handleSlideChange}
                    centeredSlides={true}
                    slidesPerView="auto"
                    spaceBetween={-80}
                    grabCursor={true}
                    loop={true}
                    loopAdditionalSlides={5}
                    speed={850}
                    watchSlidesProgress={true}
                    autoplay={{
                        delay: 3200,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    className="arya-product-slider !overflow-visible"
                    breakpoints={{
                        0: {
                            spaceBetween: -25,
                        },
                        640: {
                            spaceBetween: -45,
                        },
                        1024: {
                            spaceBetween: -70,
                        },
                        1280: {
                            spaceBetween: -80,
                        },
                    }}
                >

                    {products.map((product) => (
                        <SwiperSlide
                            key={product.id}
                            className="!h-auto !w-[230px] sm:!w-[250px] md:!w-[280px]"
                        >

                            {/* Product Card */}
                            <div className="arya-product-card group flex h-[370px] flex-col overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white shadow-lg md:h-[420px]">

                                {/* Product Image */}
                                <div className="relative h-[210px] shrink-0 overflow-hidden bg-[#F1F5F9] md:h-[245px]">

                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        sizes="280px"
                                        className="object-contain p-5 transition-transform duration-700 group-hover:scale-105"
                                    />

                                    {/* Brand Label */}
                                    {/* <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-[#102A43] shadow-sm">
                                        Arya Display
                                    </span> */}

                                </div>

                                {/* Product Details */}
                                <div className="flex flex-1 flex-col justify-between p-4 md:p-5">

                                    <div>

                                        <h3 className="text-base font-semibold leading-tight text-[#102A43] md:text-lg">
                                            {product.name}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#64748B]">
                                            {product.description}
                                        </p>

                                    </div>

                                    {/* View Product */}
                                    <Link
                                        href={product.href}
                                        className="group/btn mt-3 flex h-10 items-center justify-between rounded-lg bg-[#102A43] px-4 text-xs font-semibold text-white! transition-all duration-300 hover:bg-[#F58220] hover:text-[#102A43]"
                                    >
                                        View Product

                                        <ArrowUpRight
                                            size={17}
                                            className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                                        />
                                    </Link>

                                </div>

                            </div>

                        </SwiperSlide>
                    ))}

                </Swiper>

            </div>

            {/* Navigation */}
            <div className="relative z-20 py-10 flex items-center justify-center gap-5">

                <button
                    type="button"
                    aria-label="Previous product"
                    onClick={() => swiperInstance?.slidePrev()}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[#102A43]/20 bg-white text-[#102A43] shadow-sm transition-all duration-300 hover:border-[#F58220] hover:bg-[#F58220]"
                >
                    <ArrowLeft size={19} />
                </button>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#64748B]">
                    Explore Products
                </span>

                <button
                    type="button"
                    aria-label="Next product"
                    onClick={() => swiperInstance?.slideNext()}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F58220] text-[#102A43] shadow-sm transition-all duration-300 hover:bg-[#102A43] hover:text-white"
                >
                    <ArrowRight size={19} />
                </button>

            </div>

        </section>
    );
}
