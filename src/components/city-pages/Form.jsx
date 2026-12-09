
"use client";

import React, { useState } from "react";
import axios from "axios";
import { ArrowRight } from "lucide-react";
import { handleWhatsappClick } from "@/libs/track";

export default function Form() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [area, setArea] = useState("");
    const [shopSize, setShopSize] = useState("");
    const [stockType, setStockType] = useState("Packaged groceries");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);
        setStatus("Sending...");

        try {
            const websiteUrl =
                window.location.hostname + window.location.pathname;

            const message = `
Shop Size: ${shopSize || "Not specified"} sq ft
Stock Type: ${stockType}
`;

            const formData = {
                platform: websiteUrl,
                platformEmail: "aryaindustry36@gmail.com",
                supplierToken: "6a29506d0dd27bd1398dd5f8",
                name,
                phone,
                email: "N/A",
                place: area,
                product: stockType,
                message,
            };

            const { data } = await axios.post(
                "https://brandbnalo.com/api/form/add",
                formData
            );

            if (data?.success) {
                setStatus("✅ Enquiry sent successfully!");

                const whatsappText = `Hi, I am ${name}.

Mobile: ${phone}
Area: ${area}
Shop Size: ${shopSize || "Not specified"} sq ft
Product: ${stockType}

I am interested in grocery racks. Please share a quotation.`;

                const waUrl = `https://wa.me/918587901795?text=${encodeURIComponent(
                    whatsappText
                )}`;

                // Reset form
                setName("");
                setPhone("");
                setArea("");
                setShopSize("");
                setStockType("Packaged groceries");

                // Open WhatsApp
                handleWhatsappClick({ source: "Website Navbar" });
                window.open(waUrl, "_blank");

            } else {
                setStatus("❌ Failed to send. Please try again.");
            }

        } catch (error) {
            console.error("Form submission error:", error);
            setStatus("❌ Server error. Try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">

                {/* Name + Mobile */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                            Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="h-[54px] w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-[#F58220] focus:ring-2 focus:ring-[#F58220]/15"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                            Mobile / WhatsApp number
                        </label>

                        <input
                            type="tel"
                            placeholder="Enter mobile number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            pattern="[0-9+\-\s()]{10,16}"
                            className="h-[54px] w-full rounded-lg border border-gray-300 px-4 text-sm outline-none transition focus:border-[#F58220] focus:ring-2 focus:ring-[#F58220]/15"
                        />
                    </div>

                </div>

                {/* Area + Shop Size */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                            Area
                        </label>

                        <input
                            type="text"
                            placeholder="e.g. Sector 18, Noida"
                            value={area}
                            onChange={(e) => setArea(e.target.value)}
                            required
                            className="h-[54px] w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-[#F58220]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                            Shop size (sq ft)
                        </label>

                        <input
                            type="number"
                            min="1"
                            placeholder="e.g. 500"
                            value={shopSize}
                            onChange={(e) => setShopSize(e.target.value)}
                            className="h-[54px] w-full rounded-lg border border-gray-300 px-3 text-sm outline-none focus:border-[#F58220]"
                        />
                    </div>

                </div>

                {/* Stock Type */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-[#102A43]">
                        What do you mostly stock?
                    </label>

                    <select
                        value={stockType}
                        onChange={(e) => setStockType(e.target.value)}
                        className="h-[54px] w-full rounded-lg border border-gray-300 bg-white px-4 text-sm outline-none focus:border-[#F58220]"
                    >
                        <option value="">Select Product</option>
                        <option value="Grocery Wall Racks">Grocery Wall Racks</option>
                        <option value="Double Sided Grocery Racks">Double Sided Grocery Racks</option>
                        <option value="Kirana Shop Grocery Racks">Kirana Shop Grocery Racks</option>
                        <option value="General & Provision Store Grocery Racks">General & Provision Store Grocery Racks</option>
                        <option value="Departmental Store & Mini Supermarket Grocery Racks">Departmental Store & Mini Supermarket Grocery Racks</option>
                        <option value="Heavy Duty Grocery Racks">Heavy Duty Grocery Racks</option>
                        <option value="Masala, Dry Fruit & Biscuit Grocery Racks">Masala, Dry Fruit & Biscuit Grocery Racks</option>
                        <option value="Fruit & Vegetable Grocery Racks">Fruit & Vegetable Grocery Racks</option>
                        <option value="Hanging & Display Stand Grocery Racks">Hanging & Display Stand Grocery Racks</option>
                        <option value="Grocery Counter, Corner & Storage Racks">Grocery Counter, Corner & Storage Racks</option>
                        <option value="Other">Other Requirements</option>
                    </select>
                </div>

                {/* Status */}
                {status && (
                    <p className={`text-sm font-semibold ${status.includes("successfully")
                        ? "text-green-600"
                        : status === "Sending..."
                            ? "text-[#102A43]"
                            : "text-red-600"
                        }`}>
                        {status}
                    </p>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="flex h-[62px] w-full items-center justify-center gap-2 rounded-xl bg-[#F58220] text-lg font-bold text-[#102A43] transition hover:bg-[#102A43] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Sending..." : "Get My Quote"}

                    {!loading && <ArrowRight size={19} />}
                </button>

            </form>
        </div>
    );
}
