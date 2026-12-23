"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Ruler, Layers, Hash, Package, Settings2, Camera } from "lucide-react";
import Popup from "../../layouts/Popup";
import content from "./noidaContent";
import { h2, body, wrap } from "./ui";

const { title, intro, items, closing } = content.quote;
const icons = [MapPin, Ruler, Layers, Hash, Package, Settings2, Camera];
const SHAPE = "rounded-[48%_12%_44%_12%/32%_10%_32%_10%]";

export default function QuoteChecklist() {
    const [open, setOpen] = useState(false);

    return (
        <section id="get-quotation" className="bg-[#F1F3F6] py-12 sm:py-16">
            <div className={`grid gap-12 lg:grid-cols-[1.15fr_0.85fr] ${wrap}`}>
                {/* LEFT - content */}
                <div>
                    <h2 className={`text-[#102A43] ${h2}`}>{title}</h2>
                    <div className={`mt-5 space-y-3 text-[#475569] ${body}`}>
                        {intro.map((p) => <p key={p}>{p}</p>)}
                    </div>

                    <ol className="mt-8 grid gap-x-8 sm:grid-cols-2">
                        {items.map((item, i) => {
                            const Icon = icons[i];
                            return (
                                <li key={item.label} className="flex gap-4 border-t border-[#CBD5E1] py-5 sm:last:col-span-2">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl bg-[#102A43] text-[#F58220]">
                                        <Icon size={20} />
                                    </span>
                                    <div>
                                        <h3 className="text-base font-extrabold text-[#102A43]">{item.label}</h3>
                                        <p className="mt-1 text-sm leading-7 text-[#475569]">{item.text}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>

                    <p className="mt-4 border-l-4 border-[#F58220] pl-5 text-lg font-semibold leading-8 text-[#102A43]">{closing}</p>
                    <button onClick={() => setOpen(true)} className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#F58220] px-7 py-4 text-sm font-bold text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white">
                        Request a Quotation <ArrowUpRight size={19} />
                    </button>
                </div>

                {/* RIGHT - shaped image */}
                <div className="relative mx-auto w-full max-w-[520px] lg:sticky lg:top-28 lg:self-start">
                    <div className={`absolute inset-0 translate-x-3 translate-y-3 bg-[#F58220] sm:translate-x-5 sm:translate-y-5 ${SHAPE}`} />
                    <img src="/why1.webp" alt="Blue double-sided grocery racks" loading="lazy" className={`relative aspect-[4/5] w-full object-cover shadow-2xl ${SHAPE}`} />
                </div>
            </div>
            <Popup isOpen={open} onClose={() => setOpen(false)} />
        </section>
    );
}