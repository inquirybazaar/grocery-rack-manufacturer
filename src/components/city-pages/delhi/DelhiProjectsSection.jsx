import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import content from "./delhiContent";

export default function DelhiProjectsSection() {
    const { title, paras, highlight, link } = content.project;
    const [first, ...rest] = paras;
    const [before, after] = first.split(highlight);

    return (
        <section id="dwarka-project" className="w-full bg-[#F3F5F7] py-10 sm:py-14">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12">

                {/* Image */}
                <div className="group relative overflow-hidden rounded-3xl bg-[#E2E7ED] shadow-2xl">
                    <div className="relative h-[300px] sm:h-[400px] lg:h-[460px]">
                        <Image
                            src="/projects/6.jpeg"
                            alt="Retail shelving installation project in Dwarka, New Delhi"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/80 via-transparent to-transparent" />
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 flex items-start gap-3 text-white">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-[#102A43]">
                            <MapPin size={18} />
                        </span>
                        <p className="text-lg font-extrabold leading-snug sm:text-xl">{highlight}</p>
                    </div>
                </div>

                {/* Content */}
                <div>
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[44px]">
                        {title}
                    </h2>

                    <div className="mt-5 space-y-4 text-sm leading-7 text-[#475569] sm:text-base lg:text-[17px]">
                        <p>
                            {before}
                            <strong className="text-[#102A43]">{highlight}</strong>
                            {after}
                        </p>
                        {rest.map((p) => <p key={p}>{p}</p>)}
                    </div>

                    <p className="mt-6 text-sm font-medium text-[#102A43] sm:text-base">
                        {link.before}
                        <Link
                            href={link.href}
                            className="inline-flex items-center gap-1 font-bold text-[#F58220] underline underline-offset-4 hover:text-[#B54720]"
                        >
                            {link.label}
                            <ArrowUpRight size={16} />
                        </Link>{" "}
                        {link.after}
                    </p>
                </div>
            </div>
        </section>
    );
}
