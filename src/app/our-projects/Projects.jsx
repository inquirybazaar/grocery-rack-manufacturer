import React from "react";
import { MapPin, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
    {
        id: 1,
        name: "Modern Grocery Store Display",
        location: "Noida, Uttar Pradesh",
        image: "/projects/1.jpeg",
         imageAlt:"Retail shelving installation project showcase image 1",
    },
    {
        id: 2,
        name: "Premium Racks Installation",
        location: "Gurugram, Haryana",
        image: "/projects/2.jpeg",
         imageAlt:"Retail shelving installation project showcase image 2",
    },
    {
        id: 3,
        name: "Retail Display & Shelving Solutions",
        location: "Ghaziabad, Uttar Pradesh",
        image: "/projects/3.jpeg",
         imageAlt:"Retail shelving installation project showcase image 3",
    },
    {
        id: 4,
        name: "Modern Departmental Store Setup",
        location: "Faridabad, Haryana",
        image: "/projects/4.jpeg",
         imageAlt:"Retail shelving installation project showcase image 4",
    },
    {
        id: 5,
        name: "Organized Kirana Store Racking",
        location: "Greater Noida, Uttar Pradesh",
        image: "/projects/5.jpeg",
         imageAlt:"Retail shelving installation project showcase image 5",
    },
    {
        id: 6,
        name: "Commercial Retail Rack Installation",
        location: "Dwarka, New Delhi",
        image: "/projects/6.jpeg",
         imageAlt:"Retail shelving installation project showcase image 6",
    },
    {
        id: 7,
        name: "Complete Grocery Display Setup",
        location: "Bahadurgarh, Haryana",
        image: "/projects/7.jpeg",
        imageAlt:"Retail shelving installation project showcase image 7",
    },
];

export default function Projects() {
    return (
        <main>
            <section className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-[#102A43]">

                <div
                    className="absolute inset-0 bg-cover bg-center animate-hero-zoom-in-out"
                    style={{
                        backgroundImage: "url('/categories/5.webp')",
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
                            Our Projects
                        </span>
                    </nav>

                    <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl lg:text-7xl">
                        Our <span className="text-[#F58220]">Projects</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
                        Explore our completed retail display and shelving projects.
                        We create smart, functional and modern retail spaces.
                    </p>
                </div>
            </section>

            {/* Projects Section */}
            <section className="bg-[#F8FAFC] px-5 py-10 md:px-10 lg:px-16 lg:py-15">
                <div className="mx-auto max-w-7xl">
                    {/* Section Heading */}
                    <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <span className="text-sm font-bold uppercase tracking-[3px] text-[#F58220]">
                                Our Portfolio
                            </span>

                            <h2 className="mt-3 text-3xl font-bold text-[#102A43] md:text-5xl">
                                Work That Speaks <br className="hidden md:block" />
                                <span className="text-[#F58220]">For Itself.</span>
                            </h2>
                        </div>

                        <p className="max-w-md text-sm leading-7 text-gray-500 md:text-base">
                            From small retail outlets to large supermarkets,
                            discover how our display solutions transform
                            commercial spaces.
                        </p>
                    </div>

                    {/* Project Grid */}
                    <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project) => (
                            <div key={project.id}
                                className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                            >
                                {/* Project Image */}
                                <div className="relative aspect-square overflow-hidden bg-gray-200">

                                    <Image
                                        src={project.image}
                                        alt={project.imageAlt}
                                        fill
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                    />

                                    {/* Image Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/60 via-transparent to-transparent opacity-60 transition-all duration-500 group-hover:opacity-100" />

                                    {/* Number */}
                                    <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-[#102A43] shadow-lg">
                                        {String(project.id).padStart(2, "0")}
                                    </div>

                                    {/* Hover Icon */}
                                    <div className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-[#F58220] text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        <ArrowUpRight size={22} />
                                    </div>
                                </div>

                                {/* Project Details */}
                                <div className="py-2 px-4">

                                    <h3 className="text-lg font-bold text-[#102A43] transition-colors duration-300 group-hover:text-[#F58220] md:text-xl">
                                        {project.name}
                                    </h3>

                                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                                        <MapPin
                                            size={17}
                                            className="shrink-0 text-[#F58220]"
                                        />
                                        <span>{project.location}</span>
                                    </div>

                                    <div className="mt-2 h-[2px] w-10 bg-[#F58220] transition-all duration-500 group-hover:w-full" />

                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}