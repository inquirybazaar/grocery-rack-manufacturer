import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import content from "./delhiContent";

export default function FinalCta() {
    const { title, paras } = content.final;
    const [question, ...rest] = paras;

    return (
        <section className="relative w-full overflow-hidden bg-[#102A43] py-12 text-white sm:py-16">
            <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-[#F58220]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-40 -left-32 h-[360px] w-[360px] rounded-full bg-[#F58220]/10 blur-[100px]" />

            <div className="relative mx-auto max-w-[1000px] px-5 text-center sm:px-8">
                <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                    {title}
                </h2>

                <p className="mt-5 text-lg font-semibold text-[#F58220] sm:text-xl">{question}</p>

                <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300 sm:text-base lg:text-[17px]">
                    {rest.map((p) => <p key={p}>{p}</p>)}
                </div>

                <Link
                    href="/contact-us"
                    className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#F58220] px-7 py-4 text-sm font-bold text-[#102A43]! transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:text-base"
                >
                    Get a Free Quote
                    <ArrowUpRight size={19} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
            </div>
        </section>
    );
}
