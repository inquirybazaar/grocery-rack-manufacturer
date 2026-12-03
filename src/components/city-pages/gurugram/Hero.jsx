
"use client";

import React from "react";
import { MapPin, Check, ArrowRight } from "lucide-react";
import Form from "../Form";

export default function CityHero() {
    return (
        <section className="relative isolate min-h-[500px] overflow-hidden bg-[#102A43]">

            {/* Background Image */}
            <div
                className="absolute inset-0 -z-20 bg-cover bg-center"
                style={{ backgroundImage: "url('/categories/1.webp')", }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 -z-10 bg-[#08172B]/55" />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08172B]/25 via-[#102A43]/10 to-[#102A43]/5" />

            <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-12 px-3 py-6 md:px-10 lg:min-h-[500px] lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-12">

                {/* LEFT CONTENT */}
                <div className="text-white">

                    {/* Location Badge */}
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                        <MapPin size={17} className="text-[#F58220]" />
                        Serving Gurugram (Gurgaon), Sohna & Manesar
                    </div>

                    <h1 className="max-w-[850px] text-3xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                        Grocery Racks Manufacturer,
                        <span className="block text-[#F58220]">
                            in Gurugram (Gurgaon)
                        </span>
                    </h1>

                    <p className="sm:mt-8 mt-4 max-w-[750px] text-lg font-medium leading-relaxed text-white/90 md:text-xl">
                        Grocery racks that make the most of small society shops and SCO units, including the corners, pillars and space under the stairs.
                    </p>

                    {/* Benefits */}
                    <div className="sm:mt-8 mt-4 grid grid-cols-1 sm:gap-4 gap-2 sm:grid-cols-2">

                        {[
                            "Racks around pillars, corners and stairs",
                            "Shelf depth matched to each product",
                            "Free layout drawn for your exact shop",
                            "1 year warranty and GST invoice",
                        ].map((item, index) => (
                            <div key={index} className="flex items-start gap-3">
                                <Check className="mt-0.5 shrink-0 text-[#F58220]" size={21} />
                                <span className="text-sm font-medium text-white md:text-base">
                                    {item}
                                </span>
                            </div>
                        ))}

                    </div>

                    <p className="sm:mt-8 mt-4 text-sm font-medium text-white/80">
                        4.2★ from 20 Google reviews · 200+ Gurugram grocery shops fitted
                    </p>
                </div>

                {/* RIGHT FORM */}
                <div className="w-full sm:block hidden rounded-2xl bg-white p-5 shadow-2xl sm:p-6">

                    <h2 className="text-2xl font-extrabold text-[#102A43]">
                        Get a Grocery Rack Quote
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Takes 30 seconds. We call back within 2 hours.
                    </p>

                    <Form />
                </div>
            </div>
        </section>
    );
}
