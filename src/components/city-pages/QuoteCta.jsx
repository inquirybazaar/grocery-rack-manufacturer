"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Popup from "../layouts/Popup";

export default function QuoteCta() {
    const [open, setOpen] = useState(false);

    return (
        <div className="flex w-full justify-center bg-white px-5 py-8">
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F58220] px-8 py-4 text-sm font-bold text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white"
            >
                Get a Quote <ArrowUpRight size={18} />
            </button>
            <Popup isOpen={open} onClose={() => setOpen(false)} />
        </div>
    );
}
