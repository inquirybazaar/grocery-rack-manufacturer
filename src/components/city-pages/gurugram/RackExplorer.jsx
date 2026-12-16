"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import content from "./gurugramContent";

// Images are matched to the docx sections by position (1–10).
const images = [
    { src: "/categories/13.webp", alt: "Grocery wall rack displaying packaged food, beverages, toiletries and household products" },
    { src: "/categories/11.webp", alt: "Blue double-sided gondola rack for supermarket aisles" },
    { src: "/categories/21.webp", alt: "Kirana shop grocery racks arranged for everyday grocery products" },
    { src: "/categories/18.webp", alt: "General and provision store shelving displaying household and personal care products" },
    { src: "/categories/20.webp", alt: "Departmental store and mini supermarket shelving with multiple product categories" },
    { src: "/categories/22.webp", alt: "Heavy-duty grocery racks for bulk packaged products and larger containers" },
    { src: "/categories/23.webp", alt: "Masala, dry fruit and biscuit display racks for smaller packaged merchandise" },
    { src: "/categories/15.webp", alt: "Fruit and vegetable display rack with produce baskets" },
    { src: "/categories/24.webp", alt: "Hanging display stand for retail stores" },
    { src: "/categories/25.webp", alt: "Grocery counter, corner rack and storage rack for retail stores" },
];

export default function RackExplorer() {
    const { title, intro, items } = content.rackTypes;
    const [active, setActive] = useState(0);
    const go = (i) => setActive((i + items.length) % items.length);

    return (
        <section id="rack-types" className="w-full bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#101D30] sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>
                    <div className="space-y-3 text-sm leading-7 sm:text-base lg:text-[17px] text-[#64748B]">
                        {intro.map((p) => <p key={p}>{p}</p>)}
                    </div>
                </div>

                {/* Explorer */}
                <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">

                    {/* Tabs — desktop list */}
                    <div role="tablist" aria-orientation="vertical" className="hidden flex-col gap-2 lg:flex">
                        {items.map((rack, i) => {
                            const on = i === active;
                            return (
                                <button
                                    key={rack.title}
                                    role="tab"
                                    id={`rack-tab-${i}`}
                                    aria-selected={on}
                                    aria-controls={`rack-panel-${i}`}
                                    onClick={() => setActive(i)}
                                    className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-bold leading-snug transition-all duration-300 ${on
                                        ? "border-[#F58220] bg-white text-[#102A43] shadow-lg ring-2 ring-[#F58220]/30"
                                        : "border-[#DCE2EA] bg-[#F1F3F6] text-[#102A43] hover:border-[#F58220]"
                                        }`}
                                >
                                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${on ? "bg-[#F58220] text-[#102A43]" : "bg-white text-[#102A43]"}`}>
                                        {i + 1}
                                    </span>
                                    {rack.title}
                                </button>
                            );
                        })}
                    </div>

                    {/* Tabs — mobile numbers */}
                    <div role="tablist" className="flex flex-wrap gap-2 lg:hidden">
                        {items.map((rack, i) => (
                            <button
                                key={rack.title}
                                role="tab"
                                aria-label={rack.title}
                                aria-selected={i === active}
                                aria-controls={`rack-panel-${i}`}
                                onClick={() => setActive(i)}
                                className={`flex h-11 w-11 items-center justify-center rounded-xl border text-sm font-extrabold transition-colors ${i === active
                                    ? "border-[#F58220] bg-white text-[#102A43] ring-2 ring-[#F58220]/30"
                                    : "border-[#DCE2EA] bg-[#F1F3F6] text-[#102A43]"
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}
                    </div>

                    {/* Panels */}
                    <div>
                        {items.map((rack, i) => {
                            const img = images[i];
                            return (
                                <div
                                    key={rack.title}
                                    role="tabpanel"
                                    id={`rack-panel-${i}`}
                                    aria-labelledby={`rack-tab-${i}`}
                                    hidden={i !== active}
                                    className="overflow-hidden rounded-3xl border border-[#DCE2EA] bg-white shadow-lg"
                                >
                                    <div className="relative h-[240px] w-full bg-[#E2E7ED] sm:h-[300px]">
                                        <Image src={img.src} alt="" aria-hidden="true" fill sizes="(max-width: 1024px) 100vw, 70vw" className="scale-110 object-cover opacity-60 blur-2xl" />
                                        <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1024px) 100vw, 70vw" className="object-contain" />
                                        <span className="absolute left-4 top-4 rounded-full bg-[#F58220] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#102A43]">
                                            {i + 1} / {items.length}
                                        </span>
                                    </div>

                                    <div className="p-6 sm:p-8">
                                        <h3 className="text-2xl font-extrabold leading-snug text-[#101D30] sm:text-[30px]">
                                            {i + 1}. {rack.title}
                                        </h3>
                                        <div className="mt-3 h-1 w-16 rounded-full bg-[#F58220]" />

                                        <div className="mt-5 space-y-4 text-sm leading-7 sm:text-base lg:text-[17px] text-[#475569]">
                                            {rack.blocks.map((block, k) => {
                                                if (block.lead) {
                                                    return (
                                                        <div key={k}>
                                                            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#B54720]">{block.lead}</p>
                                                            <ul className="flex flex-wrap gap-2">
                                                                {block.list.map((item) => (
                                                                    <li key={item} className="rounded-full border border-[#DCE2EA] bg-[#F1F3F6] px-3.5 py-1.5 text-sm font-semibold text-[#102A43]">
                                                                        {item}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    );
                                                }
                                                if (block.explore) {
                                                    return (
                                                        <p key={k} className="flex items-start gap-3 rounded-2xl border border-[#DCE2EA] border-l-4 border-l-[#F58220] bg-[#F1F3F6] p-4 font-medium text-[#102A43]">
                                                            <ArrowRight size={18} className="mt-1 shrink-0 text-[#F58220]" />
                                                            <span>
                                                                {block.explore.map((part, j) =>
                                                                    typeof part === "string" ? (
                                                                        <span key={j}>{part}</span>
                                                                    ) : (
                                                                        <Link key={j} href={part.href} className="font-extrabold text-[#B54720]! underline underline-offset-4 hover:text-[#102A43]!">
                                                                            {part.label}
                                                                        </Link>
                                                                    )
                                                                )}
                                                            </span>
                                                        </p>
                                                    );
                                                }
                                                return <p key={k}>{block.p}</p>;
                                            })}
                                        </div>

                                        <div className="mt-6 flex items-center justify-between border-t border-[#DCE2EA] pt-5">
                                            <button onClick={() => go(i - 1)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#102A43] hover:text-[#B54720]">
                                                <ChevronLeft size={18} /> Previous
                                            </button>
                                            <button onClick={() => go(i + 1)} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#102A43] hover:text-[#B54720]">
                                                Next <ChevronRight size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
