
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
    {
        category: "Provision Store",
        name: "Premium Racks Installation, Gurugram",
        description:
            "Heavy-duty racks for atta and oil · fitted in 2 days",
        image: "/projects/2.jpeg",
        imageAlt: "Retail shelving installation project showcase image 2",
    },
    {
        category: "Loose Staples Shop",
        name: "Modern Departmental Store Setup, Gurugram",
        description:
            "Designed and installed in 2 days",
        image: "/projects/4.jpeg",
        imageAlt: "Retail shelving installation project showcase image 4",
    },
    {
        category: "Wholesale Godown",
        name: "Complete Grocery Display Setup, Gurugram",
        description:
            "Grocery racks for wholesale · fitted in 1 days",
        image: "/projects/7.jpeg",
        imageAlt: "Retail shelving installation project showcase image 7",
    },
];

export default function ProjectsSection() {
    return (
        <section className="w-full bg-[#F1F3F6] py-8 md:py-10">
            <div className="mx-auto max-w-[1600px] px-5 md:px-10">

                {/* Section Heading */}
                <div className="sm:mb-8 mb-5">

                    <p className="text-xs font-extrabold uppercase tracking-[3px] text-[#B54720]">
                        Gurugram Projects
                    </p>

                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px] text-[#101D30]">
                        Grocery Rack Projects in Gurugram
                    </h2>

                </div>

                {/* Project Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group overflow-hidden rounded-[20px] border border-[#DCE2EA] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220] hover:shadow-xl"
                        >

                            {/* Project Image */}
                            <div className="relative h-[230px] overflow-hidden bg-[#E2E7ED] sm:h-[260px] lg:h-[300px]">

                                <Image
                                    src={project.image}
                                    alt={project.imageAlt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Image Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                {/* Project Number */}
                                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-sm font-extrabold text-[#102A43] shadow-sm">
                                    0{index + 1}
                                </span>

                            </div>

                            {/* Project Details */}
                            <div className="px-3 py-4">

                                {/* Category */}
                                <p className="text-xs font-extrabold uppercase tracking-wide text-[#B54720]">
                                    {project.category}
                                </p>

                                {/* Project Name */}
                                <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#102A43] transition-colors duration-300 group-hover:text-[#F58220] sm:text-xl">
                                    {project.name}
                                </h3>

                                {/* Description */}
                                <p className="mt-2 text-sm leading-7 sm:text-base lg:text-[17px] line-clamp-1 text-[#64748B]">
                                    {project.description}
                                </p>

                                {/* Bottom Accent */}
                                {/* <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-2">
                                    <span className="text-xs font-semibold text-[#102A43]">
                                        Arya Insulation
                                    </span>

                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF1E5] text-[#F58220] transition-all duration-300 group-hover:bg-[#F58220] group-hover:text-white">
                                        <ArrowUpRight size={18} />
                                    </span>
                                </div> */}
                            </div>
                        </div>
                    ))}

                </div>

                {/* Bottom CTA */}
                <div className="mt-5 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#102A43] p-6 sm:flex-row sm:px-9 sm:py-7">

                    <div>
                        <h3 className="text-xl font-extrabold text-white md:text-2xl">
                            Planning a Grocery Store in Gurugram?
                        </h3>

                        <p className="mt-2 text-sm text-white/65">
                            Let us design the right shelving solution for your space.
                        </p>
                    </div>

                    <Link
                        href="/contact-us"
                        className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#F58220] px-6 py-4 text-sm font-bold text-[#102A43] transition-all duration-300 hover:bg-white"
                    >
                        Discuss Your Project
                        <ArrowUpRight size={18} />
                    </Link>

                </div>

            </div>
        </section>
    );
}
