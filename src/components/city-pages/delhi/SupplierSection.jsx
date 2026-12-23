import content from "./delhiContent";

export default function SupplierSection() {
    const { title, paras } = content.supplier;
    const [lead, ...rest] = paras;

    return (
        <section id="across-delhi" className="scroll-mt-28 border-t-[6px] border-[#102A43] py-12 lg:py-16">
            <div className="border-2 border-[#102A43] bg-[#102A43] p-6 text-white sm:p-10">
                <h2 className="max-w-[820px] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                    {title}
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
                    <p className="text-sm leading-7 sm:text-base lg:text-[17px]">{lead}</p>
                    <div className="space-y-4 text-sm leading-7 sm:text-base lg:text-[17px] text-white/90">
                        {rest.map((p) => <p key={p}>{p}</p>)}
                    </div>
                </div>
            </div>
        </section>
    );
}
