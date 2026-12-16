import content from "./delhiContent";

// "15+ Years of Industry Experience" -> big figure + label (full title text is unchanged)
const splitTitle = (t) => {
    const m = t.match(/^([\d,]+\+)\s+(.*)$/);
    return m ? { figure: m[1], label: m[2] } : { figure: null, label: t };
};

export default function WhyChoose() {
    const { title, intro, items } = content.why;

    return (
        <section id="why-arya" className="scroll-mt-28 border-t-[6px] border-[#102A43] py-12 lg:py-16">
            <div className="bg-[#101D30] px-5 py-10 text-[#FFFFFF] sm:px-8 lg:px-12 lg:py-14">
                <h2 className="max-w-[900px] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                    {title}
                </h2>
                <div className="mt-5 max-w-[760px] space-y-3 text-sm leading-7 sm:text-base lg:text-[17px] text-[#B7C5D8]">
                    {intro.map((p) => <p key={p}>{p}</p>)}
                </div>

                <div className="mt-10 grid grid-cols-1 border-t border-[#FFFFFF]/25 md:grid-cols-2">
                    {items.map((item, index) => {
                        const { figure, label } = splitTitle(item.title);
                        return (
                            <div
                                key={item.title}
                                className={`border-b border-[#FFFFFF]/25 py-6 md:px-6 ${index % 2 === 0 ? "md:border-r md:pl-0" : "md:pr-0"}`}
                            >
                                <div className="flex items-baseline gap-3">
                                    <span className="text-xs text-[#F58220]">{String(index + 1).padStart(2, "0")}</span>
                                    {figure && <span className="text-5xl font-bold leading-none text-[#F58220]">{figure}</span>}
                                    <h3 className={`font-extrabold leading-snug ${figure ? "text-lg" : "text-xl"}`}>
                                        <span className="sr-only">{figure ? `${figure} ` : ""}</span>
                                        {label}
                                    </h3>
                                </div>
                                <p className="mt-3 text-sm leading-7 text-[#B7C5D8]">{item.text}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
