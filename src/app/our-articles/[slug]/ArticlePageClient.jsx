
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
    CalendarDays,
    ChevronRight,
    ArrowLeft,
    ArrowUpRight,
    MessageCircle,
    Clock3,
    Newspaper,
} from "lucide-react";
import Image from "next/image";

export default function ArticlePage() {
    const { slug } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!slug) return;

        const controller = new AbortController();

        const fetchBlog = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `/api/blogs/${encodeURIComponent(slug)}`,
                    {
                        signal: controller.signal,
                        cache: "no-store",
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || "Article not found");
                }

                setBlog(result.blog);

            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message || "Unable to load article");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchBlog();

        return () => controller.abort();

    }, [slug]);

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    // Loading
    if (loading) {
        return (
            <main className="min-h-screen bg-[#F8FAFC] px-5 py-20">
                <div className="mx-auto max-w-5xl animate-pulse">
                    <div className="h-5 w-40 rounded bg-gray-200" />
                    <div className="mt-8 h-12 w-3/4 rounded bg-gray-200" />
                    <div className="mt-4 h-5 w-48 rounded bg-gray-200" />
                    <div className="mt-10 aspect-[16/8] rounded-2xl bg-gray-200" />
                    <div className="mt-10 space-y-4">
                        <div className="h-4 rounded bg-gray-200" />
                        <div className="h-4 w-5/6 rounded bg-gray-200" />
                        <div className="h-4 w-4/6 rounded bg-gray-200" />
                    </div>
                </div>
            </main>
        );
    }

    // Error
    if (error || !blog) {
        return (
            <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F8FAFC] px-5 text-center">

                <Newspaper size={55} className="text-[#F58220]" />

                <h1 className="mt-6 text-3xl font-bold text-[#102A43]">
                    Article Not Found
                </h1>

                <p className="mt-3 text-sm text-gray-500">
                    {error || "The article you are looking for is unavailable."}
                </p>

                <Link
                    href="/articles"
                    className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#102A43] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#F58220]"
                >
                    <ArrowLeft size={17} />
                    Back to Articles
                </Link>

            </main>
        );
    }

    return (
        <main className="bg-white">
            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-[#102A43] px-5 py-16 md:px-10 md:py-15">
                <div className="absolute inset-0 bg-gradient-to-r from-[#102A43] via-[#102A43]/25 to-[#102A43]/35" />
                <div className="relative z-10 mx-auto max-w-5xl">
                    {/* Breadcrumb */}
                    <nav className="mb-10 flex flex-wrap items-center gap-2 text-xs font-medium text-white/90!">

                        <Link href="/" className="transition hover:text-[#F58220]">
                            Home
                        </Link>

                        <ChevronRight size={14} />

                        <Link href="/our-articles" className="transition hover:text-[#F58220]">
                            Articles
                        </Link>

                        <ChevronRight size={14} />

                        <span className="max-w-[200px] truncate text-[#F58220]">
                            {blog.title}
                        </span>

                    </nav>

                    {/* Title */}
                    <h1 className="max-w-4xl text-3xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                        {blog.title}
                    </h1>

                    {/* Date */}
                    <div className="mt-2 flex flex-wrap items-center gap-5 text-sm text-white/70">
                        <div className="flex items-center gap-2">
                            <CalendarDays size={17} className="text-[#F58220]" />
                            {formatDate(blog.publishDate)}
                        </div>
                    </div>
                </div>
            </section>

            {/* ARTICLE CONTENT */}
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* LEFT - STICKY IMAGE */}
                    <div className="relative">
                        <div className="lg:sticky lg:top-28">
                            <div className="relative h-[350px] overflow-hidden rounded-2xl sm:h-[500px] lg:h-[calc(100vh-140px)]">
                                <Image
                                    src={blog.image || "/categories/2.webp"}
                                    alt={blog.title}
                                    fill
                                    priority
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/70 via-transparent to-transparent" />

                                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                                    <span className="mb-3 inline-block rounded-full bg-[#F58220] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                                        Arya Insulation
                                    </span>

                                    <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                                        {blog.title}
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT - SCROLLING CONTENT */}
                    <div className="min-w-0">
                        <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-2">
                                <CalendarDays size={16} className="text-[#F58220]" />
                                {new Date(blog.publishDate).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                })}
                            </span>
                        </div>

                        <h1 className="mb-6 text-3xl font-bold leading-tight text-[#102A43] sm:text-4xl">
                            {blog.title}
                        </h1>

                        {/* ARTICLE CONTENT */}
                        <article
                            className="blog-content"
                            dangerouslySetInnerHTML={{ __html: blog.content }}
                        />

                        {/* BOTTOM CTA */}
                        <div className="mt-12 rounded-2xl bg-[#102A43] p-7 text-white sm:p-9">
                            <h3 className="mb-3 text-2xl font-bold">
                                Looking for Quality Display Racks?
                            </h3>

                            <p className="mb-6 leading-7 text-gray-300">
                                Get in touch with Arya Insulation for customized retail
                                display rack solutions for your business.
                            </p>

                            <Link
                                href="/contact-us"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#F58220] px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
                            >
                                Get a Free Quote
                                <ArrowUpRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* CONTENT STYLING */}
            <style jsx global>{`
                .blog-content {
                    font-size: 15px;
                    line-height: 2;
                    overflow-wrap: anywhere;
                }

                .blog-content h1,
                .blog-content h2,
                .blog-content h3,
                .blog-content h4 {
                    color: #102A43;
                    font-weight: 700;
                    line-height: 1.35;
                    margin-top: 2rem;
                    margin-bottom: 1rem;
                }

                .blog-content h1 {
                    font-size: 2rem;
                }

                .blog-content h2 {
                    font-size: 1.65rem;
                }

                .blog-content h3 {
                    font-size: 1.3rem;
                }

                .blog-content p {
                    margin-bottom: 1.25rem;
                }

                .blog-content ul,
                .blog-content ol {
                    padding-left: 1.5rem;
                    margin-bottom: 1.5rem;
                }

                .blog-content ul {
                    list-style-type: disc;
                }

                .blog-content ol {
                    list-style-type: decimal;
                }

                .blog-content li {
                    margin-bottom: 0.5rem;
                    padding-left: 0.25rem;
                }

                .blog-content a {
                    color: #DF6B0C;
                    text-decoration: underline;
                }

                .blog-content img {
                    max-width: 100%;
                    height: auto;
                    border-radius: 12px;
                    margin: 1.5rem 0;
                }

                .blog-content blockquote {
                    border-left: 4px solid #F58220;
                    padding: 1rem 1.5rem;
                    background: #F8FAFC;
                    margin: 1.5rem 0;
                    color: #475569;
                }

                .blog-content table {
                    display: block;
                    max-width: 100%;
                    overflow-x: auto;
                    border-collapse: collapse;
                    margin: 1.5rem 0;
                }

                .blog-content th,
                .blog-content td {
                    border: 1px solid #E2E8F0;
                    padding: 10px 14px;
                    text-align: left;
                }

                .blog-content th {
                    background: #102A43;
                    color: white;
                }

                .blog-content iframe {
                    max-width: 100%;
                }
            `}</style>

        </main>
    );
}
