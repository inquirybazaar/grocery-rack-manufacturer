"use client";

import { useEffect, useState } from "react";

export const railItems = [
    { id: "overview", label: "Overview" },
    { id: "rack-types", label: "Rack Types" },
    { id: "custom-racks", label: "Custom Racks" },
    { id: "how-to-select", label: "Selection Guide" },
    { id: "why-arya", label: "Why Arya" },
    { id: "dwarka-project", label: "Dwarka Project" },
    { id: "across-delhi", label: "Across Delhi" },
    { id: "get-quotation", label: "Get a Quote" },
];

export default function DelhiRail() {
    const [active, setActive] = useState(railItems[0].id);

    useEffect(() => {
        const els = railItems.map((i) => document.getElementById(i.id)).filter(Boolean);
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
            },
            { rootMargin: "-25% 0px -65% 0px" }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <aside className="lg:sticky lg:top-28 lg:self-start">
            {/* Desktop: vertical index */}
            <nav aria-label="On this page" className="hidden lg:block">
                <p className="mb-4 border-b-2 border-[#102A43] pb-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#102A43]">
                    On this page
                </p>
                <ol className="space-y-0.5">
                    {railItems.map((item, i) => {
                        const on = active === item.id;
                        return (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    className={`flex items-baseline gap-3 border-l-2 py-1.5 pl-3 text-sm transition-colors ${on
                                        ? "border-[#F58220] font-bold text-[#B54720]"
                                        : "border-transparent text-[#64748B] hover:border-[#102A43] hover:text-[#102A43]"
                                        }`}
                                >
                                    <span className="text-[11px] opacity-70">{String(i + 1).padStart(2, "0")}</span>
                                    {item.label}
                                </a>
                            </li>
                        );
                    })}
                </ol>
            </nav>

            {/* Mobile: scrolling strip */}
            <nav aria-label="On this page" className="-mx-5 overflow-x-auto border-y-2 border-[#102A43] px-5 py-3 lg:hidden">
                <ol className="flex w-max gap-5">
                    {railItems.map((item) => (
                        <li key={item.id}>
                            <a href={`#${item.id}`} className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.14em] text-[#102A43]">
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>
        </aside>
    );
}
