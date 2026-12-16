"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Ruler, Package, Layers, Palette, Weight, MapPin, Check } from "lucide-react";
import Blocks, { wrap, h2 } from "./Blocks";
import content from "./ghaziabadContent";

const { intro, audience, custom, layout, project, areas, why, quote } = content;
const rackImages = [13, 11, 21, 12, 16, 22, 23, 15, 24, 25];
const customIcons = [Ruler, Package, Layers, Palette, Weight];
const img = (n) => `/categories/${n}.webp`;

const Rise = ({ children, className, delay = 0 }) => (
    <motion.div className={className} initial={{ y: 40 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay }}>
        {children}
    </motion.div>
);

const Heading = ({ section, dark }) => (
    <div className="mb-7">
        <h2 className={`text-2xl font-semibold leading-tight tracking-tight md:text-4xl ${dark ? "text-white" : "text-[#102A43]"}`}>{section.title}</h2>
        <Blocks blocks={section.blocks} className={`mt-3 md:columns-2 md:gap-10 ${dark ? "text-white/80" : "text-[#475569]"}`} />
    </div>
);

export function Overview() {
    return (
        <section className={`${wrap} grid items-center gap-8 py-8 md:py-12 lg:grid-cols-2`}>
            <Rise className="grid grid-cols-2 gap-4">
                <img src={img(5)} alt="Fresh produce and grocery aisles" className="col-span-2 h-44 w-full rounded-2xl object-cover" />
                <img src={img(9)} alt="Organised grocery store shelving" className="h-32 w-full rounded-2xl object-cover" />
                <div className="flex flex-col justify-center rounded-2xl bg-[#F58220] p-6 text-[#102A43]">
                    <span className="text-4xl font-extrabold md:text-5xl">5000+</span>
                    <span className="mt-1 text-sm font-semibold">completed projects</span>
                </div>
            </Rise>
            <Blocks blocks={intro.blocks.slice(1)} />
        </section>
    );
}

/* Compact product cards, two per row */
export function RackShelves() {
    return (
        <section className="bg-[#F8FAFC] py-8 md:py-12">
            <div className={wrap}>
                <Heading section={audience} />
                <div className="grid gap-4 lg:grid-cols-2">
                    {audience.items.map((rack, i) => (
                        <article key={rack.title} className="group rounded-2xl border border-[#E2E8F0] bg-white p-5 transition hover:border-[#F58220] hover:shadow-lg">
                            <img src={img(rackImages[i])} alt={rack.title.replace(/^\d+\.\s*/, "")} loading="lazy" className="float-right mb-2 ml-4 h-32 w-24 object-contain transition group-hover:scale-105 sm:h-48 sm:w-36" />
                            <h3 className="mb-3 text-lg font-semibold text-[#102A43]">{rack.title}</h3>
                            <Blocks blocks={rack.blocks} className="text-[#475569] !leading-6 md:!text-sm" />
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function FitSheet() {
    return (
        <section className={`${wrap} py-8 md:py-12`}>
            <Heading section={custom} />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {custom.items.map((item, i) => {
                    const Icon = customIcons[i];
                    return (
                        <div key={item.title} className="rounded-2xl border-t-4 border-[#F58220] bg-[#F1F5F9] p-5">
                            <Icon size={28} className="mb-3 text-[#F58220]" />
                            <h3 className="mb-2 font-semibold text-[#102A43]">{item.title}</h3>
                            <Blocks blocks={item.blocks} className="text-[#475569] !leading-6 md:!text-sm" />
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export function FloorPlan() {
    return (
        <section className="bg-[#102A43] py-8 md:py-12">
            <div className={wrap}>
                <Heading section={layout} dark />
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {layout.items.map((step) => (
                        <div key={step.title} className="rounded-2xl bg-white p-5">
                            <h3 className="mb-2 border-b-2 border-dashed border-[#F58220] pb-2 font-semibold text-[#102A43]">{step.title}</h3>
                            <Blocks blocks={step.blocks} className="text-[#475569] !leading-6 md:!text-sm" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function LocalProject() {
    return (
        <section className="relative bg-[url('/projects/3.jpeg')] bg-cover bg-center py-8 md:py-12">
            <div className="absolute inset-0 bg-gradient-to-r from-[#102A43] via-[#102A43]/80 to-transparent" />
            <div className={`${wrap} relative`}>
                <Rise className="max-w-2xl rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur-md">
                    <h2 className="mb-5 text-2xl font-semibold text-white md:text-4xl">{project.title}</h2>
                    <Blocks blocks={project.blocks} className="text-white/90" />
                </Rise>
            </div>
        </section>
    );
}

/* Locality picker: all panels stay in the HTML for search engines */
export function AreaShopfronts() {
    const [active, setActive] = useState(0);
    return (
        <section className="bg-[#F8FAFC] py-8 md:py-12">
            <div className={wrap}>
                <Heading section={areas} />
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
                            <img src={img([1, 6, 10, 2, 3][i])} alt="Grocery store shelving layout" loading="lazy" className="h-48 w-full object-cover md:h-full" />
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

export function ShopBill() {
    return (
        <section className={`${wrap} py-8 md:py-12`}>
            <Heading section={why} />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {why.items.map((reason, i) => {
                    const dark = i < 2;
                    return (
                        <div key={reason.title} className={`rounded-2xl p-5 ${dark ? "bg-[#102A43]" : "bg-[#F1F5F9]"} ${i === 6 ? "lg:col-span-2" : ""}`}>
                            <h3 className={`mb-2 text-lg font-semibold ${dark ? "text-[#F58220]" : "text-[#102A43]"}`}>{reason.title}</h3>
                            <Blocks blocks={reason.blocks} className={`!leading-6 md:!text-sm ${dark ? "text-white/80" : "text-[#475569]"}`} />
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export function QuotePath() {
    const at = quote.blocks.findIndex((b) => b.ol);
    return (
        <section className="bg-[#F8FAFC] py-8 md:py-12">
            <div className={`${wrap} grid gap-6 lg:grid-cols-[0.8fr_1.2fr]`}>
                <div className="self-start lg:sticky lg:top-24">
                    <h2 className={`${h2} text-[#102A43]`}>{quote.title}</h2>
                    <Blocks blocks={quote.blocks.slice(0, at)} className="my-5 text-[#475569]" />
                    <img src={img(25)} alt="Grocery counter and display racks" loading="lazy" className="h-48 w-full rounded-2xl bg-white object-contain p-4" />
                </div>
                <div className="grid content-start gap-3 sm:grid-cols-2">
                    {quote.blocks[at].ol.map((step, i) => (
                        <Rise key={i} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm">
                            <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-white"><Check size={20} /></span>
                            <Blocks blocks={[{ p: step }]} />
                        </Rise>
                    ))}
                    <Blocks blocks={quote.blocks.slice(at + 1)} className="self-center text-[#475569]" />
                </div>
            </div>
        </section>
    );
}
