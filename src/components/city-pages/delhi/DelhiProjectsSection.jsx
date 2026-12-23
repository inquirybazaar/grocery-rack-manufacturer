import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import content from "./delhiContent";

export default function DelhiProjectsSection() {
    const { title, paras, highlight, link } = content.project;
    const [first, ...rest] = paras;
    const [before, after] = first.split(highlight);

    return (
        <section id="dwarka-project" className="scroll-mt-28 border-t-[6px] border-[#102A43] py-12 lg:py-16 mt-12 lg:mt-16">
            <div className="relative">
                <div className="relative h-[280px] w-full border-2 border-[#102A43] bg-[#E2E7ED] sm:h-[380px] lg:h-[460px] lg:w-[78%]">
                    <Image
                        src="/projects/6.jpeg"
                        alt="Retail shelving installation project in Dwarka, New Delhi"
                        fill
                        sizes="(max-width: 1024px) 100vw, 70vw"
                        className="object-cover"
                    />
                    <span className="absolute left-0 top-0 bg-[#F58220] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#102A43]">
                        {highlight}
                    </span>
                </div>

                <div className="relative border-2 border-[#102A43] bg-[#FFFFFF] p-6 shadow-[8px_8px_0_#F58220] sm:p-8 lg:absolute lg:-bottom-10 lg:right-0 lg:w-[52%] lg:max-w-[560px]">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">{title}</h2>

                    <div className="mt-4 space-y-3 text-[15px] leading-7 text-[#334155]">
                        <p>
                            {before}
                            <strong className="text-[#102A43]">{highlight}</strong>
                            {after}
                        </p>
                        {rest.map((p) => <p key={p}>{p}</p>)}
                    </div>

                    <p className="mt-5 border-t-2 border-[#102A43] pt-4 text-[15px] font-medium text-[#102A43]">
                        {link.before}
                        <Link
                            href={link.href}
                            className="inline-flex items-center gap-1 font-bold text-[#B54720]! underline decoration-2 underline-offset-4"
                        >
                            {link.label}
                            <ArrowUpRight size={16} />
                        </Link>{" "}
                        {link.after}
                    </p>
                </div>
            </div>
            <div className="hidden lg:block lg:h-16" />
        </section>
    );
}
