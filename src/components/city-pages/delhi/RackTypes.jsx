import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import content from "./delhiContent";

// Images are matched to the docx sections by position (1–9).
const images = [
    { src: "/categories/13.webp", alt: "Grocery wall rack displaying packaged food, beverages, toiletries and household products" },
    { src: "/categories/11.webp", alt: "Blue double-sided grocery rack displaying packaged food, grains, spices and household products" },
    { src: "/categories/21.webp", alt: "Kirana shop grocery racks arranged for everyday grocery products" },
    { src: "/categories/18.webp", alt: "General and provision store shelving displaying household and personal care products" },
    { src: "/categories/20.webp", alt: "Departmental store and mini supermarket shelving with multiple product categories" },
    { src: "/categories/22.webp", alt: "Heavy-duty grocery racks for bulk packaged products and larger containers" },
    { src: "/categories/23.webp", alt: "Masala, dry fruit and biscuit display racks for smaller packaged merchandise" },
    { src: "/categories/15.webp", alt: "Fresh fruit and vegetable display rack with black produce baskets and green shelf edges" },
    { src: "/categories/24.webp", alt: "Hanging display stand and grocery counter for retail stores" },
];

export default function RackTypes() {
    const { title, intro, items } = content.rackTypes;

    return (
        <section id="rack-types" className="scroll-mt-28 border-t-[6px] border-[#102A43] py-12 lg:py-16">
            <h2 className="max-w-[900px] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                {title}
            </h2>
            <div className="mt-5 max-w-[820px] space-y-4 text-sm leading-7 sm:text-base lg:text-[17px] text-[#334155]">
                {intro.map((p) => <p key={p}>{p}</p>)}
            </div>

            <div className="mt-10">
                {items.map((rack, index) => {
                    const img = images[index];
                    return (
                        <article
                            key={rack.title}
                            className="grid grid-cols-1 gap-x-8 gap-y-5 border-t-2 border-[#102A43] py-10 md:grid-cols-[64px_1fr] lg:grid-cols-[72px_1fr_290px]"
                        >
                            <span className="text-5xl font-bold leading-none text-[#B54720] lg:text-6xl">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <div>
                                <h3 className="text-2xl font-extrabold leading-snug sm:text-[28px]">{rack.title}</h3>

                                <div className="mt-4 space-y-4 text-sm leading-7 sm:text-base lg:text-[17px] text-[#334155]">
                                    {rack.blocks.map((block, i) => {
                                        if (block.lead) {
                                            return (
                                                <div key={i} className="bg-[#F1F3F6] p-5">
                                                    <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#102A43]">
                                                        {block.lead}
                                                    </p>
                                                    <ul className="space-y-2">
                                                        {block.list.map((item) => (
                                                            <li key={item} className="flex gap-3 text-[#102A43]">
                                                                <span aria-hidden="true" className="font-bold text-[#B54720]">—</span>
                                                                {item}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            );
                                        }

                                        if (block.explore) {
                                            return (
                                                <p key={i} className="!mt-5 flex items-start gap-3 border-t border-dashed border-[#102A43]/40 pt-4 font-medium text-[#102A43]">
                                                    <ArrowRight size={18} className="mt-1 shrink-0 text-[#B54720]" />
                                                    <span>
                                                        {block.explore.map((part, k) =>
                                                            typeof part === "string" ? (
                                                                <span key={k}>{part}</span>
                                                            ) : (
                                                                <Link
                                                                    key={k}
                                                                    href={part.href}
                                                                    className="font-bold text-[#B54720]! underline decoration-2 underline-offset-4 hover:bg-[#F58220] hover:text-[#102A43]!"
                                                                >
                                                                    {part.label}
                                                                </Link>
                                                            )
                                                        )}
                                                    </span>
                                                </p>
                                            );
                                        }

                                        return <p key={i}>{block.p}</p>;
                                    })}
                                </div>
                            </div>

                            <div className="md:col-start-2 lg:col-start-3 lg:row-start-1">
                                <div className="relative aspect-[4/3] w-full border-2 border-[#102A43] bg-[#E2E7ED] shadow-[6px_6px_0_#F58220] lg:aspect-[4/5]">
                                    <Image
                                        src={img.src}
                                        alt={img.alt}
                                        fill
                                        sizes="(max-width: 1024px) 90vw, 290px"
                                        className="object-contain p-2"
                                    />
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
