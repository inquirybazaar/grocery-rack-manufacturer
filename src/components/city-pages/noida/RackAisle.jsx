"use client";

import { useState } from "react";
import Link from "next/link";
import content from "./noidaContent";
import { h2, body, wrap } from "./ui";

const { title, intro, racks } = content.types;

// Desktop-only opening animation. Replays each time a panel is opened.
const animations = `
@media (min-width: 1024px) and (prefers-reduced-motion: no-preference) {
    .rack-image { animation: rackImage 0.6s 0.15s cubic-bezier(0.22, 1, 0.36, 1) both; }
    .rack-title { animation: rackUp 0.5s 0.25s ease-out both; }
    .rack-text  { animation: rackUp 0.6s 0.4s ease-out both; }
}
@keyframes rackImage { from { opacity: 0; transform: scale(0.88); } }
@keyframes rackUp { from { opacity: 0; transform: translateY(20px); } }
`;

const PlusIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
    </svg>
);

const ArrowIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
);

const CheckIcon = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#F58220" />
        <path d="M8 12.5l2.5 2.5L16 9.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CartIcon = () => (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="20" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="17" cy="20" r="1.4" fill="currentColor" stroke="none" />
        <path d="M2.5 3.5h2.2l2.5 11.5h10.6l2.2-8.5H6.1" />
    </svg>
);

// White line icons shown on each closed strip (cycles if more racks than icons).
const stripIconClass = "h-6 w-6 text-white/90 transition-colors duration-300 group-hover:text-[#F58220]";
const StripIcons = [
    ({ className = stripIconClass }) => ( // cart
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4" fill="currentColor" stroke="none" /><circle cx="17" cy="20" r="1.4" fill="currentColor" stroke="none" /><path d="M2.5 3.5h2.2l2.5 11.5h10.6l2.2-8.5H6.1" /></svg>
    ),
    ({ className = stripIconClass }) => ( // storefront
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9l1-5h14l1 5M4 9h16M4 9v11h16V9M9 20v-6h6v6" /></svg>
    ),
    ({ className = stripIconClass }) => ( // open box
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5zM3 8v8l9 5 9-5V8M12 13v8" /></svg>
    ),
    ({ className = stripIconClass }) => ( // warehouse
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21V9l9-6 9 6v12M3 21h18M8 21v-8h8v8M8 17h8" /></svg>
    ),
    ({ className = stripIconClass }) => ( // scale / heavy duty
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v16M8 20h8M12 4a2 2 0 100-.01M6 7l-2.5 6a3 3 0 005 0L6 7zM18 7l-2.5 6a3 3 0 005 0L18 7z" /></svg>
    ),
    ({ className = stripIconClass }) => ( // apple / fruit
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 8c-2-2.5-5.5-2.5-7 .5-1.8 3.8.8 9.5 4 11 1 .5 2 .5 3 0 1 .5 2 .5 3 0 3.2-1.5 5.8-7.2 4-11-1.5-3-5-3-7-.5zM12 8c0-2 1.5-3.5 3.5-3.5" /></svg>
    ),
    ({ className = stripIconClass }) => ( // gift / biscuit display
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="9" width="16" height="12" rx="1.5" /><path d="M4 13h16M12 9v12M12 9S9 4.5 7 5.5 9.5 9 12 9zM12 9s3-4.5 5-3.5S14.5 9 12 9z" /></svg>
    ),
    ({ className = stripIconClass }) => ( // hanging sign
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3v4M18 3v4M4 7h16v5a2 2 0 01-2 2H6a2 2 0 01-2-2V7zM12 14v7M8 21h8" /></svg>
    ),
    ({ className = stripIconClass }) => ( // shelves
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4v16M20 4v16M4 8h16M4 14h16M8 8v3M12 8v3M16 8v3M8 14v3M12 14v3M16 14v3" /></svg>
    ),
];

// Splits a title so the trailing phrase renders in orange ("Grocery Wall Racks for / Shops and Supermarkets").
function renderTitle(t) {
    const words = t.split(" ");
    const forIdx = words.findIndex((w) => w.toLowerCase() === "for");
    const cut = forIdx >= 0 && forIdx < words.length - 1 ? forIdx + 1 : Math.max(words.length - 2, 1);
    return (
        <>
            {words.slice(0, cut).join(" ")}{" "}
            <span className="text-[#F58220]">{words.slice(cut).join(" ")}</span>
        </>
    );
}

// Mobile and tablet: swipeable cards. Desktop (lg+): expanding vertical panels.
export default function RackAisle() {
    const [active, setActive] = useState(0);

    return (
        <section id="rack-types" className="overflow-hidden bg-[#F1F3F6] py-12 sm:py-16">
            <style>{animations}</style>
            <div className={wrap}>
                <h2 className={`max-w-[900px] text-[#102A43] ${h2}`}>{title}</h2>
                <div className={`mt-5 max-w-[900px] space-y-3 text-[#475569] ${body}`}>
                    {intro.map((p) => <p key={p}>{p}</p>)}
                </div>

                <div className="@container mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 lg:snap-none lg:gap-2.5 lg:overflow-visible lg:pb-0">
                    {racks.map((rack, i) => {
                        const open = i === active;
                        const StripIcon = StripIcons[i % StripIcons.length];
                        return (
                            <article
                                key={rack.title}
                                className={`flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border bg-white sm:w-[420px] lg:min-h-[620px] lg:w-auto lg:min-w-0 lg:basis-[56px] lg:shrink xl:basis-[64px] lg:transition-[flex-grow,box-shadow] lg:duration-500 lg:ease-out motion-reduce:transition-none ${
                                    open
                                        ? "border-transparent shadow-[0_20px_50px_-20px_rgba(16,42,67,0.45)] lg:grow"
                                        : "border-transparent shadow-[0_10px_25px_-12px_rgba(16,42,67,0.35)] lg:grow-0"
                                }`}
                            >
                                {/* Closed panel (desktop only) */}
                                <button
                                    type="button"
                                    onClick={() => setActive(i)}
                                    aria-expanded={open}
                                    aria-label={rack.title}
                                    className={`group relative isolate h-full w-full flex-col items-center overflow-hidden bg-[#102A43] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#F58220] ${open ? "hidden" : "hidden lg:flex"}`}
                                >
                                    {/* Rack photo fading in at the bottom of the strip */}
                                    <img
                                        src={rack.image}
                                        alt=""
                                        aria-hidden="true"
                                        loading="lazy"
                                        className="absolute inset-x-0 bottom-0 -z-20 h-[58%] w-full object-cover opacity-90 transition-all duration-500 group-hover:h-[64%]"
                                    />
                                    {/* Navy gradient keeps the top readable and blends into the photo */}
                                    <span className="absolute inset-0 -z-10 bg-gradient-to-b from-[#102A43] via-[#102A43]/85 to-[#102A43]/10 transition-opacity duration-500" aria-hidden="true" />

                                    {/* Number badge */}
                                    <span className="mt-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-sm font-extrabold text-[#102A43] shadow-[0_4px_12px_rgba(245,130,32,0.5)] ring-2 ring-white/25 transition-transform duration-300 group-hover:scale-110">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>

                                    {/* Category icon */}
                                    <span className="mt-4">
                                        <StripIcon />
                                    </span>

                                    {/* Vertical title */}
                                    <span className="mt-4 rotate-180 text-[14px] font-bold tracking-wide text-white/95 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)] [writing-mode:vertical-rl]">
                                        {rack.title}
                                    </span>

                                    {/* Plus button pinned over the photo */}
                                    <span className="absolute bottom-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-white/50 bg-[#102A43]/60 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-[#F58220] group-hover:bg-[#F58220] group-hover:text-[#102A43]">
                                        <PlusIcon />
                                    </span>
                                </button>

                                {/* Card on mobile, open panel on desktop */}
                                <div className={`flex flex-1 flex-col lg:w-[calc(100cqw-560px)] lg:flex-row xl:w-[calc(100cqw-668px)] ${open ? "" : "lg:hidden"}`}>
                                    {/* Visual side */}
                                 <div className="relative flex flex-col gap-6 overflow-hidden bg-[#102A43] p-5 pt-6 lg:w-[42%] lg:shrink-0 lg:justify-between lg:p-8 lg:pb-6">
                                        <span className="absolute left-0 top-0 z-10 flex h-14 w-14 items-center justify-center rounded-br-3xl bg-[#F58220] text-xl font-extrabold text-[#102A43] shadow-lg">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <div className="rack-image mt-8 flex min-h-0 shrink flex-col items-center">
                                            <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-transparent p-4 ">
                                                <img src={rack.image} alt={rack.title} loading="lazy" className="h-full w-full object-cover" />
                                            </div>
                                            {/* Glowing platform under the image */}
                                            <span className="mt-3 h-3 w-3/4 rounded-[100%] bg-[#F58220]/50 blur-md" aria-hidden="true" />
                                        </div>
                                        <div className="flex shrink-0 items-end justify-between gap-4">
                                            <h3 className="rack-title text-xl font-extrabold leading-snug text-white lg:text-[1.45rem] xl:text-2xl">
                                                {renderTitle(rack.title)}
                                            </h3>
                                            <span className="mb-1 shrink-0 text-[#F58220]/80" aria-hidden="true">
                                                <CartIcon />
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content side */}
                                    <div className="rack-text flex min-w-0 flex-1 flex-col px-6 pb-7 pt-6 lg:justify-center lg:p-10 xl:px-12">
                                        <div className="space-y-4 text-sm leading-7 text-[#475569] xl:text-[15px]">
                                            {rack.blocks.map((block, k) =>
                                                Array.isArray(block) ? (
                                                    <ul key={k} className="space-y-2.5 pt-1">
                                                        {block.map((item) => (
                                                            <li
                                                                key={item}
                                                                className="flex w-full items-center gap-3 rounded-full border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] shadow-[0_4px_12px_-6px_rgba(16,42,67,0.15)] transition-colors hover:border-[#F58220] hover:bg-[#FFF4E8]"
                                                            >
                                                                <CheckIcon />
                                                                <span>{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <p key={k} className={k === 0 ? "text-base font-bold leading-7 text-[#102A43]" : ""}>
                                                        {block}
                                                    </p>
                                                )
                                            )}
                                        </div>

                                        <div className="mt-auto pt-6 lg:mt-8 lg:pt-0">
                                            <Link
                                                href={rack.href}
                                                className="group/cta inline-flex items-center gap-2.5 rounded-full bg-[#F58220] py-3.5 pl-7 pr-6 text-sm font-bold text-[#102A43]! no-underline shadow-[0_10px_25px_-8px_rgba(245,130,32,0.6)] transition-colors hover:bg-[#102A43] hover:text-white! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220]"
                                            >
                                                Explore {rack.linkLabel}
                                                <ArrowIcon />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}