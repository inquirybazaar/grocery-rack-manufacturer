
"use client";

import { User } from "lucide-react";
import React from "react";

const galleryImages = [
    { src: "/categories/11.webp", className: "left-[7%] top-[22%] h-[150px] w-[106px]" },
    { src: "/categories/12.webp", className: "left-[18%] top-[13%] h-[110px] w-[106px]" },
    { src: "/categories/13.webp", className: "left-[29%] top-[22%] h-[190px] w-[106px]" },
    { src: "/categories/14.webp", className: "left-[42%] top-[7%] h-[235px] w-[106px]" },
    { src: "/categories/15.webp", className: "left-[56%] top-[7%] h-[235px] w-[106px]" },
    { src: "/categories/16.webp", className: "left-[69%] top-[22%] h-[190px] w-[106px]" },
    { src: "/categories/17.webp", className: "left-[80%] top-[13%] h-[110px] w-[106px]" },
    { src: "/categories/18.webp", className: "left-[91%] top-[22%] h-[150px] w-[106px]" },
    { src: "/categories/19.webp", className: "left-[7%] top-[72%] h-[150px] w-[106px]" },
    { src: "/categories/20.webp", className: "left-[18%] top-[63%] h-[110px] w-[106px]" },
    { src: "/categories/11.webp", className: "left-[80%] top-[63%] h-[110px] w-[106px]" },
    { src: "/categories/13.webp", className: "left-[91%] top-[72%] h-[150px] w-[106px]" },
];

const testimonials = [
    {
        quote:
            "The grocery racks transformed our store completely. The quality, finish and space utilization are exactly what we needed.",
        name: "Rahul Sharma",
        role: "Supermarket Owner",
        avatar: "/images/testimonials/customer-1.jpg",
    },
    {
        quote:
            "Excellent rack quality and professional service. Their shelving solutions helped us organize our products much better.",
        name: "Amit Verma",
        role: "Retail Store Owner",
        avatar: "/images/testimonials/customer-2.jpg",
    },
    {
        quote:
            "From planning to installation, the entire process was smooth. The racks are sturdy, functional and look fantastic.",
        name: "Vikas Gupta",
        role: "Grocery Business Owner",
        avatar: "/images/testimonials/customer-3.jpg",
    },
];

function StarRating() {
    return (
        <div className="mb-4 flex gap-0.5 text-[#F58220]">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-[15px] w-[15px]"
                >
                    <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.15 1 5.85L10 14.95l-5.25 2.75 1-5.85L1.5 7.7l5.9-.9L10 1.5z" />
                </svg>
            ))}
        </div>
    );
}

export default function TestimonialsSection() {
    return (
        <section className="bg-[#E9EDF2] px-3 py-5 sm:px-6 sm:py-8">

            <div className="mx-auto max-w-[1500px] bg-white rounded-2xl px-5 pb-16 pt-12 sm:px-10 md:px-12 md:pb-24 md:pt-16 lg:px-20">

                {/* Image Collage + Heading */}
                <div className="relative mx-auto h-[350px] max-w-[1100px] md:h-[440px]">

                    {/* Desktop Image Collage */}
                    <div className="absolute inset-0 hidden md:block">
                        {galleryImages.map((image, index) => (
                            <div key={index}
                                className={`absolute rounded-[18px] ${image.className}`}
                            >
                                <img
                                    src={image.src}
                                    alt="Supermarket shelving and grocery rack installation"
                                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                                />
                            </div>
                        ))}
                    </div>

                    {/* Mobile Image Collage */}
                    <div className="grid h-[190px] grid-cols-4 gap-2 md:hidden">
                        {galleryImages.slice(0, 8).map((image, index) => (
                            <div
                                key={index}
                                className={`overflow-hidden rounded-xl ${index % 3 === 0 ? "h-[125px]" : "h-[100px]"
                                    }`}
                            >
                                <img
                                    src={image.src}
                                    alt="Grocery rack installation"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        ))}
                    </div>

                    {/* Center Heading */}
                    <div className="absolute left-1/2 top-[64%] z-10 w-full -translate-x-1/2 -translate-y-1/2 px-2 text-center md:top-[78%]">

                        <span className="mb-4 inline-flex rounded-full border border-[#102A43]/25 px-5 py-2 text-xs font-medium text-[#102A43]">
                            Testimonials
                        </span>

                        <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#111111] sm:text-3xl md:text-[30px]">
                            Trusted by retailers and
                            <br />
                            <span className="text-[#9AA3AD]">
                                grocery businesses across India
                            </span>
                        </h2>

                    </div>

                </div>

                {/* Testimonials */}
                <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">

                    {testimonials.map((item, index) => (
                        <div key={index} className="flex flex-col bg-[#FAFAF9] border border-gray-200 p-4 rounded-2xl">

                            {/* Stars */}
                            <StarRating />

                            {/* Review */}
                            <p className="mb-5 max-w-[370px] text-[13px] leading-[1.7] text-[#64748B]">
                                "{item.quote}"
                            </p>

                            {/* Customer Details */}
                            <div className="mt-auto flex items-center gap-3">

                                <div className="h-10 w-10 shrink-0 overflow-hidden flex justify-center items-center rounded-full bg-[#E2E8F0]">
                                    <User />
                                </div>

                                <div>
                                    <h4 className="text-[13px] font-bold text-[#102A43]">
                                        {item.name}
                                    </h4>
                                    <p className="mt-0.5 text-xs text-[#64748B]">
                                        {item.role}
                                    </p>
                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}
