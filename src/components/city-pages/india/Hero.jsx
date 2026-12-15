"use client";

import React from "react";
import Form from "../Form";

export default function IndiaHero() {
    return (
        <section className="relative isolate min-h-[500px] overflow-hidden bg-[#102A43]">

            {/* Background Image */}
            <div
                className="absolute inset-0 -z-20 bg-cover bg-center"
                style={{ backgroundImage: "url('/categories/3.webp')" }}
            />
            <div className="absolute inset-0 -z-10 bg-[#08172B]/65" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08172B]/30 via-[#102A43]/10 to-[#102A43]/5" />

            <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-12 px-3 py-8 md:px-10 lg:min-h-[500px] lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-12">

                {/* LEFT CONTENT */}
                <div className="text-white">
                    <h1 className="max-w-[900px] text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                        <span className="text-[#F58220]">Grocery Rack Manufacturer in India</span>{" "}
                        for Kirana Stores, Supermarkets &amp; Retail Businesses
                    </h1>

                    <p className="mt-5 max-w-[780px] text-base font-medium leading-relaxed text-white/90 sm:mt-8 md:text-lg">
                        Looking for a reliable grocery rack manufacturer in India to organise
                        your retail store, supermarket or kirana shop? Arya Insulation Pvt. Ltd.
                        manufactures a wide range of grocery display racks and supermarket
                        shelving solutions designed to improve product presentation, utilise
                        available space and create organised shopping environments.
                    </p>
                </div>

                {/* RIGHT FORM */}
                <div className="hidden w-full rounded-2xl bg-white p-5 shadow-2xl sm:block sm:p-6">
                    <h2 className="text-2xl font-extrabold text-[#102A43]">
                        Request a Quotation
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                        Share your store dimensions, location and shelving requirements.
                    </p>
                    <Form />
                </div>
            </div>
        </section>
    );
}
