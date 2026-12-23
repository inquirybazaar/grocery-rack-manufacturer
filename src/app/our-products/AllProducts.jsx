
"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { getAllCategories } from "@/utils/products";

import {
    ArrowRight,
    ArrowUpRight,
    ChevronRight,
    Package,
    Grid3X3,
    SlidersHorizontal,
} from "lucide-react";

export default function Products() {
    const categories = getAllCategories();

    const [activeCategory, setActiveCategory] = useState("all");

    // Filter categories
    const filteredCategories = useMemo(() => {
        if (activeCategory === "all") {
            return categories;
        }

        return categories.filter(
            (category) => category.slug === activeCategory
        );
    }, [activeCategory, categories]);

    // Total products
    const totalProducts = categories.reduce(
        (total, category) => total + (category.products?.length || 0),
        0
    );

    // Image path helper
    const getImage = (image) => {
        if (!image) return "/placeholder.webp";

        return image.startsWith("/")
            ? image
            : `/products/${image}`;
    };

    return (
        <main className="overflow-hiddn bg-[#F8FAFC]">
            <section className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-[#102A43] md:min-h-[400px]">

                {/* Background */}
                <div
                    className="absolute inset-0 bg-cover bg-center animate-hero-zoom-in-out"
                    style={{
                        backgroundImage: "url('/categories/1.webp')",
                    }}
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-[#102A43]/50" />

                {/* Decoration */}
                <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border-[45px] border-white/[0.06]" />

                <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 text-center md:px-10">

                    {/* Breadcrumb */}
                    <nav className="mb-7 flex items-center justify-center gap-2 text-xs font-medium text-white/80">

                        <Link href="/" className="transition hover:text-[#F58220]">
                            Home
                        </Link>

                        <ChevronRight size={14} />

                        <span className="text-[#F58220]">
                            Products
                        </span>

                    </nav>

                    <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F58220] backdrop-blur-md">
                        Arya INSULATION Product Collection
                    </span>

                    <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-6xl">
                        Explore Our
                        <span className="text-[#F58220]">
                            {" "}Products.
                        </span>
                    </h1>
                </div>

            </section>

            <section className="sticky top-20 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-xl">

                <div className="mx-auto max-w-[1440px] px-5 py-4 md:px-10">

                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                        <div className="flex shrink-0 items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220]">
                                <SlidersHorizontal size={18} />
                            </div>

                            <div>
                                <h2 className="text-sm font-bold text-[#102A43]">
                                    Filter Products
                                </h2>
                                <p className="text-[10px] text-[#94A3B8]">
                                    Choose a product category
                                </p>
                            </div>

                        </div>


                        {/* Category Buttons */}
                        <div className="flex gap-2 overflow-x-auto pb-1 md:justify-end">

                            <button
                                onClick={() => setActiveCategory("all")}
                                className={`shrink-0 rounded-full px-5 py-3 text-xs font-bold transition-all duration-300 ${activeCategory === "all"
                                    ? "bg-[#102A43] text-white shadow-md"
                                    : "border border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#F58220] hover:text-[#102A43]"
                                    }`}
                            >
                                All Products
                            </button>

                            {categories.map((category) => (

                                <button
                                    key={category.slug}
                                    onClick={() => setActiveCategory(category.slug)}
                                    className={`shrink-0 rounded-full px-5 py-3 text-xs font-bold transition-all duration-300 ${activeCategory === category.slug
                                        ? "bg-[#102A43] text-white shadow-md"
                                        : "border border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#F58220] hover:text-[#102A43]"
                                        }`}
                                >
                                    {category.name}
                                </button>

                            ))}

                        </div>

                    </div>

                </div>

            </section>

            <section className="px-5 py-10 md:px-10">
                <div className="mx-auto max-w-[1440px]">
                    <div className="space-y-16 md:space-y-20">
                        {filteredCategories.map((category) => (
                            <div key={category.slug}>
                                {/* Category Heading */}
                                <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-end">

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220]">
                                            <Package size={22} />
                                        </div>

                                        <div>

                                            <h3 className="text-xl font-semibold text-[#102A43] md:text-2xl">
                                                {category.name}
                                            </h3>

                                            <p className="mt-1 text-xs text-[#64748B]">
                                                {category.products?.length || 0} products available
                                            </p>

                                        </div>

                                    </div>


                                    <Link
                                        href={`/${category.slug}`}
                                        className="group inline-flex items-center gap-2 text-xs font-bold text-[#102A43] transition hover:text-[#F58220]"
                                    >
                                        View Category

                                        <ArrowUpRight
                                            size={17}
                                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </Link>

                                </div>

                                {/* Products Grid */}
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                                    {category.products?.map((product, index) => (

                                        <Link
                                            key={product.slug}
                                            href={`/${product.slug}`}
                                            className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220]/50 hover:shadow-[0_20px_45px_rgba(16,42,67,0.10)]"
                                        >

                                            {/* Product Image */}
                                            <div className="relative h-[240px] overflow-hidden bg-[#F1F5F9] md:h-[260px]">

                                                <Image
                                                    src={getImage(product.image)}
                                                    alt={product.name}
                                                    fill
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                                    className="object-contain p-3 transition-transform duration-700 group-hover:scale-110"
                                                />

                                                {/* Number */}
                                                {/* <span className="absolute left-4 top-4 flex h-8 min-w-8 items-center justify-center rounded-full bg-white px-2 text-[10px] font-bold text-[#102A43] shadow-sm">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span> */}

                                                {/* Category Label */}
                                                {/* <span className="absolute right-4 top-4 max-w-[65%] truncate rounded-full bg-white/90 px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-[#102A43] backdrop-blur-md">
                                                    {category.name}
                                                </span> */}

                                            </div>


                                            {/* Product Details */}
                                            <div className="flex flex-1 flex-col p-3">

                                                <h4 className="text-base font-semibold leading-snug text-[#102A43] transition-colors group-hover:text-[#F58220]">
                                                    {product.name}
                                                </h4>

                                                <div className="my-2 h-px bg-[#E2E8F0]" />

                                                <div className="flex items-center justify-between">

                                                    <span className="text-xs font-bold text-[#102A43]">
                                                        View Product
                                                    </span>

                                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#102A43] text-white transition-all duration-300 group-hover:bg-[#F58220] group-hover:text-[#102A43]">
                                                        <ArrowRight size={16} />
                                                    </div>

                                                </div>

                                            </div>

                                        </Link>

                                    ))}

                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
