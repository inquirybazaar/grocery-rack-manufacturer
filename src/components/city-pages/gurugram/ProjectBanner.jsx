import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import content from "./gurugramContent";

export default function ProjectBanner() {
    const { title, paras, highlight, link } = content.project;
    const [first, label, ...rest] = paras;
    const [before, after] = first.split(highlight);
    const mid = Math.ceil(rest.length / 2);

    return (
        <section id="gurugram-project" className="w-full bg-[#F1F3F6] py-12 sm:py-16">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <h2 className="max-w-[900px] text-3xl font-extrabold leading-tight tracking-tight text-[#101D30] sm:text-4xl lg:text-[46px]">
                    {title}
                </h2>

                {/* Wide banner */}
                <div className="group relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl bg-[#E2E7ED] shadow-xl sm:aspect-[21/9]">
                    <Image
                        src="/projects/2.jpeg"
                        alt="Premium racks installation project in Gurugram, Haryana"
                        fill
                        sizes="(max-width: 1440px) 100vw, 1340px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08172B]/85 via-transparent to-transparent" />
                    <p className="absolute bottom-5 left-5 right-5 text-lg font-extrabold text-white sm:bottom-7 sm:left-8 sm:text-2xl">
                        {highlight}
                    </p>
                </div>

                {/* Three text columns */}
                <div className="mt-8 grid grid-cols-1 gap-6 text-sm leading-7 text-[#475569] sm:text-base md:grid-cols-3 md:gap-8">
                    <p className="border-t-4 border-[#F58220] pt-4">
                        {before}
                        <strong className="text-[#102A43]">{highlight}</strong>
                        {after}
                    </p>
                    <div className="space-y-3 border-t-4 border-[#102A43] pt-4">
                        <h3 className="text-lg font-extrabold text-[#101D30]">{label}</h3>
                        {rest.slice(0, mid).map((p) => <p key={p}>{p}</p>)}
                    </div>
                    <div className="space-y-3 border-t-4 border-[#102A43] pt-4">
                        {rest.slice(mid).map((p) => <p key={p}>{p}</p>)}
                    </div>
                </div>

                <p className="mt-8 flex flex-wrap items-center gap-x-1 rounded-2xl border border-[#DCE2EA] bg-white px-5 py-4 text-sm font-medium text-[#102A43] sm:text-base">
                    {link.before}
                    <Link href={link.href} className="inline-flex items-center gap-1 font-extrabold text-[#B54720]! underline underline-offset-4 hover:text-[#102A43]!">
                        {link.label}
                        <ArrowUpRight size={16} />
                    </Link>
                    {link.after}
                </p>
            </div>
        </section>
    );
}
