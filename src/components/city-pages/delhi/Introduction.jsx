import content from "./delhiContent";

const stats = [
    { value: "15+", label: "Years of Experience" },
    { value: "5,000+", label: "Completed Projects" },
];

export default function Introduction() {
    const [lead, ...rest] = content.intro;

    return (
        <section id="overview" className="scroll-mt-28 py-12 lg:py-16">
<p className="text-lg font-semibold leading-8 text-[#102A43] sm:text-xl sm:leading-9">
    {lead}
</p>
   
            <div className="mt-8 space-y-4 text-sm leading-7 sm:text-base lg:text-[17px] text-[#334155] md:columns-2 md:gap-10 md:space-y-0 [&>p]:break-inside-avoid md:[&>p+p]:mt-4">
                {rest.map((p) => <p key={p}>{p}</p>)}
            </div>

            <dl className="mt-10 grid grid-cols-2 border-y-2 border-[#102A43]">
                {stats.map((s, i) => (
                    <div key={s.label} className={`flex flex-col py-5 ${i === 0 ? "border-r-2 border-[#102A43] pr-5" : "pl-5 sm:pl-8"}`}>
                        <dt className="order-2 mt-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#64748B]">{s.label}</dt>
                        <dd className="text-4xl font-extrabold leading-none text-[#B54720] sm:text-6xl">{s.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
