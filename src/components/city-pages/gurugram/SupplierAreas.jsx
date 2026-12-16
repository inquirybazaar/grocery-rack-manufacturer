import { Store, Boxes, ClipboardList, Truck } from "lucide-react";
import content from "./gurugramContent";

const icons = [Store, Boxes, ClipboardList, Truck];

export default function SupplierAreas() {
    const { title, paras } = content.supplier;
    const [lead, ...notes] = paras;

    return (
        <section id="across-gurgaon" className="w-full bg-[#F1F3F6] py-12 sm:py-16">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:px-12">

                <div>
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#101D30] sm:text-4xl lg:text-[46px]">
                        {title}
                    </h2>
                    <p className="mt-6 rounded-3xl border border-[#DCE2EA] border-l-[6px] border-l-[#F58220] bg-white p-6 text-lg font-semibold leading-8 sm:text-xl sm:leading-9 text-[#102A43] sm:p-8">
                        {lead}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {notes.map((note, i) => {
                        const Icon = icons[i];
                        return (
                            <div key={note} className="rounded-2xl border border-[#DCE2EA] bg-white p-5 transition-all duration-300 hover:border-[#F58220] hover:shadow-lg">
                                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#102A43] text-[#F58220]">
                                    <Icon size={20} />
                                </span>
                                <p className="text-sm leading-7 text-[#475569] sm:text-base">{note}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
