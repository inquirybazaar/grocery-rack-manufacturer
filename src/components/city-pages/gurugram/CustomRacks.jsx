import { Ruler, Layers3, Hammer, Puzzle } from "lucide-react";
import content from "./gurugramContent";

const icons = [Ruler, Layers3, Hammer, Puzzle];

export default function CustomRacks() {
    const { title, intro, items } = content.custom;

    return (
        <section id="custom-racks" className="w-full bg-[#F1F3F6] py-12 sm:py-16">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#101D30] sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>
                    <div className="space-y-3 text-sm leading-7 sm:text-base lg:text-[17px] text-[#64748B]">
                        <p>{intro[0]}</p>
                        <p>{intro[1]}</p>
                        <p className="border-l-4 border-[#F58220] pl-4 font-bold text-[#102A43]">{intro[2]}</p>
                    </div>
                </div>

                {/* Window-pane grid */}
                <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#DCE2EA] bg-white md:grid-cols-2">
                    {items.map((item, i) => {
                        const Icon = icons[i];
                        return (
                            <div
                                key={item.title}
                                className={`group p-7 transition-colors duration-300 hover:bg-[#F8FAFC] sm:p-9 ${i % 2 === 0 ? "md:border-r" : ""} ${i < 2 ? "border-b" : i === 2 ? "border-b md:border-b-0" : ""} border-[#DCE2EA]`}
                            >
                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#102A43] text-[#F58220] transition-transform duration-300 group-hover:scale-110">
                                    <Icon size={26} />
                                </span>
                                <h3 className="mt-5 text-xl font-extrabold leading-snug text-[#101D30] sm:text-2xl">{item.title}</h3>
                                <div className="mt-3 space-y-3 text-sm leading-7 text-[#475569] sm:text-base">
                                    {item.paras.map((p) => <p key={p}>{p}</p>)}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
