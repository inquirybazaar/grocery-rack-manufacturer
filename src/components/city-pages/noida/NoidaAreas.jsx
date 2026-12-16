
"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import {
    Store,
    Building2,
    MapPin,
    ShoppingBag,
    MapPinned,
    Warehouse,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import Popup from "@/components/layouts/Popup";

const areas = [
    {
        title: "Urban Villages",
        description:
            "Hoshiyarpur, Sarfabad, Mamura and other busy kirana markets",
        icon: Store,
        count: "01",
    },
    {
        title: "Noida Extension",
        description:
            "Gaur City, Techzone 4 and Greater Noida West society shops",
        icon: Building2,
        count: "02",
    },
    {
        title: "Expressway Sectors",
        description:
            "Society shopping centres in Sectors 93–150",
        icon: MapPinned,
        count: "03",
    },
    {
        title: "Central Noida",
        description:
            "Sectors 18, 27 and 29 and their neighbourhood markets",
        icon: ShoppingBag,
        count: "04",
    },
    {
        title: "West Noida Sectors",
        description:
            "Kirana shops and society stores in Sectors 50–78",
        icon: MapPin,
        count: "05",
    },
    {
        title: "Greater Noida",
        description:
            "Alpha, Beta, Gamma, Delta and Pari Chowk",
        icon: Warehouse,
        count: "06",
    },
];

export default function NoidaAreas() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    return (
        <section
            id="noida-areas"
            className="relative w-full overflow-hidden bg-white py-8 sm:py-10 lg:py-12"
        >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <div className="mb-8 flex flex-col">
                    <span className="text-[13px] font-bold uppercase tracking-[0.15em] text-[#F58220]">
                        Where We Fit
                    </span>

                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <h2 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px] text-[#102A43]">
                                Grocery Racks Across Noida & Greater Noida
                            </h2>
                        </div>

                        {/* Navigation */}
                        <div className="flex shrink-0 items-center gap-3">
                            <button
                                className="noida-prev flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE3EA] text-[#102A43] transition-all duration-300 hover:border-[#F58220] hover:bg-[#F58220] hover:text-white"
                                aria-label="Previous areas"
                            >
                                <ChevronLeft size={22} />
                            </button>

                            <button
                                className="noida-next flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE3EA] text-[#102A43] transition-all duration-300 hover:border-[#F58220] hover:bg-[#F58220] hover:text-white"
                                aria-label="Next areas"
                            >
                                <ChevronRight size={22} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Swiper */}
                <Swiper
                    modules={[Navigation, Autoplay]}
                    navigation={{
                        prevEl: ".noida-prev",
                        nextEl: ".noida-next",
                    }}
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    loop={true}
                    spaceBetween={16}
                    slidesPerView={2}
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 18,
                        },
                        768: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                        1024: {
                            slidesPerView: 4,
                            spaceBetween: 20,
                        },
                        1280: {
                            slidesPerView: 5,
                            spaceBetween: 22,
                        },
                    }}
                    className="noida-areas-swiper !overflow-visible"
                >
                    {areas.map((area) => {
                        const Icon = area.icon;

                        return (
                            <SwiperSlide key={area.count} className="h-auto">
                                <article className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F5F7F9] p-4 transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220] hover:bg-white hover:shadow-[0_15px_40px_rgba(16,42,67,0.10)] sm:p-4">

                                    {/* Top */}
                                    <div className="flex items-start justify-between">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#F58220] shadow-sm transition-all duration-300 group-hover:bg-[#F58220] group-hover:text-white">
                                            <Icon size={27} strokeWidth={1.8} />
                                        </div>

                                        <span className="text-sm font-bold tracking-widest text-[#CBD5E1] transition-colors group-hover:text-[#F58220]">
                                            {area.count}
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <div className="mt-8">
                                        <h3 className="text-lg font-extrabold leading-snug text-[#102A43] sm:text-xl">
                                            {area.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-[15px]">
                                            {area.description}
                                        </p>
                                    </div>

                                    {/* Bottom Accent */}
                                    <div className="mt-auto flex items-center gap-2 pt-6">
                                        <span className="h-[3px] w-8 rounded-full bg-[#F58220] transition-all duration-300 group-hover:w-14" />
                                        <span className="text-xs font-semibold uppercase tracking-wider text-[#102A43]">
                                            Service Area
                                        </span>
                                    </div>

                                </article>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>

                {/* Bottom Note */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
                    <p className="text-sm text-[#64748B]">
                        Serving kirana stores, supermarkets and retail businesses.
                    </p>

                    <button onClick={() => setIsPopupOpen(true)}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#102A43] transition-colors hover:text-[#F58220]"
                    >
                        Plan Your Store Layout
                        <ChevronRight size={18} />
                    </button>
                </div>

                <Popup
                    isOpen={isPopupOpen}
                    onClose={() => setIsPopupOpen(false)}
                />
            </div>
        </section>
    );
}
