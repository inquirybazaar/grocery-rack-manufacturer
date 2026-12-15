import { Ruler, Boxes, Maximize, LayoutGrid, PaintBucket } from "lucide-react";
import content from "./delhiContent";

const icons = [Ruler, Boxes, Maximize, LayoutGrid, PaintBucket];

export default function CustomRacks() {
    const { title, intro, items, closing } = content.custom;

    return (
        <section id="custom-racks" className="relative w-full overflow-hidden bg-white py-10 sm:py-14 lg:py-16">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-12">

                {/* Left: text */}
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>

                    <div className="mt-5 space-y-4 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">
                        <p>{intro[0]}</p>
                        <p>{intro[1]}</p>
                    </div>

                    <p className="mt-6 border-l-4 border-[#F58220] pl-5 text-base font-semibold leading-7 text-[#102A43] sm:text-lg">
                        {closing}
                    </p>
                </div>

                {/* Right: details */}
                <div>
                    <p className="mb-4 text-base font-semibold text-[#102A43] sm:text-lg">{intro[2]}</p>

                    <div className="space-y-3">
                        {items.map((item, index) => {
                            const Icon = icons[index];
                            return (
                                <div
                                    key={item.label}
                                    className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-all duration-300 hover:border-[#F58220] hover:shadow-lg"
                                >
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220]">
                                        <Icon size={22} />
                                    </span>
                                    <p className="text-sm leading-7 text-[#475569] sm:text-base">
                                        <strong className="block text-base font-extrabold text-[#102A43] sm:text-lg">{item.label}</strong>
                                        {item.text}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
