"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import Blocks, { wrap } from "./Blocks";
import SectionHeading from "./SectionHeading";
import content from "./ghaziabadContent";

const { areas } = content;
const img = (n) => `/categories/${n}.webp`;

export default function ServiceAreas() {
    const [active, setActive] = useState(0);
    return (
        <section className="bg-[#F8FAFC] py-8 md:py-12">
            <div className={wrap}>
                <SectionHeading section={areas} />
                <div className="grid items-start gap-4 lg:grid-cols-[340px_1fr]">
                    <div className="flex flex-col gap-2">
                        {areas.items.map((area, i) => (
                            <button key={area.title} onClick={() => setActive(i)} aria-pressed={active === i}
                                className={`flex items-center gap-3 rounded-2xl px-5 py-3 text-left text-sm font-semibold transition-all ${active === i ? "bg-[#F58220] text-[#102A43] lg:translate-x-3" : "bg-white text-[#102A43] shadow-sm hover:shadow-md"}`}>
                                <MapPin size={20} className="shrink-0" />{area.title}
                            </button>
                        ))}
                    </div>
                    {areas.items.map((area, i) => (
                        <div key={area.title} hidden={active !== i} className={`overflow-hidden rounded-2xl bg-white shadow-lg ${active === i ? "grid md:grid-cols-2" : ""}`}>
                           <div className="relative min-h-64 md:min-h-full">
    <img
        src={img([1, 6, 10, 2, 3][i])}
        alt="Grocery store shelving layout"
        loading="lazy"
        className="absolute inset-0 !h-full w-full object-cover"
    />
</div>
                            <div className="p-6">
                                <h3 className="mb-4 text-2xl font-semibold text-[#102A43]">{area.title}</h3>
                                <Blocks blocks={area.blocks} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
