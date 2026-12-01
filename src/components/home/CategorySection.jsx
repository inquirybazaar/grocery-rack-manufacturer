"use client";

import Link from "next/link";
import Image from "next/image";
import { products } from "@/utils/data";

export default function CategorySection() {
    return (
        <section className="py-16 bg-[#F5F7FA]">
            <div className="max-w-[1500px] mx-auto px-5">
                {/* Heading */}
                <div className="text-center mb-10">
                    <p className="text-[#F58220] font-bold tracking-[3px] text-sm uppercase mb-1">
                        Explore Our Categories
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
                        Find The Perfect{" "}
                        <span className="text-[#F58220]">
                            Display Racks
                        </span>
                    </h2>
                </div>

                {/* Category Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-5">

                    {products.map((category, index) => (
                        <Link
                            href={category.slug}
                            key={index}
                            className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#F58220] hover:shadow-xl transition-all duration-300"
                        >
                            {/* Image */}
                            <div className="relative aspect-square overflow-hidden bg-white p-4">
                                <Image
                                    src={category.image}
                                    alt={category.name}
                                    width={1254}
                                    height={1254}
                                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Name */}
                            <div className="px-1 py-2 text-center border-t border-gray-100">
                                <h3 className="text-sm font-bold text-[#102A43] group-hover:text-[#F58220] transition-colors duration-300 line-clamp-2">
                                    {category.name}
                                </h3>
                            </div>
                        </Link>
                    ))}

                </div>
            </div>
        </section>
    );
}