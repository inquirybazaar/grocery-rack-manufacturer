import content from "./delhiContent";

export default function SupplierSection() {
    const { title, paras } = content.supplier;
    const [lead, ...rest] = paras;

    return (
        <section id="delhi-supplier" className="relative w-full overflow-hidden bg-[#102A43] py-10 text-white sm:py-14">
            <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-[#F58220]/10 blur-[100px]" />

            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:px-12">
                <div>
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
                        {title}
                    </h2>
                    <p className="mt-5 border-l-4 border-[#F58220] pl-5 text-base font-medium leading-7 text-white/90 sm:text-lg">
                        {lead}
                    </p>
                </div>

                <div className="space-y-4 text-sm leading-7 text-slate-300 sm:text-base lg:text-[17px]">
                    {rest.map((p) => <p key={p}>{p}</p>)}
                </div>
            </div>
        </section>
    );
}
