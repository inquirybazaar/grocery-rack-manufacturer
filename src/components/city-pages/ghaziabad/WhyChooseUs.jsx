import { Boxes, Ruler, Factory, PackageCheck, MapPin } from "lucide-react";
import Blocks, { wrap } from "./Blocks";
import SectionHeading from "./SectionHeading";
import content from "./ghaziabadContent";

const { why } = content;
const icons = [Boxes, Ruler, Factory, PackageCheck, MapPin];

export default function WhyChooseUs() {
    const stats = why.items.slice(0, 2);
    const reasons = why.items.slice(2);

    return (
        <section className={`${wrap} py-8 md:py-12`}>
            <div className="mb-6 [&_*]:!max-w-none [&_*]:!columns-1 [&_.grid]:!grid-cols-1">
                <SectionHeading section={why} />
            </div>

            <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">
                <div className="flex flex-col divide-y divide-white/15 rounded-3xl bg-[#102A43] px-6 md:px-8">
                    {stats.map((stat) => {
                        const [figure, ...label] = stat.title.split(" ");
                        return (
                            <div key={stat.title} className="flex flex-1 flex-col justify-center py-6">
                                <h3 className="mb-3">
                                    <span className="block text-6xl font-bold leading-none tracking-tight text-[#F58220] md:text-7xl">{figure}</span>
                                    <span className="mt-2 block text-xl font-semibold text-white">{label.join(" ")}</span>
                                </h3>
                                <Blocks blocks={stat.blocks} className="text-white/80 md:!text-sm" />
                            </div>
                        );
                    })}
                </div>

                <div className="grid gap-px overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#E2E8F0] sm:grid-cols-2">
                    {reasons.map((reason, i) => {
                        const Icon = icons[i % icons.length];
                        return (
                            <div key={reason.title} className="group bg-white p-5 transition-colors hover:bg-[#FFF7ED] sm:last:odd:col-span-2 md:p-6">
                                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F58220]/10 text-[#F58220] transition-colors group-hover:bg-[#F58220] group-hover:text-white">
                                    <Icon size={22} aria-hidden="true" />
                                </span>
                                <h3 className="mb-2 text-lg font-semibold leading-snug text-[#102A43]">{reason.title}</h3>
                                <Blocks blocks={reason.blocks} className="text-[#475569] !leading-6 md:!text-sm" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}