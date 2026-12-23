import { Ruler, Package, Layers, Palette, Weight } from "lucide-react";
import Blocks, { wrap } from "./Blocks";
import SectionHeading from "./SectionHeading";
import content from "./ghaziabadContent";

const { custom } = content;
const customIcons = [Ruler, Package, Layers, Palette, Weight];

export default function Customisation() {
    return (
        <section className={`${wrap} py-8 md:py-12`}>
            <SectionHeading section={custom} />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {custom.items.map((item, i) => {
                    const Icon = customIcons[i];
                    return (
                        <div key={item.title} className="rounded-2xl border-t-4 border-[#F58220] bg-[#F1F5F9] p-5">
                            <Icon size={28} className="mb-3 text-[#F58220]" />
                            <h3 className="mb-2 font-semibold text-[#102A43]">{item.title}</h3>
                            <Blocks blocks={item.blocks} className="text-[#475569] !leading-6 md:!text-sm" />
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
