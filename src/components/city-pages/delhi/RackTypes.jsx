import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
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

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function RackTypes() {
    const { title, intro, items } = content.rackTypes;

    return (
        <section id="rack-types" className="relative w-full overflow-x-clip bg-[#F3F5F7] py-12 sm:py-16 lg:py-20">
            <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[#F58220]/10 blur-[120px]" />

            <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <div className="mb-10 max-w-[950px] lg:mb-12">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>
                    <div className="mt-5 space-y-4 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">
                        {intro.map((p) => <p key={p}>{p}</p>)}
                    </div>
                </div>

                {/* Quick jump chips */}
                <div className="mb-12 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible">
                    {items.map((rack, index) => (
                        <a
                            key={rack.title}
                            href={`#${slugify(rack.title)}`}
                            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DCE2EA] bg-white py-1.5 pl-1.5 pr-4 text-xs font-semibold text-[#102A43] transition-all duration-300 hover:border-[#F58220] hover:bg-[#102A43] hover:text-white! sm:text-sm"
                        >
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F58220] text-[11px] font-extrabold text-[#102A43]">
                                {index + 1}
                            </span>
                            {rack.title}
                        </a>
                    ))}
                </div>

                {/* Rack types */}
                <div className="space-y-12 lg:space-y-16">
                    {items.map((rack, index) => {
                        const reversed = index % 2 === 1;
                        const img = images[index];

                        return (
                            <article
                                id={slugify(rack.title)}
                                key={rack.title}
                                className="group relative scroll-mt-28 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-0"
                            >
                                {/* Image */}
                                <div className={`relative z-10 lg:col-span-5 ${reversed ? "lg:order-2 lg:-ml-10" : "lg:-mr-10"}`}>
                                    <div className="relative h-[420px] overflow-hidden rounded-3xl bg-[#E2E7ED] shadow-2xl sm:h-[380px] lg:sticky lg:top-28 lg:h-[80%]">
                                        <Image
                                            src={img.src}
                                            alt=""
                                            aria-hidden="true"
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 40vw"
                                            className="scale-110 object-cover opacity-70 blur-2xl"
                                        />
                                        <Image
                                            src={img.src}
                                            alt={img.alt}
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 40vw"
                                            className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                                        />
                                        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#102A43]/85 to-transparent" />

                                        <span className="absolute left-4 top-4 rounded-full bg-[#F58220] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#102A43]">
                                            {String(index + 1).padStart(2, "0")} / {items.length}
                                        </span>

                                        <p className="absolute bottom-5 left-5 right-5 text-xl font-extrabold leading-snug text-white sm:text-2xl">
                                            {rack.title}
                                        </p>
                                    </div>
                                </div>

                                {/* Content */}
                                <div
                                    className={`relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-shadow duration-500 group-hover:shadow-xl sm:p-8 lg:col-span-7 lg:my-8 lg:py-10 ${reversed ? "lg:order-1 lg:pr-20" : "lg:pl-20"}`}
                                >
                                    <span className="pointer-events-none absolute -top-4 right-4 select-none text-[120px] font-extrabold leading-none text-[#102A43]/[0.05] sm:text-[160px]">
                                        {index + 1}
                                    </span>

                                    <div className="relative">
                                        <h3 className="text-2xl font-extrabold leading-snug text-[#102A43] sm:text-[30px]">
                                            {index + 1}. {rack.title}
                                        </h3>
                                        <div className="mt-3 h-1 w-16 rounded-full bg-[#F58220]" />

                                        <div className="mt-5 space-y-4 text-sm leading-7 text-[#475569] sm:text-base">
                                            {rack.blocks.map((block, i) => {
                                                if (block.lead) {
                                                    return (
                                                        <div key={i} className="rounded-2xl border border-[#F58220]/25 bg-[#FFF7EE] p-5">
                                                            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.08em] text-[#B54720]">
                                                                {block.lead}
                                                            </p>
                                                            <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                                                                {block.list.map((item) => (
                                                                    <li key={item} className="flex items-start gap-2.5 text-[#102A43]">
                                                                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-[#102A43]">
                                                                            <Check size={13} strokeWidth={3} />
                                                                        </span>
                                                                        <span className="text-sm font-medium leading-6 sm:text-[15px]">{item}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    );
                                                }

                                                if (block.explore) {
                                                    return (
                                                        <div
                                                            key={i}
                                                            className="!mt-6 flex items-center justify-between gap-4 rounded-2xl bg-[#102A43] px-5 py-4 text-sm font-medium text-white sm:text-base"
                                                        >
                                                            <span>
                                                                {block.explore.map((part, k) =>
                                                                    typeof part === "string" ? (
                                                                        <span key={k}>{part}</span>
                                                                    ) : (
                                                                        <Link
                                                                            key={k}
                                                                            href={part.href}
                                                                            className="font-extrabold text-[#F58220]! underline underline-offset-4 hover:text-white!"
                                                                        >
                                                                            {part.label}
                                                                        </Link>
                                                                    )
                                                                )}
                                                            </span>
                                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-[#102A43]">
                                                                <ArrowRight size={18} />
                                                            </span>
                                                        </div>
                                                    );
                                                }

                                                return (
                                                    <p key={i} className={i === 0 ? "text-base font-medium text-[#102A43] sm:text-[17px]" : ""}>
                                                        {block.p}
                                                    </p>
                                                );
                                            })}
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
