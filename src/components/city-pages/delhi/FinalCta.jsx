import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import content from "./delhiContent";

export default function FinalCta() {
    const { title, paras } = content.final;
    const [question, ...rest] = paras;

    return (
        <section className="bg-[#101D30] text-[#FFFFFF]">
            <div className="h-[6px] bg-[#F58220]" />
            <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-end gap-10 px-5 py-14 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20">
                <div>
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>
                    <p className="mt-6 text-sm leading-7 sm:text-base lg:text-[17px] text-[#F58220]">{question}</p>
                </div>

                <div>
                    <div className="space-y-4 text-sm leading-7 sm:text-base lg:text-[17px] text-[#B7C5D8]">
                        {rest.map((p) => <p key={p}>{p}</p>)}
                    </div>
                    <Link
                        href="/contact-us"
                        className="mt-8 inline-flex items-center gap-2 border-2 border-[#FFFFFF] bg-[#F58220] px-7 py-4 text-sm font-bold text-[#102A43]! shadow-[5px_5px_0_#FFFFFF] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_#FFFFFF]"
                    >
                        Get a Free Quote <ArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
