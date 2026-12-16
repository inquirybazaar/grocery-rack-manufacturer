"use client";

import { useState } from "react";
import Popup from "@/components/layouts/Popup";
import Blocks, { wrap } from "./Blocks";
import content from "./ghaziabadContent";

export default function Closing() {
    const [open, setOpen] = useState(false);
    return (
        <section className="bg-[#F58220] py-12 md:py-16">
            <div className={`${wrap} text-center`}>
                <h2 className="text-3xl font-semibold text-[#102A43] md:text-4xl">{content.closing.title}</h2>
                <Blocks blocks={content.closing.blocks} className="mx-auto mt-5 max-w-3xl text-[#102A43]" />
                <button onClick={() => setOpen(true)} className="mt-8 rounded-xl bg-[#102A43] px-8 py-4 text-sm font-semibold text-white">Get a Free Quote</button>
            </div>
            <Popup isOpen={open} onClose={() => setOpen(false)} />
        </section>
    );
}
