
"use client";

import { useState } from "react";
import {
    Check,
    X,
    ArrowRight,
    ShoppingBasket,
    Store,
    LayoutGrid,
    Package,
    Users,
    ScanBarcode,
} from "lucide-react";
import Popup from "@/components/layouts/Popup";

const layouts = {
    counter: {
        label: "Counter-service today",
        title: "Traditional Counter-Service Kirana Store",
        description:
            "In a traditional kirana store, customers depend on staff to find products. Stock stays behind the counter, making browsing and product discovery difficult.",
        image: "/download.png",
        imageAlt: "Grocery rack product brochure or downloadable catalogue graphic",
        features: [
            "Customers can only purchase products they request.",
            "Queues build up while staff fetch individual items.",
            "Products remain hidden behind the counter.",
            "Limited product visibility and impulse purchases.",
        ],
        icon: Store,
    },
    self: {
        label: "Self-service with our racks",
        title: "Modern Self-Service Grocery Store",
        description:
            "Transform your kirana store into a modern shopping destination. Organized grocery racks allow customers to browse, compare and select products independently.",
        image: "/why3.webp",
        imageAlt: "Smart space utilization with retail display shelving",
        features: [
            "Customers freely browse and select products.",
            "Organized aisles make shopping convenient.",
            "Better product visibility across every shelf.",
            "Price strips make product selection easier.",
        ],
        icon: ShoppingBasket,
    },
};

export default function ShopLayoutComparison() {
    const [active, setActive] = useState("counter");
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const current = layouts[active];
    const Icon = current.icon;
    const isSelf = active === "self";

    return (
        <section
            id="shop-layout"
            className="w-full overflow-hidden bg-white py-8 sm:py-10"
        >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <div className="mb-5 max-w-[850px]">
                    <span className="inline-block text-[12px] font-bold uppercase tracking-[0.16em] text-[#F58220]">
                        Upgrade Your Store
                    </span>

                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px] text-[#102A43]">
                        From Traditional Kirana to{" "}
                        <span className="text-[#F58220]">
                            Modern Grocery Store
                        </span>
                    </h2>

                    <p className="mt-2 max-w-[760px] text-sm leading-7 sm:text-base lg:text-[17px] text-[#64748B]">
                        See how smart grocery display racks can transform
                        your shop. Same store, same products, but a better
                        shopping experience for every customer.
                    </p>
                </div>

                {/* Toggle Buttons */}
                <div className="mb-8 flex flex-wrap gap-3">

                    <button
                        type="button"
                        onClick={() => setActive("counter")}
                        aria-pressed={!isSelf}
                        className={`flex items-center gap-2 rounded-lg border-2 px-5 py-3 text-sm font-bold transition-all duration-300 ${!isSelf
                            ? "border-[#102A43] bg-[#102A43] text-white shadow-lg"
                            : "border-[#E2E8F0] bg-white text-[#102A43] hover:border-[#F58220]"
                            }`}
                    >
                        <Store size={18} />
                        Counter-Service Today
                    </button>

                    <button
                        type="button"
                        onClick={() => setActive("self")}
                        aria-pressed={isSelf}
                        className={`flex items-center gap-2 rounded-lg border-2 px-5 py-3 text-sm font-bold transition-all duration-300 ${isSelf
                            ? "border-[#F58220] bg-[#F58220] text-[#102A43] shadow-lg"
                            : "border-[#E2E8F0] bg-white text-[#102A43] hover:border-[#F58220]"
                            }`}
                    >
                        <ShoppingBasket size={18} />
                        Self-Service With Our Racks
                    </button>
                </div>

                {/* Main Comparison */}
                <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-2 lg:gap-10">

                    {/* Image */}
                    <div className="relative min-h-[300px] overflow-hidden rounded-2xl bg-[#102A43] sm:min-h-[420px]">

                        <img
                            key={current.image}
                            src={current.image}
                            alt={current.imageAlt}
                            className="absolute inset-0 h-full w-full object-cover transition-all duration-700 scale-0 sm:scale-110"
                        />

                        {/* Image Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/90 via-[#102A43]/15 to-transparent" />

                        {/* Image Badge */}
                        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#102A43] shadow-lg sm:left-7 sm:top-7">
                            <span
                                className={`h-2 w-2 rounded-full ${isSelf ? "bg-[#F58220]" : "bg-gray-400"
                                    }`}
                            />
                            {isSelf ? "MODERN STORE LAYOUT" : "TRADITIONAL LAYOUT"}
                        </div>

                        {/* Bottom Image Content */}
                        <div className="absolute bottom-0 left-0 w-full p-5 sm:p-8">

                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F58220] text-[#102A43]">
                                <Icon size={25} />
                            </div>

                            <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                                {isSelf
                                    ? "A Smarter Way to Shop"
                                    : "The Traditional Way"}
                            </h3>

                            <p className="mt-2 max-w-md text-sm leading-6 text-white/80">
                                {isSelf
                                    ? "Organized racks, easy browsing and a better shopping experience."
                                    : "Products behind the counter with customers depending on staff."}
                            </p>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-8 lg:p-10">

                        <span className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F58220]">
                            {isSelf ? "The Better Solution" : "Current Challenges"}
                        </span>

                        <h3 className="text-2xl font-extrabold leading-tight text-[#102A43] sm:text-3xl">
                            {current.title}
                        </h3>

                        <p className="mt-4 text-sm leading-7 sm:text-base lg:text-[17px] text-[#64748B]">
                            {current.description}
                        </p>

                        {/* Feature List */}
                        <div className="mt-7 space-y-4">

                            {current.features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3"
                                >
                                    <div
                                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${isSelf
                                            ? "bg-[#F58220]/15 text-[#F58220]"
                                            : "bg-red-50 text-red-500"
                                            }`}
                                    >
                                        {isSelf ? (
                                            <Check size={15} strokeWidth={3} />
                                        ) : (
                                            <X size={14} strokeWidth={2.5} />
                                        )}
                                    </div>

                                    <p className="text-sm leading-6 text-[#334155] sm:text-[15px]">
                                        {feature}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <button onClick={() => setIsPopupOpen(true)}
                            className="mt-9 inline-flex min-h-[52px] w-fit items-center justify-center gap-3 rounded-lg bg-[#F58220] px-7 text-sm font-bold text-[#102A43] transition-all duration-300 hover:bg-[#102A43] hover:text-white!"
                        >
                            Plan My Grocery Store
                            <ArrowRight size={18} />
                        </button>

                    </div>
                </div>

                {/* Bottom Highlights */}
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">

                    {[
                        {
                            icon: LayoutGrid,
                            title: "Smart Space Planning",
                            desc: "Make better use of every square foot.",
                        },
                        {
                            icon: Package,
                            title: "Organized Product Display",
                            desc: "Keep products visible and accessible.",
                        },
                        {
                            icon: ScanBarcode,
                            title: "Better Shopping Experience",
                            desc: "Create convenient shopping aisles.",
                        },
                    ].map((item, index) => {
                        const FeatureIcon = item.icon;

                        return (
                            <div
                                key={index}
                                className="flex items-center gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 transition-all duration-300 hover:border-[#F58220] hover:shadow-md"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E5] text-[#F58220]">
                                    <FeatureIcon size={24} />
                                </div>

                                <div>
                                    <h4 className="text-sm font-extrabold text-[#102A43]">
                                        {item.title}
                                    </h4>
                                    <p className="mt-1 text-xs leading-5 text-[#718096]">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        );
                    })}

                </div>

                <Popup
                    isOpen={isPopupOpen}
                    onClose={() => setIsPopupOpen(false)}
                />
            </div>
        </section>
    );
}
