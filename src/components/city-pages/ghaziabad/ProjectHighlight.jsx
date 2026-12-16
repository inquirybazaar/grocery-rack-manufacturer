import Blocks, { wrap } from "./Blocks";
import Rise from "./Rise";
import content from "./ghaziabadContent";

const { project } = content;

export default function ProjectHighlight() {
    const [intro, ...rest] = project.blocks;
    const closing = rest.pop();

    return (
        <section className="bg-[#F8FAFC] py-8 md:py-12">
            <div className={wrap}>
                <Rise className="overflow-hidden rounded-2xl bg-[#102A43]">
                    <div className="grid lg:grid-cols-[3fr_2fr]">
                        <div className="p-5 md:p-8">
                            <h2 className="text-balance text-2xl font-semibold leading-tight text-white md:text-4xl">{project.title}</h2>
                          
                            <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                {rest.map((block, i) => (
                                    <div key={i} className="rounded-xl border border-white/15 bg-white/5 p-4 sm:last:odd:col-span-2">
                                        <Blocks blocks={[block]} className="text-white/85 md:!text-sm" />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative min-h-64">
                            <img src="/projects/3.jpeg" alt="Retail shelving with blue storage crates" loading="lazy" className="absolute inset-0 !h-full w-full object-cover" />
                        </div>
                    </div>
                    {closing && (
                        <div className="border-t border-white/15 bg-white/5 px-5 py-4 md:px-8">
                            <Blocks blocks={[closing]} className="text-white" />
                        </div>
                    )}
                </Rise>
            </div>
        </section>
    );
}