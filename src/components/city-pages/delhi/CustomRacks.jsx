import content from "./delhiContent";

export default function CustomRacks() {
    const { title, intro, items, closing } = content.custom;

    return (
        <section id="custom-racks" className="scroll-mt-28 border-t-[6px] border-[#102A43] py-12 lg:py-16">
            <h2 className="max-w-[900px] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                {title}
            </h2>
            <div className="mt-5 max-w-[820px] space-y-4 text-sm leading-7 sm:text-base lg:text-[17px] text-[#334155]">
                <p>{intro[0]}</p>
                <p>{intro[1]}</p>
            </div>

            {/* Spec sheet */}
            <div className="mt-10 border-2 border-[#102A43] bg-[#F1F3F6] shadow-[8px_8px_0_#102A43]">
                <p className="border-b-2 border-[#102A43] bg-[#102A43] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#FFFFFF] sm:px-7">
                    {intro[2]}
                </p>

                <dl>
                    {items.map((item, i) => (
                        <div
                            key={item.label}
                            className="grid grid-cols-1 gap-1 border-b border-[#102A43]/30 px-5 py-4 last:border-b-0 sm:grid-cols-[220px_1fr] sm:gap-6 sm:px-7"
                        >
                            <dt className="text-lg font-extrabold text-[#102A43]">
                                <span className="mr-3 text-xs text-[#B54720]">{String(i + 1).padStart(2, "0")}</span>
                                {item.label}
                            </dt>
                            <dd className="text-[15px] leading-7 text-[#334155]">{item.text}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <p className="mt-8 border-l-[6px] border-[#F58220] pl-5 text-sm leading-7 sm:text-base lg:text-[17px] text-[#102A43]">
                {closing}
            </p>
        </section>
    );
}
