import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, MoveRight, Newspaper } from "lucide-react";
import { getAllCategories } from "@/utils/products";
import { connectDB } from "@/libs/db";
import Blog from "@/models/Blog";

export default async function Sitemap() {
    const categories = getAllCategories();
    let blogs = [];

    try {
        await connectDB();
        blogs = await Blog.find({
            publishDate: { $lte: new Date() },
        })
            .select("title slug publishDate")
            .sort({ publishDate: -1, _id: -1 })
            .lean();
    } catch (error) {
        console.error("Sitemap articles error:", error);
    }

    const pages = [
        { name: "Home", href: "/", description: "Discover Arya Display." },
        { name: "About Us", href: "/about-us", description: "Get to know our company." },
        { name: "Our Products", href: "/our-products", description: "Browse our complete collection." },
        { name: "Our Projects", href: "/our-projects", description: "Explore our completed work." },
        { name: "Our Articles", href: "/our-articles", description: "Read our latest articles." },
        { name: "Contact Us", href: "/contact-us", description: "Talk to our team or request a quote." },
        { name: "Sitemap", href: "/sitemap", description: "Browse all pages on this website." },
    ];
    const locationPages = [
        {
            name: "Grocery Racks in Ghaziabad",
            href: "/grocery-racks-in-ghaziabad",
            description: "Grocery rack solutions and installation in Ghaziabad.",
        },
        {
            name: "Grocery Racks in Delhi",
            href: "/grocery-racks-in-delhi",
            description: "Grocery rack solutions and installation in Delhi.",
        },
        {
            name: "Grocery Racks in Gurugram",
            href: "/grocery-racks-in-gurgaon",
            description: "Grocery rack solutions and installation in Gurugram.",
        },
        {
            name: "Grocery Racks in Noida",
            href: "/grocery-racks-in-noida",
            description: "Grocery rack solutions and installation in Noida.",
        },
         {
            name: "Grocery Rack Manufacturer in India",
            href: "/grocery-racks-manufacturer-india",
            description: "Grocery racks and supermarket shelving solutions for retailers across India.",
        },
    ];

    return (
        <main className="bg-[#F8FAFC]">
            <section className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-[#102A43]">

                <div
                    className="absolute inset-0 bg-cover bg-center animate-hero-zoom-in-out"
                    style={{
                        backgroundImage: "url('/categories/9.webp')",
                    }}
                />

                <div className="absolute inset-0 bg-[#102A43]/65" />

                <div className="relative z-10 px-5 text-center">
                    <nav className="flex items-center justify-center gap-3 text-sm">
                        <a href="/" className="font-medium text-white/90! transition hover:text-[#F58220]">
                            Home
                        </a>

                        <span className="text-[#F58220]">/</span>

                        <span className="font-semibold text-[#F58220]">
                            Sitemap
                        </span>
                    </nav>

                    <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl lg:text-7xl">
                        Website <span className="text-[#F58220]">Sitemap</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
                        Find your way around. Browse our key pages, product categories,
                        and individual product solutions in one place.
                    </p>
                </div>
            </section>

            <div className="mx-auto max-w-7xl space-y-14 px-5 py-8 md:px-8 md:py-10">
                <section aria-labelledby="main-pages-heading">
                    <div className="mb-5">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F58220]">
                            Start here
                        </p>
                        <h2 id="main-pages-heading" className="mt-2 text-2xl font-bold text-[#102A43] md:text-3xl">
                            Main pages
                        </h2>
                    </div>
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {pages.map((page) => (
                            <li key={page.href}>
                                <Link
                                    href={page.href}
                                    aria-current={page.href === "/sitemap" ? "page" : undefined}
                                    className="group flex h-full items-center justify-between rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#F58220]/50 hover:shadow-md"
                                >
                                    <span>
                                        <span className="block font-bold text-[#102A43] transition group-hover:text-[#F58220]">
                                            {page.name}
                                        </span>
                                        <span className="mt-1 block text-sm leading-6 text-[#64748B]">
                                            {page.description}
                                        </span>
                                    </span>
                                    <ArrowUpRight size={18} className="ml-4 shrink-0 text-[#F58220]" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="location-pages-heading">
                    <div className="mb-5">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F58220]">
                            Service locations
                        </p>
                        <h2 id="location-pages-heading" className="mt-2 text-2xl font-bold text-[#102A43] md:text-3xl">
                            Grocery rack locations
                        </h2>
                    </div>
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {locationPages.map((page) => (
                            <li key={page.href}>
                                <Link
                                    href={page.href}
                                    className="group flex h-full items-center gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#F58220]/50 hover:shadow-md"
                                >
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED] text-[#F58220]">
                                        <MapPin size={20} aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block font-bold text-[#102A43] transition group-hover:text-[#F58220]">
                                            {page.name}
                                        </span>
                                        <span className="mt-1 block text-sm leading-6 text-[#64748B]">
                                            {page.description}
                                        </span>
                                    </span>
                                    <ArrowUpRight size={18} className="ml-auto shrink-0 text-[#F58220]" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="articles-heading">
                    <div className="mb-5">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F58220]">
                            Latest insights
                        </p>
                        <h2 id="articles-heading" className="mt-2 text-2xl font-bold text-[#102A43] md:text-3xl">
                            Blog articles
                        </h2>
                    </div>
                    {blogs.length > 0 ? (
                        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {blogs.map((blog) => (
                                <li key={blog._id?.toString() || blog.slug}>
                                    <Link
                                        href={`/our-articles/${blog.slug}`}
                                        className="group flex h-full items-center gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#F58220]/50 hover:shadow-md"
                                    >
                                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED] text-[#F58220]">
                                            <Newspaper size={20} aria-hidden="true" />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="line-clamp-2 block font-bold leading-6 text-[#102A43] transition group-hover:text-[#F58220]">
                                                {blog.title}
                                            </span>
                                        </span>
                                        <ArrowUpRight size={18} className="ml-auto shrink-0 text-[#F58220]" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <Link
                            href="/our-articles"
                            className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-bold text-[#102A43] transition hover:border-[#F58220]/50 hover:text-[#F58220]"
                        >
                            Browse articles
                            <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                    )}
                </section>

                <section aria-labelledby="product-pages-heading">
                    <div className="mb-5">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F58220]">
                            Browse the collection
                        </p>
                        <h2 id="product-pages-heading" className="mt-2 text-2xl font-bold text-[#102A43] md:text-3xl">
                            Product categories &amp; products
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#64748B]">
                            Open a category to explore its product pages.
                        </p>
                    </div>
                    <div className="grid gap-5 lg:grid-cols-2">
                        {categories.map((category) => (
                            <section
                                key={category.slug}
                                aria-labelledby={`${category.slug}-heading`}
                                className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm"
                            >
                                <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-white px-5 py-4">
                                    <div>
                                        <h3 id={`${category.slug}-heading`} className="font-bold text-[#102A43]">
                                            <Link
                                                href={`/${category.slug}`}
                                                className="transition hover:text-[#F58220]"
                                            >
                                                {category.name}
                                            </Link>
                                        </h3>
                                        <p className="mt-1 text-xs text-[#64748B]">
                                            {category.products.length} {category.products.length === 1 ? "product" : "products"}
                                        </p>
                                    </div>
                                    <Link
                                        href={`/${category.slug}`}
                                        aria-label={`View ${category.name} category`}
                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8FAFC] text-[#F58220] transition hover:bg-[#102A43] hover:text-white!"
                                    >
                                        <MoveRight size={17} />
                                    </Link>
                                </div>
                                <ul className="divide-y divide-[#F1F5F9] px-5">
                                    {category.products.map((product) => (
                                        <li key={product.slug}>
                                            <Link
                                                href={`/${product.slug}`}
                                                className="group flex items-center justify-between gap-3 py-3 text-sm text-[#475569] transition hover:text-[#F58220]"
                                            >
                                                <span>{product.name}</span>
                                                <ArrowUpRight
                                                    size={15}
                                                    aria-hidden="true"
                                                    className="shrink-0 text-[#94A3B8] transition group-hover:text-[#F58220]"
                                                />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}