import { Layers3, Settings2, Factory, PackageCheck, MapPin } from "lucide-react";
import content from "./gurugramContent";

const icons = [null, null, Layers3, Settings2, Factory, PackageCheck, MapPin];
const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3"];

const splitTitle = (t) => {
    const m = t.match(/^([\d,]+\+)\s+(.*)$/);
    return m ? { figure: m[1], label: m[2] } : { figure: null, label: t };
};

export default function WhyBento() {
    const { title, intro, items } = content.why;

    return (
        <section id="why-arya" className="w-full bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#101D30] sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>
                    <div className="space-y-3 text-sm leading-7 sm:text-base lg:text-[17px] text-[#64748B]">
                        {intro.map((p) => <p key={p}>{p}</p>)}
                    </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
                    {items.map((item, i) => {
                        const { figure, label } = splitTitle(item.title);
                        const Icon = icons[i];
                        
                        return (
                            <div
                                key={item.title}
                                className={`flex flex-col justify-between rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1.5 sm:p-8 ${spans[i]} ${figure ? "border border-[#DCE2EA] border-t-4 border-t-[#F58220]" : "border border-[#DCE2EA]"} bg-[#F1F3F6] text-[#102A43]`}
                            >
                                <div>
                                    {figure ? (
                                        <p className="text-6xl font-extrabold leading-none text-[#F58220] sm:text-7xl" aria-hidden="true">{figure}</p>
                                    ) : (
                                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220]">
                                            {Icon && <Icon size={24} />}
                                        </span>
                                    )}
                                    <h3 className={`mt-4 text-xl font-extrabold leading-snug ${figure ? "sm:text-2xl" : ""}`}>
                                        {item.title}
                                    </h3>
                                </div>
                                <p className={`mt-3 text-sm leading-7 text-[#475569]`}>
                                    {item.text}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
