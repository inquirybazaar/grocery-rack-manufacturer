
"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import {
    MapPin,
    Building2,
    Store,
    ShoppingBag,
    MapPinned,
    Warehouse,
    ArrowUpRight,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const areas = [
    {
        title: "Dwarka Expressway",
        description:
            "Society shops and new SCO markets in Sectors 99–113",
        icon: Building2,
    },
    {
        title: "New Gurgaon",
        description:
            "Grocery and convenience shops in Sectors 82–95",
        icon: Store,
    },
    {
        title: "Golf Course Extension",
        description:
            "Society markets in Sectors 58–66",
        icon: ShoppingBag,
    },
    {
        title: "Sohna Road",
        description:
            "Basement and ground-floor shops in Sectors 47–49 and 67–72",
        icon: MapPinned,
    },
    {
        title: "Old Gurgaon",
        description:
            "Sadar Bazaar, Shivaji Nagar and kirana markets of Sectors 5–15",
        icon: Warehouse,
    },
    {
        title: "Sohna & Manesar",
        description:
            "Sohna town, Manesar and IMT residential markets",
        icon: MapPin,
    },
];

export default function GroceryRackAreas() {
    return (
        <section
            id="ggn-areas"
            className="bg-[#F3F5F7] py-10 overflow-hidden border border-gray-300"
        >
            <div className="max-w-[1500px] mx-auto px-6">

                {/* Heading */}
                <div className="max-w-[800px] mb-10">
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.12em] uppercase text-[#F58220] mb-3">
                        <span className="w-8 h-[2px] bg-[#F58220]" />
                        Where We Fit
                    </span>

                    <h2 className="text-[#102A43] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                        Grocery Racks in Every Gurugram Sector
                    </h2>

                    <p className="text-gray-600 text-sm leading-7 sm:text-base lg:text-[17px] mt-3">
                        From local kirana stores to modern supermarkets,
                        we provide smart retail shelving solutions
                        across Gurugram.
                    </p>
                </div>

                {/* Swiper */}
                <div className="relative areas-swiper">

                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={14}
                        slidesPerView={2}
                        loop={true}
                        speed={800}
                        navigation={{
                            prevEl: ".areas-prev",
                            nextEl: ".areas-next",
                        }}
                        pagination={{
                            clickable: true,
                            el: ".areas-pagination",
                        }}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        breakpoints={{
                            640: {
                                slidesPerView: 3,
                                spaceBetween: 16,
                            },
                            1024: {
                                slidesPerView: 5,
                                spaceBetween: 16,
                            },
                        }}
                        className="!pb-5 overflow-visible!"
                    >
                        {areas.map((area, index) => {
                            const Icon = area.icon;

                            return (
                                <SwiperSlide key={index} className="h-auto">
                                    <div className="group h-full min-h-[220px] bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:border-[#F58220] hover:-translate-y-2 hover:shadow-xl">

                                        <div>
                                            {/* Icon */}
                                            <div className="w-12 h-12 rounded-xl bg-[#102A43] flex items-center justify-center mb-5 group-hover:bg-[#F58220] transition-colors duration-300">
                                                <Icon
                                                    size={23}
                                                    strokeWidth={1.8}
                                                    className="text-white"
                                                />
                                            </div>

                                            {/* Content */}
                                            <h3 className="text-[#102A43] text-[17px] font-extrabold leading-snug mb-2">
                                                {area.title}
                                            </h3>

                                            <p className="text-[14px] text-gray-500 leading-relaxed">
                                                {area.description}
                                            </p>
                                        </div>

                                        {/* Bottom */}
                                        <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                                            <span className="text-[11px] uppercase tracking-wider font-bold text-[#F58220]">
                                                Service Area
                                            </span>

                                            <ArrowUpRight
                                                size={18}
                                                className="text-[#102A43] group-hover:text-[#F58220] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                                            />
                                        </div>

                                    </div>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>

                    {/* Slider Controls */}
                    <div className="flex items-center justify-between mt-2">

                        <div className="areas-pagination flex items-center gap-2" />

                        <div className="flex gap-3">
                            <button
                                type="button"
                                aria-label="Previous areas"
                                className="areas-prev w-11 h-11 rounded-full border border-[#102A43] text-[#102A43] flex items-center justify-center hover:bg-[#102A43] hover:text-white transition-all"
                            >
                                <svg
                                    width="19"
                                    height="19"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="m15 18-6-6 6-6" />
                                </svg>
                            </button>

                            <button
                                type="button"
                                aria-label="Next areas"
                                className="areas-next w-11 h-11 rounded-full bg-[#102A43] text-white flex items-center justify-center hover:bg-[#F58220] transition-all"
                            >
                                <svg
                                    width="19"
                                    height="19"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="m9 18 6-6-6-6" />
                                </svg>
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            {/* Pagination Styling */}
            <style jsx global>{`
                .areas-pagination .swiper-pagination-bullet {
                    width: 8px;
                    height: 8px;
                    background: #102A43;
                    opacity: 0.25;
                    border-radius: 20px;
                    transition: all 0.3s ease;
                }

                .areas-pagination .swiper-pagination-bullet-active {
                    width: 25px;
                    background: #F58220;
                    opacity: 1;
                }

                .areas-prev.swiper-button-disabled,
                .areas-next.swiper-button-disabled {
                    opacity: 0.35;
                    cursor: not-allowed;
                }
            `}</style>
        </section>
    );
}
