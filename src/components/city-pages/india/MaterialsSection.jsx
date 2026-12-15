import { Check } from "lucide-react";

const considerations = [
    "Material type and thickness.",
    "Frame and support construction.",
    "Shelf dimensions.",
    "Shelf load capacity.",
    "Surface finish and colour.",
    "Required shelf accessories.",
    "Installation and placement requirements.",
];

export default function MaterialsSection() {
    return (
        <section id="materials" className="w-full bg-[#102A43] py-10 text-white sm:py-14">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-12">

                <div>
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                        Materials, Construction and Finish of{" "}
                        <span className="text-[#F58220]">Grocery Display Racks</span>
                    </h2>

                    <div className="mt-5 space-y-4 text-sm leading-7 text-slate-300 sm:text-base lg:text-[17px]">
                        <p>
                            Material selection is an important consideration when purchasing
                            retail shelving. A rack should be suitable for the products it will
                            display and the conditions in which it will be used.
                        </p>
                        <p>
                            Metal shelving is a practical option for many grocery and
                            supermarket applications because it offers a structured framework
                            for product storage and display.
                        </p>
                        <p>
                            Mild steel, commonly referred to as MS, is used in some of Arya
                            Insulation&apos;s product configurations. For example, our listed
                            grocery wall rack uses an MS structure with a powder-coated finish.
                        </p>
                        <p>
                            The final construction and surface treatment may vary depending on
                            the particular rack model and its specifications.
                        </p>
                    </div>
                </div>

                <div className="self-start rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
                    <p className="mb-5 text-lg font-bold text-white">
                        When discussing your order, consider these details:
                    </p>
                    <ul className="space-y-3">
                        {considerations.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-sm text-white/90 sm:text-base">
                                <Check size={19} className="mt-1 shrink-0 text-[#F58220]" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 border-t border-white/15 pt-5 text-sm leading-7 text-slate-300">
                        A clear understanding of these specifications helps ensure that your
                        shelving arrangement is suitable for your retail application.
                    </p>
                </div>
            </div>
        </section>
    );
}
