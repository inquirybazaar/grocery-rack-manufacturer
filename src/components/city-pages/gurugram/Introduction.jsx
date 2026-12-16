import content from "./gurugramContent";

export default function Introduction() {
    const [lead, ...rest] = content.intro;

    return (
        <section id="introduction" className="w-full bg-[#F1F3F6] py-12 sm:py-16">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:px-12">

                {/* Lead panel */}
                <div className="relative overflow-hidden rounded-3xl border border-[#DCE2EA] border-l-[6px] border-l-[#F58220] bg-white p-8 sm:p-10 lg:self-start">
                    <span aria-hidden="true" className="absolute -right-6 -top-10 select-none text-[200px] font-extrabold leading-none text-[#102A43]/[0.06]">
                        “
                    </span>
                    <span className="relative mb-6 block h-1.5 w-16 rounded-full bg-[#F58220]" />
                    <p className="relative text-lg font-semibold leading-8 sm:text-xl sm:leading-9 text-[#102A43]">
                        {lead}
                    </p>
                </div>

                {/* Supporting paragraphs */}
                <div className="divide-y divide-[#DCE2EA] rounded-3xl border border-[#DCE2EA] bg-white">
                    {rest.map((p, i) => (
                        <div key={p} className="flex gap-4 p-5 sm:gap-5 sm:p-6">
                            <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rotate-45 bg-[#F58220]" />
                            <p className="text-sm leading-7 sm:text-base lg:text-[17px] text-[#475569]">{p}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
