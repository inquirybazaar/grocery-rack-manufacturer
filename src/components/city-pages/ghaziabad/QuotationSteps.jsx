import Blocks, { wrap, h2 } from "./Blocks";
import Rise from "./Rise";
import content from "./ghaziabadContent";

const { quote } = content;
const img = (n) => `/categories/${n}.webp`;

// "Business Location: Share your..." -> title + description
const splitStep = ([first, ...rest]) => {
    const colon = typeof first === "string" ? first.indexOf(":") : -1;
    if (colon === -1) return { title: null, parts: [first, ...rest] };
    return { title: first.slice(0, colon), parts: [first.slice(colon + 1).trimStart(), ...rest] };
};

export default function QuotationSteps() {
    const at = quote.blocks.findIndex((b) => b.ol);
    const steps = quote.blocks[at].ol;

    return (
        <section className="bg-[#F8FAFC] py-8 md:py-12">
            <div className={wrap}>
                <header className="mb-6">
                    <h2 className={`${h2} mb-3 text-[#102A43]`}>{quote.title}</h2>
                    <Blocks blocks={quote.blocks.slice(0, at)} />
                </header>

                <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">
                    <div className="relative min-h-80 rounded-2xl border border-[#E2E8F0] bg-white">
                        <img src={img(25)} alt="Grocery counter and display racks" loading="lazy" className="absolute inset-0 !h-full w-full object-contain p-5" />
                    </div>

                    <ol className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
                        {steps.map((step, i) => {
                            const { title, parts } = splitStep(step);
                            return (
                                <li key={i} className="border-b border-[#E2E8F0] last:border-b-0">
                                    <Rise className="grid grid-cols-[auto_1fr] items-start gap-x-4 px-4 py-3 md:px-5 xl:grid-cols-[auto_220px_1fr]">
                                        <span aria-hidden="true" className="row-span-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#F58220] text-sm font-semibold text-[#102A43] xl:row-span-1">{i + 1}</span>
                                        {title && <h3 className="pt-0.5 font-semibold text-[#102A43]">{title}</h3>}
                                        <Blocks blocks={[{ p: parts }]} className={`text-[#475569] ${title ? "" : "xl:col-span-2"}`} />
                                    </Rise>
                                </li>
                            );
                        })}
                    </ol>
                </div>

                <div className="mt-4 rounded-2xl bg-[#102A43] px-5 py-4">
                    <Blocks blocks={quote.blocks.slice(at + 1)} className="text-white" />
                </div>
            </div>
        </section>
    );
}