import Blocks, { wrap } from "./Blocks";
import Rise from "./Rise";
import content from "./ghaziabadContent";

const { intro } = content;
const img = (n) => `/categories/${n}.webp`;

export default function Overview() {
    return (
        <section className={`${wrap} grid items-center gap-8 py-8 md:py-12 lg:grid-cols-2`}>
            <Rise className="grid grid-cols-2 gap-4">
                <img src={img(5)} alt="Fresh produce and grocery aisles" className="col-span-2 h-44 w-full rounded-2xl object-cover" />
                <img src={img(9)} alt="Organised grocery store shelving" className="h-32 w-full rounded-2xl object-cover" />
                <div className="flex flex-col justify-center rounded-2xl bg-[#F58220] p-6 text-[#102A43]">
                    <span className="text-4xl font-extrabold md:text-5xl">5000+</span>
                    <span className="mt-1 text-sm font-semibold">completed projects</span>
                </div>
            </Rise>
            <Blocks blocks={intro.blocks.slice(1)} />
        </section>
    );
}
