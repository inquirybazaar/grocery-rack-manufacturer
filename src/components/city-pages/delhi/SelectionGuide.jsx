import content from "./delhiContent";

export default function SelectionGuide() {
    const { title, intro, steps } = content.select;

    return (
        <section id="how-to-select" className="scroll-mt-28 border-t-[6px] border-[#102A43] py-12 lg:py-16">
            <h2 className="max-w-[900px] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                {title}
            </h2>
            <div className="mt-5 max-w-[820px] space-y-4 text-sm leading-7 sm:text-base lg:text-[17px] text-[#334155]">
                {intro.map((p) => <p key={p}>{p}</p>)}
            </div>

            <ol className="relative mt-10 ml-4 border-l-2 border-dashed border-[#102A43]/50 sm:ml-5">
                {steps.map((step, index) => (
                    <li key={step.title} className="relative pb-10 pl-8 last:pb-0 sm:pl-12">
                        <span className="absolute -left-[19px] top-0 flex h-9 w-9 items-center justify-center border-2 border-[#102A43] bg-[#F58220] text-sm font-bold text-[#102A43]">
                            {index + 1}
                        </span>

                        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[260px_1fr] lg:gap-10">
                            <h3 className="text-xl font-extrabold leading-snug sm:text-2xl">{step.title}</h3>
                            <div className="space-y-3 text-sm leading-7 sm:text-base lg:text-[17px] text-[#334155]">
                                {step.paras.map((p) => <p key={p}>{p}</p>)}
                            </div>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
