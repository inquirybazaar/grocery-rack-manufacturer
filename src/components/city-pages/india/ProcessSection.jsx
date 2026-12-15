import { ClipboardList, PencilRuler, Hammer, Truck } from "lucide-react";

const steps = [
    {
        icon: ClipboardList,
        title: "Step 1: Understanding Your Requirements",
        paragraphs: [
            "The first step is understanding your business, store dimensions and product display needs.",
            "Retailers can share measurements, layout drawings, product photographs and the preferred rack categories to explain their requirements.",
        ],
    },
    {
        icon: PencilRuler,
        title: "Step 2: Rack Design and Customisation",
        paragraphs: [
            "Based on the available information, suitable shelving configurations can be discussed.",
            "This may include wall-mounted displays, double-sided racks, corner units, specialised product stands and other retail fixtures.",
            "Customisation requirements should be confirmed before production.",
        ],
    },
    {
        icon: Hammer,
        title: "Step 3: Manufacturing and Quality Finishing",
        paragraphs: [
            "The manufacturing stage focuses on material selection, fabrication, rack construction and finishing.",
            "Specifications are considered according to the selected model and its intended application.",
        ],
    },
    {
        icon: Truck,
        title: "Step 4: Preparation and Delivery",
        paragraphs: [
            "Once the order is ready, the products are prepared for delivery.",
            "Delivery arrangements, applicable freight charges and timelines should be confirmed according to the destination and order requirements.",
        ],
    },
];

export default function ProcessSection() {
    return (
        <section id="manufacturing-process" className="relative w-full overflow-hidden bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="mb-10 max-w-[900px]">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                        Grocery Rack Manufacturing and{" "}
                        <span className="text-[#F58220]">Customisation</span> at Arya Insulation
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">
                        Every retail project has its own requirements. Store dimensions,
                        product categories, available space and display preferences all
                        influence the type of shelving required.
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">
                        Arya Insulation follows a planning and manufacturing process that
                        focuses on understanding these requirements before finalising the
                        shelving arrangement.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <div
                                key={step.title}
                                className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220] hover:shadow-xl"
                            >
                                <span className="absolute right-4 top-2 text-6xl font-extrabold text-[#102A43]/[0.06]">
                                    0{index + 1}
                                </span>
                                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F58220] text-[#102A43]">
                                    <Icon size={24} />
                                </span>
                                <h3 className="text-lg font-extrabold leading-snug text-[#102A43]">
                                    {step.title}
                                </h3>
                                <div className="mt-3 space-y-3 text-sm leading-7 text-[#475569]">
                                    {step.paragraphs.map((p) => (
                                        <p key={p}>{p}</p>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
