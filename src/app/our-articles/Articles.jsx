
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Search,
    Newspaper,
} from "lucide-react";

export default function Articles() {
    const [blogs, setBlogs] = useState([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        page: 1,
        total: 0,
        totalPages: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `/api/blogs?page=${page}&limit=9&search=${encodeURIComponent(search)}`,
                    {
                        signal: controller.signal,
                        cache: "no-store",
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to load articles");
                }

                const result = await response.json();

                if (!result.success) {
                    throw new Error(result.message || "Something went wrong");
                }

                setBlogs(result.blogs || []);
                setPagination(result.pagination);

            } catch (err) {
                if (err.name !== "AbortError") {
                    setError("Unable to load articles. Please try again.");
                    setBlogs([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 350);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [page, search]);

    const handleSearch = (value) => {
        setSearch(value);
        setPage(1);
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <main>
            {/* HERO SECTION */}
            <section className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-[#102A43]">

                <div
                    className="absolute inset-0 bg-cover bg-center animate-hero-zoom-in-out"
                    style={{
                        backgroundImage: "url('/categories/2.webp')",
                    }}
                />

                <div className="absolute inset-0 bg-[#102A43]/65" />

                <div className="relative z-10 px-5 text-center">

                    <nav className="flex items-center justify-center gap-3 text-sm">
                        <Link
                            href="/"
                            className="font-medium text-white/90! transition hover:text-[#F58220]"
                        >
                            Home
                        </Link>

                        <span className="text-[#F58220]">/</span>

                        <span className="font-semibold text-[#F58220]">
                            Our Articles
                        </span>
                    </nav>

                    <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl lg:text-7xl">
                        Our <span className="text-[#F58220]">Articles</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
                        Explore the latest insights, industry trends, retail
                        solutions and expert knowledge from Arya Insulation.
                    </p>

                </div>
            </section>

            {/* ARTICLES SECTION */}
            <section className="bg-[#F8FAFC] px-5 py-12 md:px-10 md:py-15">

                <div className="mx-auto max-w-[1440px]">

                    {/* SECTION HEADER */}
                    <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.23em] text-[#F58220]">
                                Knowledge & Insights
                            </span>

                            <h2 className="text-3xl font-bold text-[#102A43] md:text-5xl">
                                Explore Our <span className="text-[#F58220]">Latest Blogs.</span>
                            </h2>
                        </div>

                        {/* SEARCH */}
                        <div className="relative w-full lg:max-w-[350px]">

                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                placeholder="Search articles..."
                                className="h-14 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-5 text-sm text-[#102A43] outline-none transition focus:border-[#F58220] focus:ring-2 focus:ring-[#F58220]/10"
                            />

                        </div>
                    </div>

                    {/* LOADING SKELETON */}
                    {loading && (
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

                            {[1, 2, 3, 4, 5, 6].map((item) => (
                                <div
                                    key={item}
                                    className="overflow-hidden rounded-xl border border-gray-200 bg-white"
                                >
                                    <div className="aspect-[16/10] animate-pulse bg-gray-200" />

                                    <div className="space-y-4 p-5">
                                        <div className="h-3 w-28 animate-pulse rounded bg-gray-200" />
                                        <div className="h-6 w-full animate-pulse rounded bg-gray-200" />
                                        <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />
                                        <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                                    </div>
                                </div>
                            ))}

                        </div>
                    )}

                    {/* ERROR */}
                    {!loading && error && (
                        <div className="rounded-xl border border-red-200 bg-white px-5 py-16 text-center">
                            <p className="text-sm font-semibold text-red-500">
                                {error}
                            </p>

                            <button
                                onClick={() => setPage(page)}
                                className="mt-5 rounded-lg bg-[#102A43] px-6 py-3 text-sm font-semibold text-white"
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* BLOG GRID */}
                    {!loading && !error && blogs.length > 0 && (
                        <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                            {blogs.map((blog, index) => (
                                <article
                                    key={blog._id || blog.slug}
                                    className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                                >
                                    {/* IMAGE */}
                                    <Link
                                        href={`/our-articles/${blog.slug}`}
                                        className="relative block aspect-[4/4] overflow-hidden bg-gray-100"
                                    >

                                        {blog.image ? (
                                            <img
                                                src={blog.image}
                                                alt={blog.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center bg-[#102A43]">
                                                <Newspaper
                                                    size={55}
                                                    className="text-[#F58220]"
                                                />
                                            </div>
                                        )}

                                        {/* IMAGE OVERLAY */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/50 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100" />

                                        {/* ARTICLE NUMBER */}
                                        <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs font-bold text-[#102A43] shadow-lg">
                                            {String((page - 1) * 9 + index + 1).padStart(2, "0")}
                                        </div>

                                        {/* ARROW */}
                                        <div className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-[#F58220] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                            <ArrowUpRight size={22} />
                                        </div>

                                    </Link>

                                    {/* CONTENT */}
                                    <div className="px-4 py-2">
                                        {/* DATE */}
                                        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-400">
                                            <CalendarDays
                                                size={15}
                                                className="text-[#F58220]"
                                            />

                                            <span>
                                                {formatDate(blog.publishDate)}
                                            </span>
                                        </div>

                                        {/* TITLE */}
                                        <Link href={`/our-articles/${blog.slug}`}>
                                            <h3 className="line-clamp-2 text-lg font-bold leading-7 text-[#102A43] transition-colors duration-300 group-hover:text-[#F58220]">
                                                {blog.title}
                                            </h3>
                                        </Link>

                                        {/* READ MORE */}
                                        <div className="mt-2 border-t border-gray-100 pt-2">

                                            <Link
                                                href={`/articles/${blog.slug}`}
                                                className="inline-flex items-center gap-2 text-sm font-bold text-[#102A43] transition-all duration-300 hover:gap-4 hover:text-[#F58220]"
                                            >
                                                Read Article

                                                <ArrowUpRight size={17} />
                                            </Link>

                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                    {/* EMPTY STATE */}
                    {!loading && !error && blogs.length === 0 && (

                        <div className="rounded-2xl border border-gray-200 bg-white px-5 py-20 text-center">

                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#102A43]/5">
                                <Newspaper size={35} className="text-[#F58220]" />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-[#102A43]">
                                No Articles Found
                            </h3>

                            <p className="mt-3 text-sm text-gray-500">
                                {search
                                    ? "Try searching with a different keyword."
                                    : "No articles have been published yet."
                                }
                            </p>

                            {search && (
                                <button
                                    onClick={() => handleSearch("")}
                                    className="mt-6 rounded-lg bg-[#F58220] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#102A43]"
                                >
                                    Clear Search
                                </button>
                            )}

                        </div>
                    )}

                    {/* PAGINATION */}
                    {!loading && !error && pagination.totalPages > 1 && (

                        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">

                            {/* PREVIOUS */}
                            <button
                                disabled={page === 1}
                                onClick={() => {
                                    setPage((prev) => Math.max(1, prev - 1));
                                    window.scrollTo({ top: 500, behavior: "smooth" });
                                }}
                                className="flex h-11 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-[#102A43] transition hover:border-[#F58220] hover:bg-[#F58220] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={18} />
                                Previous
                            </button>


                            {/* PAGE NUMBERS */}
                            {Array.from(
                                { length: pagination.totalPages },
                                (_, i) => i + 1
                            )
                                .filter((num) =>
                                    num === 1 ||
                                    num === pagination.totalPages ||
                                    Math.abs(num - page) <= 1
                                )
                                .map((num, index, arr) => (

                                    <React.Fragment key={num}>

                                        {index > 0 && arr[index - 1] !== num - 1 && (
                                            <span className="px-1 text-gray-400">...</span>
                                        )}

                                        <button
                                            onClick={() => {
                                                setPage(num);
                                                window.scrollTo({ top: 500, behavior: "smooth" });
                                            }}
                                            className={`flex h-11 w-11 items-center justify-center rounded-lg text-sm font-bold transition ${page === num
                                                ? "bg-[#102A43] text-white"
                                                : "border border-gray-200 bg-white text-[#102A43] hover:border-[#F58220] hover:bg-[#F58220]"
                                                }`}
                                        >
                                            {num}
                                        </button>

                                    </React.Fragment>
                                ))}


                            {/* NEXT */}
                            <button
                                disabled={page === pagination.totalPages}
                                onClick={() => {
                                    setPage((prev) =>
                                        Math.min(pagination.totalPages, prev + 1)
                                    );
                                    window.scrollTo({ top: 500, behavior: "smooth" });
                                }}
                                className="flex h-11 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-[#102A43] transition hover:border-[#F58220] hover:bg-[#F58220] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                                <ChevronRight size={18} />
                            </button>

                        </div>

                    )}
                </div>
            </section>
        </main>
    );
}