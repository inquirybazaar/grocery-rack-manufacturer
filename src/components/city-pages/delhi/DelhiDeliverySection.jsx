
"use client";

import {
    Landmark,
    Truck,
    MapPin,
    Building2,
    Navigation,
} from "lucide-react";

const deliveryAreas = [
    {
        title: "Old Delhi Wholesale",
        areas: "Naya Bazar, Khari Baoli, Lahori Gate, Sadar Bazar",
        delivery: "[X] days",
        icon: Landmark,
    },
    {
        title: "North & North-West",
        areas: "Azadpur, Shalimar Bagh, Rohini, Pitampura, Burari",
        delivery: "[X] days",
        icon: Truck,
    },
    {
        title: "West Delhi",
        areas: "Uttam Nagar, Vikaspuri, Paschim Vihar, Najafgarh, Dwarka",
        delivery: "[X] days",
        icon: MapPin,
    },
    {
        title: "South Delhi",
        areas: "Sangam Vihar, Govindpuri, Malviya Nagar, Mehrauli, Saket",
        delivery: "[X] days",
        icon: Building2,
    },
    {
        title: "East Delhi",
        areas: "Shahdara, Krishna Nagar, Mayur Vihar, Laxmi Nagar",
        delivery: "[X] days",
        icon: Navigation,
    },
];

export default function DelhiDeliverySection() {
    return (
        <section className="w-full bg-white py-8 md:py-10">

            <div className="mx-auto max-w-[1600px] px-5 md:px-10">

                {/* Header */}
                <div className="sm:mb-8 mb-5">

                    <p className="text-xs font-extrabold uppercase tracking-[3px] text-[#B54720]">
                        Delivery Across Delhi
                    </p>

                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#101D30] sm:text-4xl md:text-5xl">
                        Grocery Racks for Every Part of Delhi
                    </h2>

                    <p className="mt-2s max-w-[1000px] text-base leading-relaxed text-[#334155] md:text-xl">
                        From the grain and spice markets of Old Delhi to
                        neighbourhood provision stores. Delivery times
                        count from order confirmation.
                    </p>

                </div>

                {/* Delivery Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">

                    {deliveryAreas.map((area, index) => {
                        const Icon = area.icon;

                        return (
                            <div
                                key={area.title}
                                className="group relative overflow-hidden rounded-2xl border border-[#DCE2EA] bg-white p-5 transition-all duration-300 hover:-translate-y-2 hover:border-[#F58220] hover:shadow-[0_15px_40px_rgba(16,42,67,0.08)] md:p-6"
                            >

                                {/* Top Icon + Number */}
                                <div className="mb-6 flex items-center justify-between">

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1E5] text-[#F58220] transition-all duration-300 group-hover:bg-[#F58220] group-hover:text-white">
                                        <Icon
                                            size={23}
                                            strokeWidth={1.8}
                                        />
                                    </div>

                                    <span className="text-3xl font-black text-[#102A43]/[0.07]">
                                        0{index + 1}
                                    </span>

                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-bold leading-snug text-[#102A43]">
                                    {area.title}
                                </h3>

                                {/* Areas */}
                                <p className="mt-4 text-sm leading-[1.8] text-[#64748B]">
                                    {area.areas}
                                </p>

                                {/* Delivery Time */}
                                <div className="mt-5 flex items-center gap-2 border-t border-[#E2E8F0] pt-4">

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
                        );
                    })}

                </div>

            </div>

        </section>
    );
}
