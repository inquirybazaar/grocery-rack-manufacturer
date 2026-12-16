import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import content from "./gurugramContent";

export default function FinalBand() {
    const { title, paras } = content.final;
    const [question, ...rest] = paras;
    const closing = rest[rest.length - 1];
    const body = rest.slice(0, -1);

    return (
        <section className="w-full bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#DCE2EA] bg-[#F1F3F6] lg:grid-cols-[1.3fr_0.7fr]">

                    <div className="border-b-4 border-[#F58220] p-7 sm:p-10 lg:border-b-0 lg:border-r-4 lg:p-12">
                        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#101D30] sm:text-4xl lg:text-[46px]">
                            {title}
                        </h2>
                        <p className="mt-5 text-lg font-semibold leading-8 sm:text-xl sm:leading-9 text-[#102A43]">{question}</p>
                        <div className="mt-3 space-y-3 text-sm leading-7 sm:text-base lg:text-[17px] text-[#475569]">
                            {body.map((p) => <p key={p}>{p}</p>)}
                        </div>
                    </div>

                    <div className="flex flex-col justify-center gap-6 p-7 sm:p-10">
                        <p className="text-base font-semibold leading-8 text-[#102A43]">{closing}</p>
                        <Link
                            href="/contact-us"
                            className="group inline-flex w-fit items-center gap-3 rounded-xl bg-[#F58220] px-6 py-3.5 text-sm font-bold text-[#102A43]! transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#102A43] hover:text-white! sm:text-base"
                        >
                            Get a Free Quote
                            <ArrowUpRight size={19} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
