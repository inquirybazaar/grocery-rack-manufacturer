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
    <div className="mx-auto mb-12 max-w-4xl text-center">
        <h2 className={`${h2} ${dark ? "text-white" : "text-[#102A43]"}`}>{section.title}</h2>
        <Blocks blocks={section.blocks} className={`mt-5 ${dark ? "text-white/80" : "text-[#475569]"}`} />
    </div>
);

export function Overview() {
    return (
        <section className={`${wrap} grid items-center gap-12 py-14 md:py-24 lg:grid-cols-2`}>
            <Rise className="grid grid-cols-2 gap-4">
                <img src={img(5)} alt="Fresh produce and grocery aisles" className="col-span-2 h-56 w-full rounded-t-[120px] rounded-b-2xl object-cover md:h-72" />
                <img src={img(9)} alt="Organised grocery store shelving" className="h-48 w-full rounded-2xl object-cover" />
                <div className="flex flex-col justify-center rounded-2xl bg-[#F58220] p-6 text-[#102A43]">
                    <span className="text-4xl font-extrabold md:text-6xl">5000+</span>
                    <span className="mt-1 text-sm font-semibold">completed projects</span>
                </div>
            </Rise>
            <Blocks blocks={intro.blocks.slice(1)} />
        </section>
    );
}

/* Full-width cards that stack over each other while scrolling */
export function RackShelves() {
    return (
        <section className="bg-[#F8FAFC] py-14 md:py-24">
            <div className={wrap}>
                <Heading section={audience} />
                {audience.items.map((rack, i) => {
                    const dark = i % 2 === 1;
                    return (
                        <article key={rack.title} style={{ top: 80 + i * 8 }} className={`mb-8 grid overflow-hidden rounded-[32px] shadow-2xl lg:sticky lg:grid-cols-[0.8fr_1.2fr] ${dark ? "bg-[#102A43]" : "bg-white"}`}>
                            <div className={`group flex items-center justify-center p-8 ${dark ? "bg-white" : "bg-[#F58220]"}`}>
                                <img src={img(rackImages[i])} alt={rack.title.replace(/^\d+\.\s*/, "")} loading="lazy" className="h-64 w-full rounded-2xl bg-white object-contain p-3 transition duration-500 group-hover:scale-105 md:h-96" />
                            </div>
                            <div className="p-7 md:p-10">
                                <h3 className={`mb-5 text-2xl font-semibold md:text-3xl ${dark ? "text-white" : "text-[#102A43]"}`}>{rack.title}</h3>
                                <Blocks blocks={rack.blocks} className={`[&_ul]:grid [&_ul]:gap-x-10 md:[&_ul]:grid-cols-2 ${dark ? "text-white/80" : "text-[#475569]"}`} />
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

/* Panels that widen on hover, tap or keyboard focus */
export function FitSheet() {
    const [active, setActive] = useState(0);
    return (
        <section className={`${wrap} py-14 md:py-24`}>
            <Heading section={custom} />
            <div className="flex flex-col gap-3 lg:h-[440px] lg:flex-row">
                {custom.items.map((item, i) => {
                    const Icon = customIcons[i], on = active === i;
                    return (
                        <div key={item.title} tabIndex={0} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                            className={`cursor-pointer overflow-hidden rounded-3xl p-6 transition-all duration-500 lg:min-w-0 lg:basis-0 ${on ? "bg-[#102A43] lg:grow-[4]" : "bg-[#F1F5F9] lg:grow"}`}>
                            <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F58220] text-[#102A43]"><Icon size={28} /></span>
                            <h3 className={`text-lg font-semibold ${on ? "text-white" : "text-[#102A43]"}`}>{item.title}</h3>
                            <Blocks blocks={item.blocks} className={`mt-4 lg:w-[420px] lg:max-w-full ${on ? "text-white/80" : "text-[#475569] lg:hidden"}`} />
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

/* Zig-zag walkthrough along a centre aisle */
export function FloorPlan() {
    return (
        <section className="overflow-hidden bg-[#102A43] py-14 md:py-24">
            <div className={wrap}>
                <Heading section={layout} dark />
                <div className="relative">
                    <div aria-hidden className="absolute inset-y-0 left-1/2 hidden w-1 -translate-x-1/2 border-l-4 border-dashed border-[#F58220] md:block" />
                    {layout.items.map((step, i) => (
                        <Rise key={step.title} className={`relative mb-6 md:w-[calc(50%-48px)] ${i % 2 ? "md:ml-auto" : ""}`}>
                            <span aria-hidden className={`absolute top-8 hidden h-6 w-6 rounded-full border-4 border-[#102A43] bg-[#F58220] md:block ${i % 2 ? "-left-[60px]" : "-right-[60px]"}`} />
                            <div className="rounded-3xl bg-white p-7 transition hover:-translate-y-1">
                                <h3 className="mb-3 text-xl font-semibold text-[#102A43]">{step.title}</h3>
                                <Blocks blocks={step.blocks} />
                            </div>
                        </Rise>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function LocalProject() {
    return (
        <section className="relative bg-[url('/projects/3.jpeg')] bg-cover bg-center py-14 md:bg-fixed md:py-28">
            <div className="absolute inset-0 bg-gradient-to-r from-[#102A43] via-[#102A43]/80 to-transparent" />
            <div className={`${wrap} relative`}>
                <Rise className="max-w-2xl rounded-3xl border border-white/25 bg-white/10 p-7 backdrop-blur-md md:p-10">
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
        <section className="bg-[#F8FAFC] py-14 md:py-24">
            <div className={wrap}>
                <Heading section={areas} />
                <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
                    <div className="flex flex-col gap-3">
                        {areas.items.map((area, i) => (
                            <button key={area.title} onClick={() => setActive(i)} aria-pressed={active === i}
                                className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-left text-sm font-semibold transition-all ${active === i ? "bg-[#F58220] text-[#102A43] lg:translate-x-3" : "bg-white text-[#102A43] shadow-sm hover:shadow-md"}`}>
                                <MapPin size={20} className="shrink-0" />{area.title}
                            </button>
                        ))}
                    </div>
                    {areas.items.map((area, i) => (
                        <div key={area.title} hidden={active !== i} className="overflow-hidden rounded-3xl bg-white shadow-xl">
                            <img src={img([1, 6, 10, 2, 3][i])} alt="Grocery store shelving layout" loading="lazy" className="h-52 w-full object-cover md:h-72" />
                            <div className="p-7 md:p-10">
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
        <section className={`${wrap} py-14 md:py-24`}>
            <Heading section={why} />
            <div className="grid gap-4 md:grid-cols-6">
                {why.items.map((reason, i) => {
                    const figure = reason.title.match(/^[\d,]+\+/)?.[0];
                    return (
                        <Rise key={reason.title} delay={(i % 3) * 0.1} className={`rounded-3xl p-7 ${figure ? "bg-[#102A43] md:col-span-3" : i === 6 ? "bg-[#F58220] md:col-span-6" : "border-b-4 border-[#F58220] bg-[#F1F5F9] md:col-span-3 lg:col-span-3"}`}>
                            {figure && <p aria-hidden className="mb-3 text-6xl font-extrabold text-[#F58220] md:text-8xl">{figure}</p>}
                            <h3 className={`mb-3 text-xl font-semibold ${figure ? "text-white" : "text-[#102A43]"}`}>{reason.title}</h3>
                            <Blocks blocks={reason.blocks} className={figure ? "text-white/80" : i === 6 ? "text-[#102A43]" : "text-[#475569]"} />
                        </Rise>
                    );
                })}
            </div>
        </section>
    );
}

export function QuotePath() {
    const at = quote.blocks.findIndex((b) => b.ol);
    return (
        <section className="bg-[#F8FAFC] py-14 md:py-24">
            <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
                <div className="self-start lg:sticky lg:top-24">
                    <h2 className={`${h2} text-[#102A43]`}>{quote.title}</h2>
                    <Blocks blocks={quote.blocks.slice(0, at)} className="my-5 text-[#475569]" />
                    <img src={img(25)} alt="Grocery counter and display racks" loading="lazy" className="h-72 w-full rounded-3xl bg-white object-contain p-4" />
                </div>
                <div>
                    {quote.blocks[at].ol.map((step, i) => (
                        <Rise key={i} className="mb-3 flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
                            <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-white"><Check size={20} /></span>
                            <Blocks blocks={[{ p: step }]} />
                        </Rise>
                    ))}
                    <Blocks blocks={quote.blocks.slice(at + 1)} className="mt-6 text-[#475569]" />
                </div>
            </div>
        </section>
    );
}
