
"use client";

import React from "react";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import { ArrowUpRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

const industries = [
    {
        name: "Supermarkets",
        number: "01",
        image: "/categories/11.webp",
    },
    {
        name: "Grocery Stores",
        number: "02",
        image: "/categories/15.webp",
    },
    {
        name: "Hypermarkets",
        number: "03",
        image: "/categories/16.webp",
    },
    {
        name: "Convenience Stores",
        number: "04",
        image: "/categories/12.webp",
    },
    {
        name: "Departmental Stores",
        number: "05",
        image: "/categories/14.webp",
    },
    {
        name: "Wholesale Stores",
        number: "06",
        image: "/categories/18.webp",
    },
];

export default function IndustriesSlider() {
    return (
        <section className="overflow-hidden bg-[#FAFAF9] border border-gray-200 py-10 md:py-16">

            <div className="mx-auto max-w-[1440px] px-3 md:px-10">

                {/* Header */}
                <div className="mb-8 flex justify-between gap-6 flex-row md:items-end">

                    <div>
                        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.22em] text-[#F58220]">
                            Industries We Serve
                        </span>

                        <h2 className="text-4xl font-semibold tracking-tight text-[#102A43] md:text-6xl">
                            Industries <span className="text-[#F58220]">We Serve.</span>
                        </h2>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center gap-3">
                        <button className="industry-prev flex h-12 w-12 items-center justify-center rounded-full border border-[#CBD5E1] text-[#102A43] transition hover:border-[#F58220] hover:bg-[#F58220] hover:text-white">
                            <ArrowUpRight className="rotate-[225deg]" size={20} />
                        </button>

                        <button className="industry-next flex h-12 w-12 items-center justify-center rounded-full bg-[#102A43] text-white transition hover:bg-[#F58220]">
                            <ArrowUpRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Slider */}
                <Swiper
                    modules={[Autoplay, Navigation]}
                    navigation={{
                        prevEl: ".industry-prev",
                        nextEl: ".industry-next",
                    }}
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    loop={true}
                    speed={800}
                    spaceBetween={10}
                    slidesPerView={1.2}
                    breakpoints={{
                        0: {
                            slidesPerView: 2,
                            spaceBetween: 10,
                        },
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
                            <Link
                                href="/contact-us"
                                className="group relative flex h-[250px] flex-col overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-white md:p-4 p-2 transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220]/50 hover:shadow-xl md:h-[350px]"
                            >
                                {/* SVG Illustration */}
                                <div className="relative flex flex-1 items-center justify-center overflow-hidden">

                                    <div className="absolute h-35 w-35 md:h-48 md:w-48 rounded-full bg-[#F58220]/[0.07] transition-transform duration-700 group-hover:scale-125" />

                                    <img
                                        src={industry.image}
                                        alt={industry.name}
                                        className="relative z-10 h-34 md:h-48 md:w-full object-contain md:p-3 p-1 transition-transform duration-700 group-hover:scale-110"
                                    />

                                </div>

                                {/* Industry Name */}
                                <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-2">
                                    <h3 className="text-base font-semibold text-[#102A43] md:text-xl">
                                        {industry.name}
                                    </h3>

                                    <ArrowUpRight
                                        size={20}
                                        className="text-[#F58220] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                                    />
                                </div>

                            </Link>

                        </SwiperSlide>
                    ))}

                </Swiper>

            </div>
        </section>
    );
}
