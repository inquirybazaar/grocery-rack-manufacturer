"use client";

import React from "react";
import Form from "../Form";
import content from "./gurugramContent";

export default function CityHero() {
    const { h1, text } = content.hero;
    const [lead, ...rest] = h1.split(" in ");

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

                    <h1 className="max-w-[850px] text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                        {lead}
                        <span className="block text-[#F58220] !text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                            in {rest.join(" in ")}
                        </span>
                    </h1>

                    <p className="sm:mt-8 mt-4 max-w-[750px] text-base font-medium leading-relaxed text-white/90 md:text-lg">
                        {text}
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
