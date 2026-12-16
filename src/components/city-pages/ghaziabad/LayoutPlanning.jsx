import Blocks, { wrap } from "./Blocks";
import SectionHeading from "./SectionHeading";
import content from "./ghaziabadContent";

const { layout } = content;

export default function LayoutPlanning() {
    return (
        <section className="bg-[#102A43] py-8 md:py-12">
            <div className={wrap}>
                <SectionHeading section={layout} dark />
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {layout.items.map((step) => (
                        <div key={step.title} className="rounded-2xl bg-white p-5">
                            <h3 className="mb-2 border-b-2 border-dashed border-[#F58220] pb-2 font-semibold text-[#102A43]">{step.title}</h3>
                            <Blocks blocks={step.blocks} className="text-[#475569] !leading-6 md:!text-sm" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
