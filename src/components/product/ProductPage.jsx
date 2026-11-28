
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import {
    ArrowRight,
    ArrowUpRight,
    ChevronRight,
    Check,
    Phone,
    MessageCircle,
    ShoppingBasket,
    Store,
    Building2,
    Warehouse,
    ShoppingCart,
    Package,
    Layers3,
    ShieldCheck,
    Truck,
    Settings2,
    Ruler,
    Boxes,
} from "lucide-react";

import "swiper/css";

const product = {
    name: "Grocery Wall Rack for Shop",

    category: "Grocery Wall Racks",

    categorySlug: "grocery-wall-racks",

    description:
        "Upgrade your retail space with premium grocery wall racks designed to maximize display capacity and make the most of available store space. Built for durability, functionality and an organized shopping experience.",

    image: "/categories/11.webp",

    features: [
        "Strong and durable metal construction",
        "Space-saving wall-mounted design",
        "Efficient product display arrangement",
        "Customizable shelving configurations",
        "Premium quality finishing",
        "Easy product arrangement and accessibility",
    ],

    specifications: [
        { label: "Product Type", value: "Grocery Wall Rack" },
        { label: "Material", value: "Metal / Steel" },
        { label: "Application", value: "Grocery & Supermarket" },
        { label: "Installation", value: "Wall Mounted" },
        { label: "Customization", value: "Available" },
        { label: "Usage", value: "Retail Display & Storage" },
        { label: "Finish", value: "As Per Requirement" },
        { label: "Manufacturing", value: "Precision Fabrication" },
    ],
};

const applications = [
    {
        name: "Grocery Stores",
        icon: ShoppingBasket,
    },
    {
        name: "Supermarkets",
        icon: Store,
    },
    {
        name: "Retail Shops",
        icon: ShoppingCart,
    },
    {
        name: "Shopping Malls",
        icon: Building2,
    },
    {
        name: "Warehouses",
        icon: Warehouse,
    },
    {
        name: "Convenience Stores",
        icon: Package,
    },
];

export default function ProductPage() {
    const [activeApplication, setActiveApplication] = useState(0);

    const whatsappLink = `https://wa.me/918587901795?text=${encodeURIComponent(
        `Hello Arya Display, I am interested in ${product.name}. Please share product details and quotation.`
    )}`;

    return (
        <main className="overflow-hidden bg-white">
            <section className="bg-[#F8FAFC] px-5 pb-8 pt-8 md:px-10 md:pb-10 md:pt-12">

                <div className="mx-auto max-w-[1440px]">

                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">

                        {/* LEFT - PRODUCT IMAGE */}

                        <div className="relative">

                            <div className="relative flex h-[350px] items-center justify-center overflow-hidden rounded-[22px] bg-[#EDF2F7] sm:h-[450px] lg:h-[570px]">

                                {/* Decorative Circle */}
                                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-[#102A43]/[0.035]" />

                                <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#F58220]/10 blur-3xl" />

                                <div className="relative z-10 h-[85%] w-[90%]">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-contain"
                                    />
                                </div>

                                {/* Image Label */}
                                <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur">
                                    <span className="h-2 w-2 rounded-full bg-[#F58220]" />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#102A43]">
                                        Arya Display
                                    </span>
                                </div>

                                <span className="absolute right-5 top-5 text-[10px] font-bold tracking-widest text-[#94A3B8]">
                                    PRODUCT / 001
                                </span>

                            </div>

                        </div>


                        {/* RIGHT - PRODUCT DETAILS */}

                        <div className="py-3 lg:py-8">

                            {/* Breadcrumb */}
                            <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">

                                <Link href="/" className="hover:text-[#F58220]">
                                    Home
                                </Link>

                                <ChevronRight size={13} />

                                <Link href="/our-products" className="hover:text-[#F58220]">
                                    Products
                                </Link>

                                <ChevronRight size={13} />

                                <Link
                                    href={`/${product.categorySlug}`}
                                    className="hover:text-[#F58220]"
                                >
                                    {product.category}
                                </Link>

                                <ChevronRight size={13} />

                                <span className="text-[#F58220]">
                                    Product
                                </span>

                            </nav>


                            {/* Category */}
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#F58220]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#DF6B0C]">
                                <Package size={14} />
                                {product.category}
                            </span>


                            {/* Product Name */}
                            <h1 className="mt-6 text-3xl font-semibold leading-[1.15] tracking-tight text-[#102A43] sm:text-4xl lg:text-[52px]">
                                {product.name}
                            </h1>


                            <div className="mt-6 h-1 w-16 rounded-full bg-[#F58220]" />


                            {/* Description */}
                            <p className="mt-7 max-w-xl text-sm leading-8 text-[#64748B] md:text-base">
                                {product.description}
                            </p>


                            {/* Quick Highlights */}
                            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">

                                {[
                                    "Quality Construction",
                                    "Custom Solutions",
                                    "Retail Ready",
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-2">
                                        <Check size={15} className="text-[#F58220]" />
                                        <span className="text-xs font-semibold text-[#334155]">
                                            {item}
                                        </span>
                                    </div>
                                ))}

                            </div>


                            {/* THREE ACTION BUTTONS */}
                            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">

                                {/* Get Quote */}
                                <Link
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex h-14 items-center justify-center gap-2 rounded-xl bg-[#102A43] px-3 text-xs font-bold text-white transition-all duration-300 hover:bg-[#F58220] hover:text-[#102A43]"
                                >
                                    Get Quote Now
                                    <ArrowUpRight size={17} />
                                </Link>

                                {/* Call */}
                                <a
                                    href="tel:+918587901795"
                                    className="flex h-14 items-center justify-center gap-2 rounded-xl border border-[#102A43]/20 bg-white px-3 text-xs font-bold text-[#102A43] transition-all hover:border-[#F58220] hover:bg-[#F58220]"
                                >
                                    <Phone size={16} />
                                    Call Now
                                </a>

                                {/* WhatsApp */}
                                <Link
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-14 items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3 text-xs font-bold text-[#102A43] transition-all hover:border-[#F58220] hover:bg-[#FFF7ED]"
                                >
                                    <MessageCircle size={17} className="text-[#F58220]" />
                                    WhatsApp
                                </Link>

                            </div>


                            {/* Contact Note */}
                            <div className="mt-8 flex items-center gap-3 border-t border-[#E2E8F0] pt-6">

                                <ShieldCheck size={21} className="shrink-0 text-[#F58220]" />

                                <p className="text-xs leading-5 text-[#64748B]">
                                    Contact our team for product details,
                                    customization and bulk enquiries.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            <section className="px-5 py-10 md:px-10 md:py-15">

                <div className="mx-auto max-w-[1440px]">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

                        {/* LEFT - FEATURES */}

                        <div>

                            <span className="text-[11px] font-bold uppercase tracking-[0.23em] text-[#F58220]">
                                Product Advantages
                            </span>

                            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#102A43] md:text-4xl">
                                Key Features That
                                <span className="text-[#F58220]">
                                    {" "}Make a Difference.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-lg text-sm leading-7 text-[#64748B]">
                                Thoughtfully designed shelving solutions
                                that help businesses organize products,
                                optimize space and create better retail displays.
                            </p>


                            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">

                                {product.features.map((feature, index) => (

                                    <div
                                        key={feature}
                                        className="group flex gap-4 border-b border-[#E2E8F0] pb-5"
                                    >

                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220] transition-colors duration-300 group-hover:bg-[#F58220] group-hover:text-[#102A43]">
                                            {index % 3 === 0 && <ShieldCheck size={20} />}
                                            {index % 3 === 1 && <Layers3 size={20} />}
                                            {index % 3 === 2 && <Settings2 size={20} />}
                                        </div>

                                        <div>
                                            <span className="text-[10px] font-bold tracking-widest text-[#F58220]">
                                                0{index + 1}
                                            </span>

                                            <h3 className="mt-1 text-sm font-semibold leading-6 text-[#102A43]">
                                                {feature}
                                            </h3>
                                        </div>

                                    </div>

                                ))}

                            </div>

                        </div>


                        {/* RIGHT - IMAGE */}

                        <div className="relative">

                            <div className="relative h-[380px] overflow-hidden rounded-[22px] bg-[#EDF2F7] md:h-[550px]">

                                <Image
                                    src="/products/grocery-wall-racks.webp"
                                    alt="Grocery wall rack features"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-700 hover:scale-105"
                                />

                            </div>

                            {/* Floating Highlight */}
                            <div className="absolute -bottom-6 left-5 right-5 rounded-xl bg-[#102A43] p-5 shadow-xl md:-left-8 md:right-12 md:p-6">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F58220] text-[#102A43]">
                                        <Settings2 size={23} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-bold text-white">
                                            Designed Around Your Store
                                        </h3>

                                        <p className="mt-1 text-xs leading-5 text-white/60">
                                            Practical display solutions for different retail requirements.
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            <section className="bg-[#F1F5F9] px-5 py-10 md:px-10 md:py-15">

                <div className="mx-auto max-w-[1440px]">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

                        {/* LEFT - PRODUCT IMAGE */}

                        <div className="relative order-2 lg:order-1">

                            <div className="relative flex h-[350px] items-center justify-center overflow-hidden rounded-[22px] bg-white p-8 md:h-[540px] md:p-12">

                                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-[#102A43]/[0.035]" />

                                <Image
                                    src={product.image}
                                    alt={`${product.name} technical view`}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-contain p-8"
                                />

                                <div className="absolute bottom-5 left-5 rounded-full bg-[#102A43] px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white">
                                    Product Details
                                </div>

                            </div>

                        </div>


                        {/* RIGHT - SPECIFICATIONS TABLE */}

                        <div className="order-1 lg:order-2">

                            <span className="text-[11px] font-bold uppercase tracking-[0.23em] text-[#F58220]">
                                Product Information
                            </span>

                            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#102A43] md:text-4xl">
                                Technical
                                <span className="text-[#F58220]">
                                    {" "}Specifications.
                                </span>
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-[#64748B]">
                                Explore the essential product information
                                and specifications to understand the
                                solution better.
                            </p>


                            {/* Table */}
                            <div className="mt-8 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">

                                <div className="flex items-center justify-between bg-[#102A43] px-5 py-5 md:px-7">

                                    <h3 className="text-sm font-bold text-white">
                                        Product Specifications
                                    </h3>

                                    <Ruler size={21} className="text-[#F58220]" />

                                </div>


                                <div className="divide-y divide-[#E2E8F0]">

                                    {product.specifications.map((spec, index) => (

                                        <div
                                            key={spec.label}
                                            className={`grid grid-cols-2 gap-4 px-5 py-4 md:px-7 ${index % 2 === 0
                                                ? "bg-white"
                                                : "bg-[#F8FAFC]"
                                                }`}
                                        >

                                            <span className="text-xs font-medium text-[#64748B] md:text-sm">
                                                {spec.label}
                                            </span>

                                            <span className="text-right text-xs font-semibold text-[#102A43] md:text-sm">
                                                {spec.value}
                                            </span>

                                        </div>

                                    ))}

                                </div>

                            </div>


                            <p className="mt-4 text-[11px] leading-5 text-[#94A3B8]">
                                Specifications and customization options
                                can be confirmed with our team.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            <section className="overflow-hidden bg-white px-5 py-10 md:px-10 md:py-15">

                <div className="mx-auto max-w-[1440px]">

                    {/* Heading */}
                    <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">

                        <div>

                            <span className="text-[11px] font-bold uppercase tracking-[0.23em] text-[#F58220]">
                                Where We Serve
                            </span>

                            <h2 className="mt-4 text-3xl font-semibold text-[#102A43] md:text-4xl">
                                Industry Applications
                            </h2>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-[#64748B]">
                                Our shelving solutions are designed to support
                                product display and storage needs across
                                different industries.
                            </p>

                        </div>


                        {/* Slider Navigation */}
                        <div className="flex items-center gap-3">

                            <button
                                type="button"
                                className="application-prev flex h-11 w-11 items-center justify-center rounded-full border border-[#102A43]/20 text-[#102A43] transition hover:border-[#F58220] hover:bg-[#F58220]"
                                aria-label="Previous applications"
                            >
                                <ArrowRight size={18} className="rotate-180" />
                            </button>

                            <button
                                type="button"
                                className="application-next flex h-11 w-11 items-center justify-center rounded-full bg-[#F58220] text-[#102A43] transition hover:bg-[#102A43] hover:text-white"
                                aria-label="Next applications"
                            >
                                <ArrowRight size={18} />
                            </button>

                        </div>

                    </div>


                    {/* Applications Slider */}
                    <Swiper
                        modules={[Navigation]}
                        navigation={{
                            prevEl: ".application-prev",
                            nextEl: ".application-next",
                        }}
                        spaceBetween={16}
                        slidesPerView={1.5}
                        watchOverflow={true}
                        breakpoints={{
                            480: {
                                slidesPerView: 2,
                                spaceBetween: 16,
                            },
                            640: {
                                slidesPerView: 3,
                                spaceBetween: 18,
                            },
                            900: {
                                slidesPerView: 4,
                                spaceBetween: 18,
                            },
                            1200: {
                                slidesPerView: 5,
                                spaceBetween: 20,
                            },
                        }}
                        className="!overflow-visible"
                    >

                        {applications.map((item, index) => {

                            const Icon = item.icon;

                            return (
                                <SwiperSlide key={item.name}>

                                    <button
                                        type="button"
                                        onClick={() => setActiveApplication(index)}
                                        className={`group flex min-h-[205px] w-full flex-col items-start justify-between rounded-2xl border p-5 text-left transition-all duration-300 md:min-h-[225px] md:p-6 ${activeApplication === index
                                            ? "border-[#F58220] bg-[#102A43] shadow-xl"
                                            : "border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#F58220] hover:bg-white"
                                            }`}
                                    >

                                        <div className="flex w-full items-center justify-between">

                                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all ${activeApplication === index
                                                ? "bg-[#F58220] text-[#102A43]"
                                                : "bg-[#102A43] text-[#F58220] group-hover:bg-[#F58220] group-hover:text-[#102A43]"
                                                }`}>
                                                <Icon size={22} />
                                            </div>

                                            <span className={`text-[10px] font-bold tracking-widest ${activeApplication === index
                                                ? "text-white/40"
                                                : "text-[#94A3B8]"
                                                }`}>
                                                0{index + 1}
                                            </span>

                                        </div>


                                        <div className="mt-8">

                                            <h3 className={`text-base font-semibold ${activeApplication === index
                                                ? "text-white"
                                                : "text-[#102A43]"
                                                }`}>
                                                {item.name}
                                            </h3>

                                            <div className={`mt-3 h-[3px] w-9 rounded-full transition-all ${activeApplication === index
                                                ? "w-14 bg-[#F58220]"
                                                : "bg-[#CBD5E1] group-hover:w-14 group-hover:bg-[#F58220]"
                                                }`} />

                                        </div>

                                    </button>

                                </SwiperSlide>
                            );
                        })}

                    </Swiper>

                </div>

            </section>
        </main>
    );
}