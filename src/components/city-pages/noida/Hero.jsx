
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
                style={{ backgroundImage: "url('/categories/3.webp')", }}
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
                        Noida · Greater Noida · Noida Extension
                    </div>

                    <h1 className="max-w-[850px] text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                        Grocery Rack
                        <span className="block text-[#F58220]">
                            Manufacturer in Noida
                        </span>
                    </h1>

                    <p className="sm:mt-8 mt-4 max-w-[750px] text-lg font-medium leading-relaxed text-white/90 md:text-xl">
                        Turn a counter-service kirana into a self-service grocery store, with racks fitted over a weekend so you hardly close.
                    </p>

                    {/* Benefits */}
                    <div className="sm:mt-8 mt-4 grid grid-cols-1 sm:gap-4 gap-2 sm:grid-cols-2">

                        {[
                            "Free self-service layout for your kirana",
                            "Fitted over one weekend for most shops",
                            "Racks for staples, packets and fresh produce",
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
                        4.2★ from 20 Google reviews · 200+ Noida grocery stores fitted
                    </p>
                </div>

                {/* RIGHT FORM */}
                <div className="w-full sm:block hidden rounded-2xl bg-white p-5 shadow-2xl sm:p-6">

                    <h2 className="text-2xl font-extrabold text-[#102A43]">
                        Plan My Grocery Store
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
