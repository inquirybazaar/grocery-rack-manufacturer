"use client";

import {
    Ruler,
    ListChecks,
    Weight,
    LayoutGrid,
    PaintBucket,
    Repeat,
} from "lucide-react";

const factors = [
    {
        icon: Ruler,
        title: "Understand Your Store Dimensions",
        paragraphs: [
            "Begin by measuring the available retail area. Note the length and width of the shop, wall dimensions, entry points, columns, billing area and any other permanent structures.",
            "This information helps determine how many wall units, central racks and additional display fixtures can fit into the available space.",
            "Avoid selecting racks without considering the space required for customers and staff to move comfortably through the store.",
        ],
    },
    {
        icon: ListChecks,
        title: "Identify Your Product Categories",
        paragraphs: [
            "Different products require different shelf arrangements.",
            "Packaged groceries, large containers, biscuits, masala products, dry fruits, household essentials and fresh produce may need different types of displays.",
            "Creating a category-wise list before selecting your supermarket racks helps establish a more practical shelving plan.",
        ],
    },
    {
        icon: Weight,
        title: "Check Shelf Size and Load Requirements",
        paragraphs: [
            "Shelf depth, width and height should match the products being displayed.",
            "Larger merchandise may require deeper shelves, while smaller packaged products can often be organised using compact shelf sections.",
            "Always discuss expected loading requirements and obtain the applicable shelf load specifications before confirming the design.",
        ],
    },
    {
        icon: LayoutGrid,
        title: "Plan Wall and Centre Displays Together",
        paragraphs: [
            "Wall-mounted shelving and central gondola racks serve different purposes.",
            "Wall racks are useful for perimeter displays, whereas double-sided racks are designed to create central shopping aisles.",
            "Combining both options can help retailers establish an organised layout without concentrating all the shelving in one area.",
        ],
    },
    {
        icon: PaintBucket,
        title: "Consider Finish, Colour and Maintenance",
        paragraphs: [
            "The appearance of your shelving contributes to the overall look of your retail store.",
            "Select a finish and colour that complements your interior design while also considering cleaning requirements and everyday usage.",
            "For metal grocery shelving, ask about the surface treatment, finish and maintenance recommendations for the selected model.",
        ],
    },
    {
        icon: Repeat,
        title: "Choose Configurations That Support Future Changes",
        paragraphs: [
            "Product ranges and stocking requirements can change over time.",
            "Where available, consider adjustable or reconfigurable shelving arrangements that allow you to adapt product placement as your business grows.",
            "Discuss these requirements before manufacturing to ensure the selected design is suitable for your intended use.",
        ],
    },
];

export default function BuyingGuide() {
    return (
        <section id="how-to-choose" className="w-full bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="mb-10 max-w-[900px]">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                        How to Choose the Right{" "}
                        <span className="text-[#F58220]">Grocery Racks</span> for Your Store
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">
                        Selecting suitable grocery shelving requires more than comparing
                        product photographs or prices. The rack configuration should match
                        your business requirements, available space and type of merchandise.
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">
                        Before purchasing grocery racks, consider the following factors.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {factors.map((factor, index) => {
                        const Icon = factor.icon;
                        return (
                            <div
                                key={factor.title}
                                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220] hover:shadow-xl"
                            >
                                <div className="mb-4 flex items-center justify-between">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220]">
                                        <Icon size={24} />
                                    </span>
                                    <span className="text-4xl font-extrabold text-[#102A43]/10">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>
                                <h3 className="text-xl font-extrabold leading-snug text-[#102A43]">
                                    {index + 1}. {factor.title}
                                </h3>
                                <div className="mt-3 space-y-3 text-sm leading-7 text-[#475569]">
                                    {factor.paragraphs.map((p) => (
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
