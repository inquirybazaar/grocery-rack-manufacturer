import Blocks, { wrap } from "./Blocks";
import SectionHeading from "./SectionHeading";
import content from "./ghaziabadContent";

const { audience } = content;
const rackImages = [13, 11, 21, 12, 16, 22, 23, 15, 24, 25];
const img = (n) => `/categories/${n}.webp`;

export default function RackTypes() {
    return (
        <section className="bg-[#F8FAFC] py-8 md:py-12">
            <div className={wrap}>
            <div className="mb-6 [&_*]:!max-w-none [&_*]:!columns-1 [&_.grid]:!grid-cols-1">
    <SectionHeading section={audience} />
</div>
                <div className="grid gap-4 lg:grid-cols-2">
                    {audience.items.map((rack, i) => (
                        <article key={rack.title} className="group rounded-2xl border border-[#E2E8F0] bg-white p-5 transition hover:border-[#F58220] hover:shadow-lg">
                            <img src={img(rackImages[i])} alt={rack.title.replace(/^\d+\.\s*/, "")} loading="lazy" className="float-right mb-2 ml-4 h-32 w-24 object-contain transition group-hover:scale-105 sm:h-48 sm:w-36" />
                            <h3 className="mb-3 text-lg font-semibold text-[#102A43]">{rack.title}</h3>
                            <Blocks blocks={rack.blocks} className="text-[#475569] !leading-6 md:!text-sm" />
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
