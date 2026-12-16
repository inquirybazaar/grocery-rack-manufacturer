"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Popup from "../../layouts/Popup";
import content from "./noidaContent";
import { h2, body } from "./ui";

const { title, text } = content.cta;

export default function ClosingCta() {
    const [open, setOpen] = useState(false);

    return (
        <section className="bg-white px-5 pt-12 sm:px-8 sm:pt-16">
            <div className="mx-auto max-w-[1100px] rounded-t-[60px] bg-[#102A43] px-6 py-14 text-center text-white sm:rounded-t-[240px] sm:px-20 sm:pt-20">
                <h2 className={`mx-auto max-w-[760px] ${h2}`}>{title}</h2>
                <div className={`mx-auto mt-6 max-w-[760px] space-y-3 text-white/85 ${body}`}>
                    {text.map((p) => <p key={p}>{p}</p>)}
                </div>
                <button onClick={() => setOpen(true)} className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#F58220] px-7 py-4 text-sm font-bold text-[#102A43] transition-colors hover:bg-white">
                    Request a Quotation <ArrowUpRight size={19} />
                </button>
            </div>
            <Popup isOpen={open} onClose={() => setOpen(false)} />
        </section>
    );
}
