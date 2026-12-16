import Blocks, { wrap, h2 } from "./Blocks";
import content from "./ghaziabadContent";

const { intro, audience, custom, layout, project, areas, why, quote } = content;

export function Overview() {
    return (
        <section className={`${wrap} py-12 md:py-20`}>
            <div className="border-l-8 border-[#F58220] pl-6 md:pl-10">
                <Blocks blocks={intro.blocks.slice(1)} className="text-[#475569] md:columns-2 md:gap-12" />
            </div>
        </section>
    );
}

/* Rack types laid out as stacked shelf bays */
export function RackShelves() {
    return (
        <section className="bg-[#F8FAFC] py-12 md:py-20">
            <div className={wrap}>
                <h2 className={`${h2} max-w-4xl text-[#102A43]`}>{audience.title}</h2>
                <Blocks blocks={audience.blocks} className="mt-6 max-w-4xl text-[#475569]" />
                <div className="mt-10 gap-8 lg:columns-2">
                    {audience.items.map((rack) => (
                        <article key={rack.title} className="mb-10 break-inside-avoid border-x-4 border-b-[14px] border-[#102A43] bg-white px-6 pt-6 pb-6">
                            <h3 className="mb-4 border-b-2 border-dashed border-[#F58220] pb-3 text-xl font-semibold text-[#102A43]">{rack.title}</h3>
                            <Blocks blocks={rack.blocks} />
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* Spec sheet under a measuring-tape edge */
export function FitSheet() {
    return (
        <section className={`${wrap} py-12 md:py-20`}>
            <h2 className={`${h2} text-[#102A43]`}>{custom.title}</h2>
            <Blocks blocks={custom.blocks} className="mt-6 max-w-4xl text-[#475569]" />
            <div aria-hidden className="mt-10 h-5 border-b-2 border-[#102A43] bg-[repeating-linear-gradient(90deg,#F58220_0_2px,transparent_2px_14px)]" />
            {custom.items.map((item) => (
                <div key={item.title} className="grid gap-3 border-b border-[#E2E8F0] py-7 md:grid-cols-[1fr_2fr]">
                    <h3 className="text-lg font-semibold text-[#102A43]">{item.title}</h3>
                    <Blocks blocks={item.blocks} />
                </div>
            ))}
        </section>
    );
}

/* Six steps arranged as zones on a store floor plan */
export function FloorPlan() {
    return (
        <section className="bg-[#102A43] py-12 text-white md:py-20">
            <div className={wrap}>
                <h2 className={h2}>{layout.title}</h2>
                <Blocks blocks={layout.blocks} className="mt-6 max-w-4xl text-white/80" />
                <div className="mt-10 grid gap-px border-4 border-white/70 bg-white/30 md:grid-cols-2 lg:grid-cols-3">
                    {layout.items.map((zone) => (
                        <div key={zone.title} className="bg-[#102A43] p-7">
                            <h3 className="mb-4 text-lg font-semibold text-[#F58220]">{zone.title}</h3>
                            <Blocks blocks={zone.blocks} className="text-white/80" />
                        </div>
                    ))}
                </div>
                {/* Doorway in the bottom wall */}
                <div aria-hidden className="mx-auto -mt-1 h-1 w-24 bg-[#102A43]" />
            </div>
        </section>
    );
}

export function LocalProject() {
    return (
        <section className={`${wrap} py-12 md:py-20`}>
            <img src="/projects/3.jpeg" alt="Retail shelving installation project in Ghaziabad" className="h-[260px] w-full rounded-2xl object-cover md:h-[480px]" />
            <div className="relative mx-4 -mt-16 rounded-2xl border-t-8 border-[#F58220] bg-white p-6 shadow-xl md:ml-auto md:mr-10 md:-mt-40 md:max-w-2xl md:p-10">
                <h2 className="mb-5 text-2xl font-semibold text-[#102A43] md:text-3xl">{project.title}</h2>
                <Blocks blocks={project.blocks} />
            </div>
        </section>
    );
}

/* Localities as shopfronts with striped awnings */
export function AreaShopfronts() {
    return (
        <section className="bg-[#F8FAFC] py-12 md:py-20">
            <div className={wrap}>
                <h2 className={`${h2} text-[#102A43]`}>{areas.title}</h2>
                <Blocks blocks={areas.blocks} className="mt-6 max-w-4xl text-[#475569]" />
                <div className="mt-10 flex flex-wrap justify-center gap-6">
                    {areas.items.map((area) => (
                        <article key={area.title} className="w-full bg-white md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                            <div aria-hidden className="h-10 rounded-t-xl bg-[repeating-linear-gradient(90deg,#F58220_0_28px,#102A43_28px_56px)]" />
                            <div className="border-x border-b border-[#E2E8F0] p-6">
                                <h3 className="mb-4 text-center text-lg font-semibold text-[#102A43]">{area.title}</h3>
                                <Blocks blocks={area.blocks} />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* Reasons set out like an itemised shop bill */
export function ShopBill() {
    return (
        <section className="bg-white py-12 md:py-20">
            <div className="mx-auto max-w-3xl border-2 border-[#102A43] px-6 py-10 max-md:mx-4 md:px-12">
                <h2 className="text-center text-3xl font-semibold text-[#102A43] md:text-4xl">{why.title}</h2>
                <Blocks blocks={why.blocks} className="mt-6 text-center text-[#475569]" />
                {why.items.map((reason) => (
                    <div key={reason.title} className="mt-6 border-t-2 border-dotted border-[#CBD5E1] pt-6">
                        <h3 className="mb-2 text-lg font-semibold text-[#F58220]">{reason.title}</h3>
                        <Blocks blocks={reason.blocks} />
                    </div>
                ))}
            </div>
        </section>
    );
}

/* Quotation checklist as a connected path */
export function QuotePath() {
    const [before, list, after] = [quote.blocks.filter((b, i) => i < quote.blocks.findIndex((x) => x.ol)), quote.blocks.find((b) => b.ol), quote.blocks.slice(quote.blocks.findIndex((b) => b.ol) + 1)];
    return (
        <section className={`${wrap} py-12 md:py-20`}>
            <h2 className={`${h2} text-[#102A43]`}>{quote.title}</h2>
            <Blocks blocks={before} className="mt-6 max-w-4xl text-[#475569]" />
            <ol className="mt-10 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {list.ol.map((step, i) => (
                    <li key={i} className="border-t-4 border-[#102A43] pr-6">
                        <span className="-mt-[22px] mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#F58220] font-bold text-[#102A43]">{i + 1}</span>
                        <Blocks blocks={[{ p: step }]} />
                    </li>
                ))}
            </ol>
            <Blocks blocks={after} className="mt-8 max-w-4xl text-[#475569]" />
        </section>
    );
}
