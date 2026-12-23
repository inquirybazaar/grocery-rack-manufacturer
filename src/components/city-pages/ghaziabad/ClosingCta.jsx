"use client";

import { useState } from "react";
import Popup from "@/components/layouts/Popup";
import Blocks, { wrap } from "./Blocks";
import content from "./ghaziabadContent";

export default function ClosingCta() {
    const [open, setOpen] = useState(false);
    return (
        <section className="bg-[#F58220] py-8 md:py-10">
            <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[220px_1fr_220px]`}>
                <img src="/categories/11.webp" alt="Double-sided grocery rack" className="hidden h-48 w-full -rotate-6 rounded-3xl bg-white object-contain p-3 shadow-2xl lg:block" />
                <div className="text-center">
                    <h2 className="text-3xl font-semibold text-[#102A43] md:text-4xl">{content.closing.title}</h2>
                    <Blocks blocks={content.closing.blocks} className="mx-auto mt-5 max-w-3xl text-[#102A43]" />
                    <button onClick={() => setOpen(true)} className="mt-5 rounded-full bg-[#102A43] px-10 py-4 text-sm font-semibold text-white transition hover:scale-105">Get a Free Quote</button>
                </div>
                <img src="/categories/15.webp" alt="Fruit and vegetable rack" className="hidden h-48 w-full rotate-6 rounded-3xl bg-white object-contain p-3 shadow-2xl lg:block" />
            </div>
            <Popup isOpen={open} onClose={() => setOpen(false)} />
        </section>
    );
}
