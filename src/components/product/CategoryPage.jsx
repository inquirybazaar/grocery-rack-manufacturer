
import React from "react";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowRight,
    ArrowUpRight,
    ChevronRight,
    Package,
} from "lucide-react";

export default function CategoryPage({ category }) {
    const products = category?.products || [];

    const categoryImage = category.image?.startsWith("/")
        ? category.image
        : `/products/${category.image}`;

    const getProductImage = (image) => {
        if (!image) return "/placeholder.webp";

        return image.startsWith("/")
            ? image
            : `/products/${image}`;
    };

    return (
        <main className="bg-[#F8FAFC]">
            <section className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-[#102A43]">

                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center animate-hero-zoom-in-out"
                    style={{
                        backgroundImage: "url('/categories/2.webp')",
                    }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-[#102A43]/50" />

                {/* Hero Content */}
                <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 text-center md:px-10">

                    {/* Breadcrumb */}
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-7 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/90"
                    >
                        <Link
                            href="/"
                            className="transition hover:text-[#F58220]"
                        >
                            Home
                        </Link>

                        <ChevronRight size={14} />

                        <Link
                            href="/our-products"
                            className="transition hover:text-[#F58220]"
                        >
                            Products
                        </Link>

                        <ChevronRight size={14} />

                        <span className="text-[#F58220]">
                            {category.name}
                        </span>
                    </nav>

                    <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F58220] backdrop-blur-md">
                        Arya Display Product Range
                    </span>

                    <h1 className="mx-auto max-w-4xl text-3xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
                        {category.name}
                    </h1>
                </div>

            </section>

            <section className="px-5 py-10 md:px-10 md:py-15">

                <div className="mx-auto max-w-[1440px]">

                    {/* Section Heading */}
                    <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[#E2E8F0] pb-7 md:flex-row md:items-end">

                        <div>

                            <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F58220]">
                                Explore Our Collection
                            </span>

                            <h2 className="text-2xl font-semibold tracking-tight text-[#102A43] md:text-4xl">
                                Browse Our{" "}
                                <span className="text-[#F58220]">
                                    {category.name}
                                </span>
                            </h2>
                        </div>

                        {/* Product Count */}
                        <div className="flex items-center gap-3 self-start rounded-xl border border-[#E2E8F0] bg-white px-5 py-3 md:self-auto">

                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F58220]/10 text-[#F58220]">
                                <Package size={20} />
                            </div>

                            <div>
                                <p className="text-xl font-bold text-[#102A43]">
                                    {products.length}
                                </p>

                                <p className="text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
                                    Products
                                </p>
                            </div>

                        </div>
                    </div>


                    {/* Product Grid */}
                    {products.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {products.map((product, index) => (

                                <Link
                                    key={product.slug}
                                    href={`/${product.slug}`}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220]/50 hover:shadow-[0_20px_50px_rgba(16,42,67,0.10)]"
                                >
                                    {/* Product Image */}
                                    <div className="relative h-[250px] overflow-hidden bg-[#F1F5F9] md:h-[270px]">

                                        <Image
                                            src={getProductImage(product.image)}
                                            alt={product.alt || product.name}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            className="object-contain p-3 transition-transform duration-700 group-hover:scale-105"
                                        />

                                        {/* Product Number */}
                                        <span className="absolute left-4 top-4 flex h-8 min-w-8 items-center justify-center rounded-full bg-white px-2 text-[10px] font-bold text-[#102A43] shadow-sm">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        {/* Hover Icon */}
                                        <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-[#F58220] text-[#102A43] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                            <ArrowUpRight size={19} />
                                        </div>

                                    </div>

                                    {/* Product Details */}
                                    <div className="flex flex-1 flex-col p-3">
                                        <h3 className="text-[16px] text-center font-semibold leading-snug text-[#102A43] transition-colors duration-300 group-hover:text-[#F58220]">
                                            {product.name}
                                        </h3>

                                        <div className="my-2 h-px w-full bg-[#E2E8F0]" />

                                        {/* View Product */}
                                        <div className="flex mt-auto items-center justify-between">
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
                    ) : (

                        <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white px-5 py-20 text-center">

                            <Package
                                size={40}
                                className="mx-auto text-[#94A3B8]"
                            />

                            <h3 className="mt-5 text-xl font-semibold text-[#102A43]">
                                Products Coming Soon
                            </h3>

                            <p className="mt-2 text-sm text-[#64748B]">
                                We are updating this category.
                                Please check back soon.
                            </p>

                        </div>

                    )}

                </div>

            </section>
        </main>
    );
}
