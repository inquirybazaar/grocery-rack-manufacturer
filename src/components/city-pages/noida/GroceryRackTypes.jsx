
"use client";

import {
    ArrowUpRight,
    ShoppingBasket,
    Layers3,
    Apple,
    CreditCard,
    ShoppingBag,
    ArrowRight,
} from "lucide-react";
import Link from "next/link";

const rackItems = [
    {
        quantity: "USUALLY 6–10",
        title: "Center Island Grocery Rack",
        href: "/center-island-grocery-rack",
        description: "6–7 ft, with 5–6 adjustable shelves for staples, packets, jars and everyday grocery products.",
        price: "From ₹13,950",
        image: "/products/11.webp",
        imageAlt: "Multi-sided corner grocery display rack with orange shelf edges and safety rails",
        icon: Layers3,
    },
    {
        quantity: "USUALLY 1–2",
        title: "Small Kirana Shop Grocery Rack",
        href: "/small-kirana-shop-grocery-rack",
        description: "Double-sided grocery rack, designed to organize products while maintaining visibility across the store.",
        price: "From ₹1,416",
        image: "/products/14.webp",
        imageAlt: "White grocery wall rack with dark grey shelf front panels",
        icon: ShoppingBasket,
    },
    {
        quantity: "USUALLY 1",
        title: "Fruit and Vegetable Rack",
        href: "/fruit-and-vegetable-grocery-rack",
        description:
            "Tiered display crates near the entrance for fresh fruits, vegetables and daily essentials.",
        price: "From ₹2,500",
        image: "/products/23.webp",
        imageAlt: "White grocery wall rack with red front shelf strips for retail product display",
        icon: Apple,
    },
    {
        quantity: "USUALLY 1",
        title: "Grocery Wall Rack with Top Shelf",
        href: "/7-feet-grocery-wall-rack-with-top-shelf",
        description:
            "Functional checkout counter with front display shelves for impulse purchases and secure storage.",
        price: "From ₹10,499",
        image: "/products/20.webp",
        imageAlt: "Wood-finish retail display shelving unit with storage drawers and black frame",
        icon: CreditCard,
    },
    {
        quantity: "USUALLY 1",
        title: "Kirana Grocery Rack with Price Strip",
        href: "/kirana-grocery-rack-with-price-strip",
        description:
            "Convenient entrance basket stand to help customers collect their shopping baskets easily.",
        price: "From ₹2,499",
        image: "/products/33.webp",
        imageAlt: "White grocery wall rack with red front shelf strips for retail product display",
        icon: ShoppingBag,
    },
];

export default function GroceryRackTypes() {
    const whatsappNumber = "918587901795";

    const whatsappMessage =
        "Please send me the price to convert my kirana store to self-service grocery racks.";

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
    )}`;

    return (
        <section
            id="grocery-racks"
            className="w-full overflow-hidden bg-[#F3F5F7] py-8 sm:py-10"
        >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <div className="mb-8 max-w-[800px]">
                    <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#F58220]">
                        What Goes Inside Your Store
                    </span>

                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                        Grocery Racks for a{" "} <br />
                        <span className="text-[#F58220]">
                            Self-Service Kirana
                        </span>
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">
                        A typical 300 sq ft grocery store can use a
                        combination of these display solutions. We customize
                        the rack quantity, dimensions and layout according
                        to your shop.
                    </p>
                </div>

                {/* Product Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {rackItems.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <Link href={item.href}
                                key={item.title}
                                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220] hover:shadow-xl"
                            >

                                {/* Product Image */}
                                <div className="relative overflow-hidden bg-[#EEF2F6] aspect-[4/4]">

                                    <img
                                        src={item.image}
                                        alt={item.imageAlt || item.title}
                                        loading="lazy"
                                        className="h-full w-full object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Quantity Badge */}
                                    {/* <span className="absolute left-1 top-2 rounded-full bg-white px-3 py-2 text-[10px] font-extrabold tracking-wide text-[#102A43] shadow-sm">
                                        {item.quantity}
                                    </span> */}

                                    {/* Icon */}
                                    <div className="absolute bottom-1 right-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[#F58220] text-[#fff] shadow-md">
                                        <Icon size={18} />
                                    </div>

                                </div>

                                {/* Content */}
                                <div className="flex flex-1 flex-col px-4 py-3">

                                    <h3 className="text-[17px] font-extrabold leading-snug text-[#102A43] transition-colors duration-300 group-hover:text-[#F58220]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 line-clamp-2 flex-1 text-[13px] leading-6 text-[#64748B]">
                                        {item.description}
                                    </p>

                                    <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-2">

                                        <span className="text-sm font-extrabold text-[#102A43]">
                                            {item.price}
                                        </span>

                                        <a
                                            href="#quote"
                                            aria-label={`Get a quote for ${item.title}`}
                                            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF1E5] text-[#F58220] transition-all duration-300 hover:bg-[#F58220] hover:text-[#102A43]"
                                        >
                                            <ArrowUpRight size={18} />
                                        </a>

                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
