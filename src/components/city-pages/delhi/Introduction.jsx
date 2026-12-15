import Image from "next/image";
import { Award, FolderKanban } from "lucide-react";
import content from "./delhiContent";

export default function Introduction() {
    const [lead, boxed, ...rest] = content.intro;

    return (
        <section id="introduction" className="relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
            <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#F58220]/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12">

                {/* LEFT - IMAGE */}
                <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
                    <div className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl border-2 border-[#F58220]" />

                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#E2E7ED] shadow-2xl sm:aspect-square">
                        <Image
                            src="/categories/11.webp"
                            alt="Blue double-sided grocery rack displaying packaged food, grains, spices and household products"
                            fill
                            sizes="(max-width: 1024px) 100vw, 45vw"
                            className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102A43]/60 via-transparent to-transparent" />
                    </div>

                    {/* Floating badges */}
                    <div className="absolute -right-2 top-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-right-6">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220]">
                            <Award size={22} />
                        </span>
                        <div>
                            <p className="text-xl font-extrabold leading-none text-[#102A43]">15+</p>
                            <p className="mt-1 text-xs font-medium text-[#64748B]">Years of Experience</p>
                        </div>
                    </div>

                    <div className="absolute -left-2 bottom-8 flex items-center gap-3 rounded-2xl bg-[#F58220] px-4 py-3 shadow-xl sm:-left-6">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-[#102A43]">
                            <FolderKanban size={22} />
                        </span>
                        <div>
                            <p className="text-xl font-extrabold leading-none text-[#102A43]">5,000+</p>
                            <p className="mt-1 text-xs font-semibold text-[#102A43]/80">Completed Projects</p>
                        </div>
                    </div>
                </div>

                {/* RIGHT - CONTENT */}
                <div className="space-y-5">
                    <p className="border-l-4 border-[#F58220] pl-5 text-lg font-semibold leading-8 text-[#102A43] sm:text-xl sm:leading-9">
                        {lead}
                    </p>

                    <div className="rounded-2xl bg-[#102A43] p-6 sm:p-7">
                        <p className="text-base leading-8 text-white/90 lg:text-[17px]">{boxed}</p>
                    </div>

                    {rest.map((p) => (
                        <p key={p} className="text-base leading-8 text-[#475569] lg:text-[17px]">{p}</p>
                    ))}
                </div>
            </div>
        </section>
    );
}
