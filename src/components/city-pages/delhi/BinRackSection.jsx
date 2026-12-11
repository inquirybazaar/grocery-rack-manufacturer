
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

export default function BinRackSection() {
    const features = [
        "Food-grade bins with lids and front scoop openings",
        "12–24 bins per rack, labelled by variety and price",
        "Sloped base so the last kilo slides to the front",
        "Easy-clean powder coat for daily wiping",
    ];

    return (
        <section className="relative overflow-hidden bg-[#101D30] py-8 md:py-10 lg:py-14">

            <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-10 px-5 md:px-10 lg:grid-cols-2 lg:gap-16">

                {/* LEFT CONTENT */}
                <div className="text-white">

                    <span className="mb-2 inline-block text-sm font-bold uppercase tracking-[2px] text-[#F58220]">
                        Loose Staples
                    </span>

                    <h2 className="max-w-[750px] text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl md:text-5xl">
                        Bin Racks for Loose Dal, Rice and Spices
                    </h2>

                    <p className="mt-6 max-w-[720px] text-base leading-[1.4] text-[#B7C5D8] md:text-xl">
                        Many Delhi provision stores still sell staples loose by
                        weight. A bin rack keeps each variety separate, visible
                        and easy to scoop, instead of open sacks on the floor.
                    </p>

                    {/* Features */}
                    <div className="mt-5 space-y-4">

                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3"
                            >
                                <Check
                                    size={22}
                                    strokeWidth={3}
                                    className="mt-0.5 shrink-0 text-[#F58220]"
                                />

                                <p className="text-sm font-medium leading-relaxed text-white md:text-lg">
                                    {feature}
                                </p>
                            </div>
                        ))}

                    </div>

                    {/* CTA */}
                    <div className="mt-8">
                        <Link
                            href="/contact-us"
                            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#F58220] px-7 py-4 text-base font-bold hover:text-[#102A43]! transition-all duration-300 hover:bg-white hover:-translate-y-1"
                        >
                            Plan My Bin Rack

                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </div>

                </div>

                {/* RIGHT IMAGE */}
                <div className="relative">

                    <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-[24px] bg-[#182A42] p-5 sm:min-h-[450px] md:p-8 lg:min-h-[550px]">

                        {/* Decorative Background */}
                        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#F58220]/[0.06] blur-[90px]" />

                        {/* Product Image */}
                        <div className="relative z-10 h-[320px] w-full sm:h-[400px] lg:h-[470px]">
                            <Image
                                src="/categories/11.webp"
                                alt="Blue double-sided grocery rack displaying packaged food, grains, spices and household products"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-contain transition-transform duration-700 hover:scale-105"
                            />
                        </div>

                    </div>

                    {/* Image Caption */}
                    <p className="mt-4 text-center text-xs font-medium text-[#AAB9CC] sm:text-sm">
                        Customizable bin racks for organized grocery storage
                    </p>

                </div>

            </div>

        </section>
    );
}
