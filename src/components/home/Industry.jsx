
"use client";

import React, { memo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import { ArrowUpRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

const industries = [
    { name: "Supermarkets", number: "01", image: "/categories/11.webp", imageAlt: "Blue double-sided grocery rack displaying packaged food, grains, spices and household products" },
    { name: "Grocery Stores", number: "02", image: "/categories/15.webp", imageAlt: "Fresh fruit and vegetable display rack with black produce baskets and green shelf edges", },
    { name: "Hypermarkets", number: "03", image: "/categories/16.webp", imageAlt: "Multi-tier grocery display rack with biscuits, snacks, beverages and packaged food" },
    { name: "Convenience Stores", number: "04", image: "/categories/12.webp", imageAlt: "Retail shelving display for household goods, kitchenware, textiles and grocery products" },
    { name: "Departmental Stores", number: "05", image: "/categories/14.webp", imageAlt: "Retail pharmacy shelving displaying medicines, first aid, healthcare and personal care products" },
    { name: "Wholesale Stores", number: "06", image: "/categories/18.webp", imageAlt: "Illuminated retail shelving displaying cosmetics, skincare and personal care products", },
];

const IndustryCard = memo(function IndustryCard({ industry }) {
    return (
        <Link
            href="/contact-us"
            className="group relative flex h-[250px] flex-col overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-white p-2 transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220]/50 hover:shadow-xl md:h-[350px] md:p-4"
        >
            <div className="relative flex flex-1 items-center justify-center overflow-hidden">

                <div className="absolute h-35 w-35 rounded-full bg-[#F58220]/[0.07] transition-transform duration-700 group-hover:scale-125 md:h-48 md:w-48" />

                <Image
                    src={industry.image}
                    alt={industry.imageAlt || industry.name}
                    width={400}
                    height={400}
                    sizes="(max-width: 767px) 45vw, (max-width: 1023px) 30vw, 25vw"
                    loading="lazy"
                    quality={75}
                    className="relative z-10 h-34 w-full object-contain p-1 transition-transform duration-700 group-hover:scale-110 md:h-48 md:p-3"
                />

            </div>

            <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-2">
                <h3 className="text-base font-semibold text-[#102A43] md:text-xl">
                    {industry.name}
                </h3>

                <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="text-[#F58220] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                />
            </div>
        </Link>
    );
});

IndustryCard.displayName = "IndustryCard";

export default function IndustriesSlider() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <section
            className="overflow-hidden border border-gray-200 bg-[#FAFAF9] py-10 md:py-16"
            aria-labelledby="industries-heading"
        >
            <div className="mx-auto max-w-[1440px] px-3 md:px-10">

                {/* Header */}
                <div className="mb-8 flex flex-row justify-between gap-6 md:items-end">

                    <div>
                        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.22em] text-[#F58220]">
                            Industries We Serve
                        </span>

                        <h2
                            id="industries-heading"
                            className="text-4xl font-semibold tracking-tight text-[#102A43] md:text-6xl"
                        >
                            Industries{" "}
                            <span className="text-[#F58220]">We Serve.</span>
                        </h2>
                    </div>

                    {/* Navigation */}
                    <div className="flex shrink-0 items-center gap-3">

                        <button
                            ref={prevRef}
                            type="button"
                            aria-label="Previous industries"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] text-[#102A43] transition hover:border-[#F58220] hover:bg-[#F58220] hover:text-white md:h-12 md:w-12"
                        >
                            <ArrowUpRight
                                className="rotate-[225deg]"
                                size={20}
                            />
                        </button>

                        <button
                            ref={nextRef}
                            type="button"
                            aria-label="Next industries"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#102A43] text-white transition hover:bg-[#F58220] md:h-12 md:w-12"
                        >
                            <ArrowUpRight size={20} />
                        </button>

                    </div>
                </div>

                {/* Slider */}
                <Swiper
                    modules={[Autoplay, Navigation]}
                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current,
                    }}
                    onBeforeInit={(swiper) => {
                        if (
                            swiper.params.navigation &&
                            typeof swiper.params.navigation !== "boolean"
                        ) {
                            swiper.params.navigation.prevEl = prevRef.current;
                            swiper.params.navigation.nextEl = nextRef.current;
                        }
                    }}
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    loop={true}
                    speed={600}
                    spaceBetween={10}
                    slidesPerView={2}
                    breakpoints={{
                        768: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                        1024: {
                            slidesPerView: 4,
                            spaceBetween: 22,
                        },
                    }}
                    className="industry-swiper !overflow-visible"
                >
                    {industries.map((industry) => (
                        <SwiperSlide key={industry.number}>
                            <IndustryCard industry={industry} />
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
        </section>
    );
}
