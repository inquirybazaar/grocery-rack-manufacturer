import { Award, FolderKanban, Layers3, Settings2, Factory, PackageCheck, MapPin } from "lucide-react";
import content from "./delhiContent";

const icons = [Award, FolderKanban, Layers3, Settings2, Factory, PackageCheck, MapPin];

export default function WhyChoose() {
    const { title, intro, items } = content.why;

    return (
        <section id="why-choose-us" className="w-full bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="mb-10 max-w-[900px]">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>
                    {intro.map((p) => (
                        <p key={p} className="mt-4 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">{p}</p>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {items.map((item, index) => {
                        const Icon = icons[index];
                        return (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220] hover:shadow-xl"
                            >
                                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220]">
                                    <Icon size={24} />
                                </span>
                                <h3 className="text-lg font-extrabold text-[#102A43]">{item.title}</h3>
                                <p className="mt-2 text-sm leading-7 text-[#475569]">{item.text}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
