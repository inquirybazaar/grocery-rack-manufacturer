import { Check } from "lucide-react";
import Blocks, { wrap, h2 } from "./Blocks";
import Rise from "./Rise";
import content from "./ghaziabadContent";

const { quote } = content;
const img = (n) => `/categories/${n}.webp`;

export default function QuotationSteps() {
    const at = quote.blocks.findIndex((b) => b.ol);
    return (
        <section className="bg-[#F8FAFC] py-8 md:py-12">
            <div className={`${wrap} grid gap-6 lg:grid-cols-[0.8fr_1.2fr]`}>
                <div className="self-start lg:sticky lg:top-24">
                    <h2 className={`${h2} text-[#102A43]`}>{quote.title}</h2>
                    <Blocks blocks={quote.blocks.slice(0, at)} className="my-5 text-[#475569]" />
                    <img src={img(25)} alt="Grocery counter and display racks" loading="lazy" className="h-48 w-full rounded-2xl bg-white object-contain p-4" />
                </div>
                <div className="grid content-start gap-3 sm:grid-cols-2">
                    {quote.blocks[at].ol.map((step, i) => (
                        <Rise key={i} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm">
                            <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-white"><Check size={20} /></span>
                            <Blocks blocks={[{ p: step }]} />
                        </Rise>
                    ))}
                    <Blocks blocks={quote.blocks.slice(at + 1)} className="self-center text-[#475569]" />
                </div>
            </div>
        </section>
    );
}
