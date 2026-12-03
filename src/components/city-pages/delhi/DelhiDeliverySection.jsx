
"use client";

import {
    Landmark,
    Truck,
    MapPin,
    Building2,
    Navigation,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation as SwiperNavigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const deliveryAreas = [
    {
        title: "Old Delhi Wholesale",
        areas: "Naya Bazar, Khari Baoli, Lahori Gate, Sadar Bazar",
        delivery: "7-10 days",
        icon: Landmark,
    },
    {
        title: "North & North-West",
        areas: "Azadpur, Shalimar Bagh, Rohini, Pitampura, Burari",
        delivery: "7-10 days",
        icon: Truck,
    },
    {
        title: "West Delhi",
        areas: "Uttam Nagar, Vikaspuri, Paschim Vihar, Najafgarh, Dwarka",
        delivery: "7-10 days",
        icon: MapPin,
    },
    {
        title: "South Delhi",
        areas: "Sangam Vihar, Govindpuri, Malviya Nagar, Mehrauli, Saket",
        delivery: "7-10 days",
        icon: Building2,
    },
    {
        title: "East Delhi",
        areas: "Shahdara, Krishna Nagar, Mayur Vihar, Laxmi Nagar",
        delivery: "7-10 days",
        icon: Navigation,
    },
];

export default function DelhiDeliverySection() {
    return (
        <section className="w-full bg-white py-8 md:py-12">
            <div className="mx-auto max-w-[1600px] px-5 md:px-10">

                {/* Header */}
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">

                    <div>
                        <p className="text-xs font-extrabold uppercase tracking-[3px] text-[#B54720]">
                            Delivery Across Delhi
                        </p>

                        <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#101D30] sm:text-4xl md:text-5xl">
                            Grocery Racks for Every Part of Delhi
                        </h2>

                        <p className="mt-3 max-w-[1000px] text-base leading-relaxed text-[#334155] md:text-xl">
                            From the grain and spice markets of Old Delhi to
                            neighbourhood provision stores. Delivery times
                            count from order confirmation.
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex shrink-0 items-center gap-2">
                        <button
                            className="delivery-prev flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE2EA] text-[#102A43] transition hover:border-[#F58220] hover:bg-[#F58220] hover:text-white"
                            aria-label="Previous slide"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        <button
                            className="delivery-next flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE2EA] text-[#102A43] transition hover:border-[#F58220] hover:bg-[#F58220] hover:text-white"
                            aria-label="Next slide"
                        >
                            <ChevronRight size={22} />
                        </button>
                    </div>

                </div>

                {/* Swiper Slider */}
                <Swiper
                    modules={[SwiperNavigation, Autoplay]}
                    navigation={{
                        prevEl: ".delivery-prev",
                        nextEl: ".delivery-next",
                    }}
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    loop={true}
                    spaceBetween={15}
                    slidesPerView={1.2}
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 18,
                        },
                        768: {
                            slidesPerView: 3,
                            spaceBetween: 18,
                        },
                        1024: {
                            slidesPerView: 4,
                            spaceBetween: 20,
                        },
                        1280: {
                            slidesPerView: 5,
                            spaceBetween: 20,
                        },
                    }}
                    className="!overflow-hidden !pb-5"
                >
                    {deliveryAreas.map((area, index) => {
                        const Icon = area.icon;

                        return (
                            <SwiperSlide key={area.title} className="h-auto">
                                <div className="group relative h-full overflow-hidden rounded-2xl border border-[#DCE2EA] bg-white p-4 transition-all duration-300 hover:-translate-y-2 hover:border-[#F58220] hover:shadow-[0_15px_40px_rgba(16,42,67,0.08)] md:p-5">

                                    {/* Icon + Number */}
                                    <div className="mb-5 flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1E5] text-[#F58220] transition-all duration-300 group-hover:bg-[#F58220] group-hover:text-white">
                                            <Icon size={22} strokeWidth={1.8} />
                                        </div>

                                        <span className="text-3xl font-black text-[#102A43]/[0.07]">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-base font-bold leading-snug text-[#102A43] md:text-lg">
                                        {area.title}
                                    </h3>

                                    {/* Areas */}
                                    <p className="mt-3 text-sm leading-[1.8] text-[#64748B]">
                                        {area.areas}
                                    </p>

                                    {/* Delivery Time */}
                                    <div className="mt-4 flex items-center gap-2 border-t border-[#E2E8F0] pt-4">
                                        <Truck
                                            size={17}
                                            className="shrink-0 text-[#F58220]"
                                        />

                                        <p className="text-sm font-bold text-[#102A43]">
                                            Delivery: {area.delivery}
                                        </p>
                                    </div>

                                    {/* Bottom Accent */}
                                    <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#F58220] transition-all duration-500 group-hover:w-full" />

                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>

            </div>
        </section>
    );
}
