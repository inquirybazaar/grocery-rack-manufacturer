"use client";

import { Square } from "lucide-react";
import Form from "../Form";
import content from "./delhiContent";

export default function QuotationGuide() {
    const { title, intro, items, closing } = content.quote;

    return (
        <section id="get-quotation" className="scroll-mt-28 border-t-[6px] border-[#102A43] py-12 lg:py-16">
            <h2 className="max-w-[900px] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                {title}
            </h2>
            <div className="mt-5 max-w-[820px] space-y-2 text-sm leading-7 sm:text-base lg:text-[17px] text-[#334155]">
                {intro.map((p) => <p key={p}>{p}</p>)}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-10 xl:grid-cols-[1fr_380px]">
                {/* Checklist */}
                <div>
                    <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                        {items.map((item) => (
                            <li key={item.label} className="flex items-start gap-3 border-b border-dashed border-[#102A43]/40 py-4">
                                <Square size={20} strokeWidth={2.5} className="mt-1 shrink-0 text-[#B54720]" />
                                <p className="text-sm leading-7 text-[#334155]">
                                    <strong className="text-base text-[#102A43]">{item.label}: </strong>
                                    {item.text}
                                </p>
                            </li>
                        ))}
                    </ul>

                    <p className="mt-6 text-sm leading-7 sm:text-base lg:text-[17px] text-[#102A43]">{closing}</p>
                </div>

                {/* Form */}
                <div className="self-start border-2 border-[#102A43] bg-white p-5 shadow-[8px_8px_0_#102A43] sm:p-6 xl:sticky xl:top-28">
                    <h3 className="text-2xl font-extrabold text-[#102A43]">Request a Quotation</h3>
                    <Form />
                </div>
            </div>
        </section>
    );
}
