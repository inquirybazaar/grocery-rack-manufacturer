"use client";

import React from "react";
import Form from "../Form";
import content from "./delhiContent";

export default function CityHero() {
    const { h1, text } = content.hero;
    const [lead, ...rest] = h1.split(" for ");

    return (
        <section className="relative isolate min-h-[500px] overflow-hidden bg-[#102A43]">

            {/* Background Image */}
            <div
                className="absolute inset-0 -z-20 bg-cover bg-center"
                style={{ backgroundImage: "url('/categories/1.webp')" }}
            />
            <div className="absolute inset-0 -z-10 bg-[#08172B]/65" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08172B]/30 via-[#102A43]/10 to-[#102A43]/5" />

            <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-12 px-3 py-8 md:px-10 lg:min-h-[500px] lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-12">

                {/* LEFT CONTENT */}
                <div className="text-white">
                    <h1 className="max-w-[900px] text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                        <span className="text-[#F58220]">{lead}</span>{" "}
                        for {rest.join(" for ")}
                    </h1>

                    <p className="mt-5 max-w-[780px] text-base font-medium leading-relaxed text-white/90 sm:mt-8 md:text-lg">
                        {text}
                    </p>
                </div>

                {/* RIGHT FORM */}
                <div className="hidden w-full rounded-2xl bg-white p-5 shadow-2xl sm:block sm:p-6">
                    <h2 className="text-2xl font-extrabold text-[#102A43]">
                        Get a Grocery Rack Quote
                    </h2>
                    <Form />
                </div>
            </div>
        </section>
    );
}
