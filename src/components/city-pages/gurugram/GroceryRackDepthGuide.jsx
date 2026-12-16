
export default function GroceryRackDepthGuide() {
    const depthData = [
        {
            product: "Spices, sauces, small jars",
            depth: "9–12 in",
            reason: "One or two jars deep, so nothing hides at the back",
        },
        {
            product: "Biscuits, snacks, packets",
            depth: "12–15 in",
            reason: "Keeps rows neat without over-stocking",
        },
        {
            product: "Atta, rice, 5 kg packs",
            depth: "15–18 in",
            reason: "Fits bigger packs without overhang",
        },
        {
            product: "Detergents, oil cans, cold drinks",
            depth: "18 in",
            reason: "Room for bulky bottles and cases",
        },
        {
            product: "Vegetables in crates",
            depth: "18–24 in",
            reason: "Fits standard crates, tilted towards the shopper",
        },
    ];

    return (
        <section
            id="ggn-depth"
            className="bg-[#F3F5F7]"
        >
            <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col gap-7">

                {/* Heading */}
                <div className="flex flex-col gap-1 max-w-[800px]">
                    <span className="text-[13px] font-bold tracking-[0.12em] uppercase text-[#F58220]">
                        Shelf Depth Guide
                    </span>

                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px] text-[#102A43]">
                        How Deep Should a Grocery Rack Be?
                    </h2>

                    <p className="text-sm leading-7 sm:text-base lg:text-[17px] text-gray-600">
                        Too deep and stock hides at the back. Too shallow and
                        big packs hang over the edge. In a small shop, the
                        right depth also leaves more room for the aisle.
                    </p>
                </div>

                {/* Table */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[620px] border-collapse text-[15px]">

                            <thead>
                                <tr className="bg-[#102A43] text-white text-left">
                                    <th className="px-5 py-4 font-semibold">
                                        What goes on the shelf
                                    </th>
                                    <th className="px-5 py-4 font-semibold">
                                        Shelf depth
                                    </th>
                                    <th className="px-5 py-4 font-semibold">
                                        Why
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {depthData.map((item, index) => (
                                    <tr
                                        key={index}
                                        className={`border-t border-gray-200 ${index % 2 !== 0
                                                ? "bg-gray-50"
                                                : "bg-white"
                                            } hover:bg-orange-50/50 transition-colors`}
                                    >
                                        <td className="px-5 py-4 font-semibold text-[#102A43]">
                                            {item.product}
                                        </td>

                                        <td className="px-5 py-4 font-extrabold text-[#F58220] whitespace-nowrap">
                                            {item.depth}
                                        </td>

                                        <td className="px-5 py-4 text-gray-600">
                                            {item.reason}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                </div>

                {/* Aisle Tip */}
                <div className="flex gap-4 items-start bg-white border border-gray-200 rounded-2xl p-5">

                    <div className="shrink-0 mt-0.5 text-[#F58220]">
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 8v5" />
                            <path d="M12 16h.01" />
                        </svg>
                    </div>

                    <p className="m-0 text-[15px] text-gray-600 leading-relaxed">
                        <strong className="text-[#102A43]">
                            Aisle Tip:
                        </strong>{" "}
                        Leave at least{" "}
                        <strong className="text-[#F58220]">3 ft</strong>{" "}
                        between racks for shoppers with baskets, and{" "}
                        <strong className="text-[#F58220]">4 ft</strong>{" "}
                        if you use trolleys. Dropping a wall rack from
                        18 to 12 inches deep can give you that space back.
                    </p>

                </div>

            </div>
        </section>
    );
}
