import { Ruler, ListChecks, Weight, LayoutGrid, PaintBucket, Repeat } from "lucide-react";
import content from "./delhiContent";

const icons = [Ruler, ListChecks, Weight, LayoutGrid, PaintBucket, Repeat];

export default function SelectionGuide() {
    const { title, intro, steps } = content.select;

    return (
        <section id="how-to-select" className="w-full bg-[#F3F5F7] py-10 sm:py-14">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="mb-10 max-w-[900px]">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>
                    {intro.map((p) => (
                        <p key={p} className="mt-4 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">{p}</p>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {steps.map((step, index) => {
                        const Icon = icons[index];
                        return (
                            <div
                                key={step.title}
                                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220] hover:shadow-xl"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220]">
                                        <Icon size={24} />
                                    </span>
                                    <span className="text-4xl font-extrabold text-[#102A43]/10">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>
                                <h3 className="text-xl font-extrabold leading-snug text-[#102A43]">
                                    {index + 1}. {step.title}
                                </h3>
                                <div className="mt-3 space-y-3 text-sm leading-7 text-[#475569]">
                                    {step.paras.map((p) => <p key={p}>{p}</p>)}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
