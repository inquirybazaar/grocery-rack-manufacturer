import content from "./noidaContent";
import { h2, body, wrap } from "./ui";

const { title, intro, steps } = content.layout;

export default function FloorWalk() {
    return (
        <section id="layout-planning" className="bg-[#102A43] py-12 text-white sm:py-16">
            <div className={wrap}>
                <h2 className={`mx-auto max-w-[900px] text-center ${h2}`}>{title}</h2>
                <div className={`mx-auto mt-5 max-w-[860px] space-y-3 text-center text-white/80 ${body}`}>
                    {intro.map((p) => <p key={p}>{p}</p>)}
                </div>

                {/* Walking path through the store */}
                <ol className="mx-auto mt-12 max-w-[1100px]">
                    {steps.map((step, i) => {
                        const right = i % 2 === 1;
                        return (
                            <li key={step.title} className={`relative border-dashed border-[#F58220] py-6 pl-12 md:w-1/2 ${right ? "border-l-2 md:ml-[50%] md:pl-16" : "border-l-2 md:border-l-0 md:border-r-2 md:pl-0 md:pr-16 md:text-right"}`}>
                                <span className={`absolute -left-5 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#F58220] text-base font-extrabold text-[#102A43] ${right ? "" : "md:left-auto md:-right-5"}`}>
                                    {i + 1}
                                </span>
                                <h3 className="text-xl font-extrabold leading-snug">{step.title}</h3>
                                <div className="mt-3 space-y-2 text-sm leading-7 text-white/80">
                                    {step.text.map((p) => <p key={p}>{p}</p>)}
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
