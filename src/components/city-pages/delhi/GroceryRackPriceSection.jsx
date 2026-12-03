
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const rackPrices = [
    {
        name: "Standard grocery rack",
        size: "6 ft × 3 ft, 5 shelves",
        price: "₹1,416/Feet",
    },
    {
        name: "Heavy-duty grocery rack",
        size: "7 ft × 4 ft, 5 shelves",
        price: "₹218/sq ft",
    },
    {
        name: "Double sided centre rack",
        size: "4.5 ft × 3 ft",
        price: "₹13,950/Piece",
    },
    {
        name: "Loose grain bin rack",
        size: "[12] bins",
        price: "₹2,500/sq ft",
    },
    {
        name: "Bulk-bag platform rack",
        size: "2 levels, 6 ft wide",
        price: "₹3,000/sq ft",
    },
    {
        name: "Godown slotted angle rack",
        size: "7 ft × 3 ft, 5 shelves",
        price: "₹3,416/Feet",
    },
];

export default function GroceryRackPriceSection() {
    return (
        <section className="w-full bg-[#F1F3F6] py-10 md:py-14">
            <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-10 px-5 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
                {/* LEFT CONTENT */}
                <div className="lg:sticky lg:top-24">

                    <p className="mb-2 text-xs font-extrabold uppercase tracking-[3px] text-[#B54720]">
                        Delhi Price List
                    </p>

                    <h2 className="max-w-[550px] text-3xl font-extrabold leading-[1.15] tracking-tight text-[#101D30] sm:text-4xl md:text-5xl">
                        Grocery Rack Price in Delhi
                    </h2>

                    <p className="mt-6 max-w-[520px] text-base leading-[1.8] text-[#334155] md:text-xl">
                        Starting prices, excluding GST.
                        Delivery and installation anywhere in Delhi are
                        included.
                    </p>

                    <Link
                        href="/contact-us"
                        className="group mt-6 inline-flex items-center gap-3 rounded-xl bg-[#F58220] px-7 py-4 text-sm font-bold text-[#101D30] transition-all duration-300 hover:-translate-y-1 hover:bg-[#102A43] hover:text-white sm:text-base"
                    >
                        Get the Price for My Shop

                        <ArrowUpRight
                            size={19}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>

                    <p className="mt-4 text-xs text-[#64748B]">
                        Custom sizes and bulk orders are also available.
                    </p>
                </div>

                {/* RIGHT PRICE TABLE */}
                <div className="w-full overflow-hidden rounded-2xl border border-[#DCE2EA] bg-white shadow-sm">

                    {/* Desktop Table */}
                    <div className="hidden sm:block">

                        <table className="w-full border-collapse text-left">

                            <thead>
                                <tr className="bg-[#101D30] text-white">
                                    <th className="px-5 py-5 text-sm font-bold md:px-6 md:text-base">
                                        Grocery rack
                                    </th>

                                    <th className="px-5 py-5 text-sm font-bold md:text-base">
                                        Size
                                    </th>

                                    <th className="px-5 py-5 text-right text-sm font-bold md:px-6 md:text-base">
                                        Delhi price from
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {rackPrices.map((rack, index) => (
                                    <tr
                                        key={rack.name}
                                        className={`group border-b border-[#DCE2EA] last:border-0 transition-colors hover:bg-[#FFF4EA] ${index % 2 === 0
                                            ? "bg-white"
                                            : "bg-[#F7F9FB]"
                                            }`}
                                    >
                                        <td className="px-5 py-5 text-sm font-semibold text-[#102A43] md:px-6 md:text-base">
                                            {rack.name}
                                        </td>

                                        <td className="px-5 py-5 text-sm text-[#334155] md:text-base">
                                            {rack.size}
                                        </td>

                                        <td className="px-5 py-5 text-right text-sm font-extrabold text-[#102A43] md:px-6 md:text-base">
                                            {rack.price}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>

                    </div>

                    {/* Mobile Responsive Table */}
                    <div className="sm:hidden">

                        <div className="bg-[#101D30] px-5 py-5 text-white">
                            <h3 className="text-base font-bold">
                                Grocery Rack Price List
                            </h3>
                            <p className="mt-1 text-xs text-white/60">
                                Starting prices in Delhi
                            </p>
                        </div>

                        <div className="divide-y divide-[#E2E8F0]">
                            {rackPrices.map((rack, index) => (
                                <div
                                    key={rack.name}
                                    className={`p-5 ${index % 2 === 0
                                        ? "bg-white"
                                        : "bg-[#F7F9FB]"
                                        }`}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h4 className="text-sm font-bold text-[#102A43]">
                                                {rack.name}
                                            </h4>

                                            <p className="mt-2 text-xs text-[#64748B]">
                                                Size: {rack.size}
                                            </p>
                                        </div>

                                        <span className="shrink-0 text-sm font-extrabold text-[#102A43]">
                                            {rack.price}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}
