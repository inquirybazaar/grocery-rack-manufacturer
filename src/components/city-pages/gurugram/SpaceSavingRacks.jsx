
"use client";

import {
    Columns3,
    CornerDownRight,
    ArrowDownRight,
    PanelsTopLeft,
    BetweenVerticalStart,
    ShoppingCart,
    ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const spaceSavingSolutions = [
    {
        title: "Pillar-Wrap Rack",
        description:
            "Shelves on all four sides of a column, so a pillar in the middle of your shop becomes a useful product display.",
        icon: Columns3,
        number: "01",
    },
    {
        title: "Corner Rack",
        description:
            "Quarter-round or L-shaped shelves that utilize unused space where two walls meet.",
        icon: CornerDownRight,
        number: "02",
    },
    {
        title: "Under-Stair Rack",
        description:
            "Custom stepped shelves that follow the staircase line in basement and multi-level retail shops.",
        icon: ArrowDownRight,
        number: "03",
    },
    {
        title: "Over-Counter Shelf",
        description:
            "Smart shelving above the billing counter for small, fast-moving and high-value products.",
        icon: PanelsTopLeft,
        number: "04",
    },
    {
        title: "Slim Passage Rack",
        description:
            "Space-efficient 12-inch deep racks for narrow passages and unused wall spaces beside entrances.",
        icon: BetweenVerticalStart,
        number: "05",
    },
    {
        title: "Mobile Rack on Wheels",
        description:
            "Easy-to-move display racks that roll out to the shop front during business hours and back inside at night.",
        icon: ShoppingCart,
        number: "06",
    },
];

export default function SpaceSavingRacks() {
    return (
        <section
            id="space-saving-racks"
            className="relative w-full overflow-hidden bg-white py-10 lg:py-12"
        >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <div className="mb-8 max-w-[850px]">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#F58220]">
                        Use Every Corner
                    </span>

                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px] text-[#102A43]">
                        Space-Saving Grocery Racks for{" "}
                        <span className="text-[#F58220]">
                            Modern Shops
                        </span>
                    </h2>

                    <p className="mt-2 max-w-[700px] text-sm leading-7 sm:text-base lg:text-[17px] text-[#64748B]">
                        Standard racks can leave unused gaps around pillars,
                        corners and staircases. Our customized shelving
                        solutions help transform every available space
                        into a functional product display.
                    </p>
                </div>

                {/* Solutions Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    {spaceSavingSolutions.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.number}
                                className="group relative flex gap-4 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#F58220]/60 hover:bg-white hover:shadow-[0_15px_40px_rgba(16,42,67,0.08)] sm:gap-5 sm:p-6"
                            >

                                {/* Background Number */}
                                <span className="pointer-events-none absolute -bottom-6 right-3 text-[90px] font-black leading-none text-[#102A43]/[0.035] transition-all duration-500 group-hover:text-[#F58220]/[0.08]">
                                    {item.number}
                                </span>

                                {/* Icon */}
                                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220] transition-all duration-300 group-hover:bg-[#F58220] group-hover:text-[#102A43] sm:h-14 sm:w-14">
                                    <Icon
                                        size={25}
                                        strokeWidth={1.8}
                                    />
                                </div>

                                {/* Content */}
                                <div className="relative z-10 flex min-w-0 flex-1 flex-col">

                                    <div className="flex items-center justify-between gap-2">

                                        <h3 className="text-lg font-extrabold text-[#102A43] transition-colors duration-300 group-hover:text-[#F58220] sm:text-xl">
                                            {item.title}
                                        </h3>

                                        <ArrowUpRight
                                            size={18}
                                            className="shrink-0 text-[#CBD5E1] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F58220]"
                                        />
                                    </div>

                                    <p className="mt-2 text-[13px] leading-6 text-[#64748B] sm:text-sm">
                                        {item.description}
                                    </p>

                                    {/* Bottom Accent */}
                                    <div className="mt-4 h-[3px] w-8 rounded-full bg-[#F58220] transition-all duration-500 group-hover:w-16" />

                                </div>
                            </article>
                        );
                    })}

                </div>

                {/* Bottom CTA */}
                <div className="mt-5 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#102A43] p-6 sm:flex-row sm:items-center sm:p-8">
                    <div>
                        <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                            Have an Unusual Shop Layout?
                        </h3>

                        <p className="mt-2 max-w-[650px] text-sm leading-6 text-slate-300">
                            Tell us about your available space. We can help
                            you explore customized rack solutions for your
                            store.
                        </p>
                    </div>

                    <Link
                        href="/contact-us"
                        className="inline-flex min-h-[50px] shrink-0 items-center gap-3 rounded-lg bg-[#F58220] px-6 text-sm font-bold text-[#102A43] transition-all duration-300 hover:bg-white"
                    >
                        Get Custom Rack Design
                        <ArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
