import content from "./gurugramContent";

export default function LayoutPlanner() {
    const { title, intro, steps } = content.layout;

    return (
        <section id="layout-planning" className="relative w-full bg-white py-12 sm:py-16">
            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">

                {/* Sticky heading */}
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#101D30] sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>
                    <div className="mt-5 space-y-3 text-sm leading-7 sm:text-base lg:text-[17px] text-[#64748B]">
                        {intro.map((p) => <p key={p}>{p}</p>)}
                    </div>
                    <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F58220]" />
                </div>

                {/* Stacking cards */}
                <ol className="space-y-5">
                    {steps.map((step, i) => (
                        <li
                            key={step.title}
                            className="rounded-3xl border border-[#DCE2EA] bg-[#F1F3F6] p-6 text-[#102A43] shadow-xl md:sticky sm:p-8"
                            style={{ top: `${104 + i * 18}px` }}
                        >
                            <div className="flex items-start gap-5">
                                <span className="text-5xl font-extrabold leading-none text-[#F58220] sm:text-6xl">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <div>
                                    <h3 className="text-xl font-extrabold leading-snug sm:text-2xl">{step.title}</h3>
                                    <div className="mt-3 space-y-3 text-sm leading-7 text-[#475569] sm:text-base">
                                        {step.paras.map((p) => <p key={p}>{p}</p>)}
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
