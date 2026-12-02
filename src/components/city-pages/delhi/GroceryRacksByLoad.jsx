
"use client";

import Image from "next/image";
import { AlertCircle } from "lucide-react";

const rackTypes = [
    {
        title: "Standard Grocery Rack",
        load: "Up to [X kg] per shelf",
        description:
            "For packets, jars, boxes and 1 kg packs. 6–7 ft tall with 5–6 adjustable shelves.",
        price: "From ₹[X]",
        image: "/categories/11.webp",
    },
    {
        title: "Heavy-Duty Grocery Rack",
        load: "Up to [X kg] per shelf",
        description:
            "For atta bags, oil tins and 5 kg packs. Thicker shelves with reinforcing bars underneath.",
        price: "From ₹[X]",
        image: "/categories/12.webp",
        featured: true,
    },
    {
        title: "Bulk-Bag Platform Rack",
        load: "Up to [X kg] per level",
        description:
            "Low, wide platforms that keep 25–50 kg rice and sugar sacks off a damp floor.",
        price: "From ₹[X]",
        image: "/categories/13.webp",
    },
    {
        title: "Back-Store Godown Rack",
        load: "Up to [X kg] per shelf",
        description:
            "A slotted angle frame for reserve stock behind the shop, re-set as your stock changes.",
        price: "From ₹[X]",
        image: "/categories/14.webp",
    },
];

export default function GroceryRacksByLoad() {
    return (
        <section className="bg-white py-10 md:py-15">
            <div className="mx-auto max-w-[1500px] px-4 md:px-10">

                {/* Heading */}
                <div className="sm:mb-8 mb-5">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#B54720]">
                        Built for the Weight
                    </p>

                    <h2 className="text-3xl font-extrabold tracking-tight text-[#101C30] md:text-5xl">
                        Grocery Racks by Load
                    </h2>

                    <p className="mt-2 max-w-[950px] text-base leading-relaxed text-[#334155] md:text-xl">
                        Most Delhi grocery stores need two or three of these:
                        light racks for packets, strong ones for staples, and
                        storage at the back.
                    </p>
                </div>

                {/* Rack Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {rackTypes.map((rack, index) => (
                        <div
                            key={index}
                            className={`group overflow-hidden rounded-[18px] border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${rack.featured
                                ? "border-2 border-[#F58220]"
                                : "border-[#DCE2EA] hover:border-[#F58220]"
                                }`}
                        >

                            {/* Image */}
                            <div className="relative flex h-[190px] items-center justify-center overflow-hidden bg-[#F6F8FA] p-4">
                                <Image
                                    src={rack.image}
                                    alt={rack.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-110"
                                />

                                {/* Image Number */}
                                <span className="absolute right-3 top-3 z-10 text-xs font-bold text-[#102A43]/40">
                                    0{index + 1}
                                </span>
                            </div>

                            {/* Content */}
                            <div className="px-3 py-4">

                                {/* Load Badge */}
                                <span
                                    className={`inline-flex rounded-full px-3 py-2 text-xs font-bold ${rack.featured
                                        ? "bg-[#F58220] text-[#102A43]"
                                        : "bg-[#EDF1F5] text-[#102A43]"
                                        }`}
                                >
                                    {rack.load}
                                </span>

                                {/* Title */}
                                <h3 className="mt-1 text-xl font-bold leading-tight text-[#102A43]">
                                    {rack.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-2 text-[15px] line-clamp-2 leading-[1.4] text-[#475569]">
                                    {rack.description}
                                </p>

                                {/* Price */}
                                <p className="mt-2 text-lg font-extrabold text-[#102A43]">
                                    {rack.price}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Safety Note */}
                <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-[#F1F3F5] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
                    <AlertCircle
                        size={24}
                        className="shrink-0 text-[#B54720]"
                    />

                    <p className="text-sm leading-relaxed text-[#334155] md:text-base">
                        <strong className="text-[#102A43]">
                            Heavy goes low.
                        </strong>{" "}
                        Keep oil tins and atta bags on the bottom two shelves.
                        They're safer to lift there, and the rack stays steady
                        when it's fully loaded.
                    </p>
                </div>
            </div>
        </section>
    );
}
