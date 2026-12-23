"use client";

import Form from "../Form";
import content from "./gurugramContent";

export default function QuoteBrief() {
    const { title, intro, items, closing } = content.quote;

    return (
        <section id="get-quotation" className="w-full bg-white py-12 sm:py-16">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 xl:grid-cols-[1fr_400px] xl:gap-14 xl:px-12">

                <div>
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#101D30] sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>
                    <div className="mt-4 space-y-2 text-sm leading-7 sm:text-base lg:text-[17px] text-[#64748B]">
                        {intro.map((p) => <p key={p}>{p}</p>)}
                    </div>

                    <ol className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {items.map((item, i) => (
                            <li
                                key={item.label}
                                className={`rounded-2xl border border-[#DCE2EA] bg-[#F1F3F6] p-5 transition-colors duration-300 hover:border-[#F58220] ${i === items.length - 1 && items.length % 2 === 1 ? "sm:col-span-2" : ""}`}
                            >
                                <div className="mb-2 flex items-center gap-3">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F58220] text-xs font-extrabold text-[#102A43]">
                                        {i + 1}
                                    </span>
                                    <h3 className="text-base font-extrabold text-[#101D30]">{item.label}</h3>
                                </div>
                                <p className="text-sm leading-7 text-[#475569]">{item.text}</p>
                            </li>
                        ))}
                    </ol>

                    <p className="mt-6 border-l-4 border-[#F58220] pl-4 text-base font-semibold leading-7 text-[#102A43]">
                        {closing}
                    </p>
                </div>

                {/* Same white form card used in the page hero */}
                <div className="self-start rounded-2xl border border-[#DCE2EA] bg-white p-5 shadow-2xl sm:p-6 xl:sticky xl:top-24">
                    <h3 className="text-2xl font-extrabold text-[#102A43]">Request a Quotation</h3>
                    <Form />
                </div>
            </div>
        </section>
    );
}
