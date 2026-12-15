"use client";

import Form from "../Form";

const details = [
    { label: "Business location", text: "Share your city and delivery location." },
    { label: "Store dimensions", text: "Provide approximate length, width and height." },
    { label: "Rack requirements", text: "Mention whether you need wall racks, double-sided racks, heavy-duty shelving or specialised displays." },
    { label: "Required quantity", text: "Specify the number of units or approximate shelving requirement." },
    { label: "Product categories", text: "Explain what you intend to display or store." },
    { label: "Technical requirements", text: "Share expected loading requirements, preferred shelf dimensions and finish where known." },
    { label: "Layout or reference images", text: "Include photographs, drawings or measurements if available." },
];

export default function QuotationGuide() {
    return (
        <section id="get-quotation" className="w-full bg-white py-10 sm:py-14">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:px-12">

                <div>
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                        How to Get a Quotation for{" "}
                        <span className="text-[#F58220]">Grocery Racks</span>
                    </h2>

                    <div className="mt-4 space-y-3 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">
                        <p>Getting a suitable quotation begins with sharing accurate project details.</p>
                        <p>
                            Instead of requesting a price without specifying the required
                            configuration, retailers should provide enough information for the
                            manufacturer to understand the scope of work.
                        </p>
                        <p>Before contacting Arya Insulation, prepare the following details:</p>
                    </div>

                    <ol className="mt-6 space-y-3">
                        {details.map((item, index) => (
                            <li
                                key={item.label}
                                className="flex items-start gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                            >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F58220] text-sm font-extrabold text-[#102A43]">
                                    {index + 1}
                                </span>
                                <p className="text-sm leading-7 text-[#475569] sm:text-base">
                                    <strong className="text-[#102A43]">{item.label}:</strong> {item.text}
                                </p>
                            </li>
                        ))}
                    </ol>

                    <p className="mt-6 text-sm font-medium leading-7 text-[#102A43] sm:text-base">
                        Our team can review these details and discuss suitable shelving
                        configurations and quotation requirements.
                    </p>
                </div>

                {/* Reused enquiry form */}
                <div className="self-start rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xl sm:p-6 lg:sticky lg:top-24">
                    <h3 className="text-2xl font-extrabold text-[#102A43]">Request a Quotation</h3>
                    <Form />
                </div>
            </div>
        </section>
    );
}
