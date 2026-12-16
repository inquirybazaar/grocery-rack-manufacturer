"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import content from "./noidaContent";
import { h2, body, wrap } from "./ui";

const { title, intro, racks } = content.types;

export default function RackAisle() {
    const track = useRef(null);

    const move = (dir) => {
        const el = track.current;
        el.scrollBy({ left: dir * (el.firstElementChild.offsetWidth + 24), behavior: "smooth" });
    };

    return (
        <section id="rack-types" className="overflow-hidden bg-[#F1F3F6] py-12 sm:py-16">
            <div className={wrap}>
                <h2 className={`max-w-[900px] text-[#102A43] ${h2}`}>{title}</h2>
                <div className={`mt-5 max-w-[900px] space-y-3 text-[#475569] ${body}`}>
                    {intro.map((p) => <p key={p}>{p}</p>)}
                </div>

                <div className="mt-8 flex justify-end gap-3">
                    <button onClick={() => move(-1)} aria-label="Previous rack" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#102A43] text-[#102A43] hover:bg-[#102A43] hover:text-white">
                        <ArrowLeft size={20} />
                    </button>
                    <button onClick={() => move(1)} aria-label="Next rack" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F58220] text-[#102A43] hover:bg-[#102A43] hover:text-white">
                        <ArrowRight size={20} />
                    </button>
                </div>

                <div ref={track} tabIndex={0} aria-label={title} className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6">
                    {racks.map((rack, i) => (
                        <article key={rack.title} className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-t-[120px] rounded-b-2xl bg-white sm:w-[420px]">
                            <div className="relative">
                                <img src={rack.image} alt={rack.title} loading="lazy" className="aspect-[4/3] w-full object-contain px-6 pt-10" />
                                <span className="absolute bottom-0 left-1/2 flex h-14 w-14 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#102A43] text-lg font-extrabold text-[#F58220]">
                                    {i + 1}
                                </span>
                            </div>
                            <div className="flex flex-1 flex-col px-6 pb-7 pt-11">
                                <h3 className="text-center text-xl font-extrabold leading-snug text-[#102A43]">{rack.title}</h3>
                                <div className="mt-4 space-y-3 text-sm leading-7 text-[#475569]">
                                    {rack.blocks.map((block, k) =>
                                        Array.isArray(block) ? (
                                            <ul key={k} className="divide-y divide-dashed divide-[#CBD5E1] border-y border-dashed border-[#CBD5E1] font-semibold text-[#102A43]">
                                                {block.map((item) => <li key={item} className="py-1">{item}</li>)}
                                            </ul>
                                        ) : <p key={k}>{block}</p>
                                    )}
                                </div>
                                <p className="mt-auto pt-5 text-sm font-semibold text-[#102A43]">
                                    Explore our <Link href={rack.href} className="text-[#B54720]! underline underline-offset-4">{rack.linkLabel}</Link>.
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
