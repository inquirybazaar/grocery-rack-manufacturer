"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import content from "./noidaContent";
import { h2, body } from "./ui";

const { title, intro, items, closing } = content.quote;

export default function QuoteChecklist() {
    const [done, setDone] = useState([]);
    const toggle = (label) =>
        setDone((list) => (list.includes(label) ? list.filter((l) => l !== label) : [...list, label]));

    return (
        <section id="get-quotation" className="bg-[#F1F3F6] py-12 sm:py-16">
            <div className="mx-auto max-w-[980px] px-5 sm:px-8">
                <h2 className={`text-center text-[#102A43] ${h2}`}>{title}</h2>
                <div className={`mt-5 space-y-3 text-center text-[#475569] ${body}`}>
                    {intro.map((p) => <p key={p}>{p}</p>)}
                </div>

                <div className="sticky top-20 z-10 mt-8 h-3 overflow-hidden rounded-full bg-white" role="progressbar" aria-label="Details prepared" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={done.length}>
                    <div className="h-full bg-[#F58220] transition-all duration-500" style={{ width: `${(done.length / items.length) * 100}%` }} />
                </div>

                <ul className="mt-6 space-y-3">
                    {items.map((item) => {
                        const on = done.includes(item.label);
                        return (
                            <li key={item.label}>
                                <button type="button" aria-pressed={on} onClick={() => toggle(item.label)} className={`flex w-full items-start gap-4 rounded-2xl border-2 bg-white p-5 text-left transition-colors ${on ? "border-[#F58220]" : "border-transparent"}`}>
                                    <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 ${on ? "border-[#F58220] bg-[#F58220] text-[#102A43]" : "border-[#CBD5E1] text-transparent"}`}>
                                        <Check size={16} strokeWidth={3} />
                                    </span>
                                    <span className="text-sm leading-7 text-[#475569] sm:text-base">
                                        <strong className="block font-extrabold text-[#102A43]">{item.label}</strong>
                                        {item.text}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>

                <p className="mt-8 text-center text-lg font-semibold leading-8 text-[#102A43]">{closing}</p>
            </div>
        </section>
    );
}
