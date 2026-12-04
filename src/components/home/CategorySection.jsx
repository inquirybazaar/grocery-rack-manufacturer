
import Link from "next/link";
import Image from "next/image";
import { products } from "@/utils/data";

export default function CategorySection() {
    return (
        <section className="md:py-16 py-10 bg-[#F5F7FA]">
            <div className="max-w-[1500px] mx-auto px-3">

                {/* Heading */}
                <div className="text-center mb-5 md:mb-10">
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
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-5">

                    {products.map((category) => (
                        <Link
                            href={category.slug}
                            key={category.slug}
                            aria-label={`Explore ${category.name}`}
                            className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#F58220] hover:shadow-xl transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220]"
                        >

                            {/* Image */}
                            <div className="relative aspect-square overflow-hidden bg-white p-4">

                                <Image
                                    src={category.image}
                                    alt={category.name}
                                    fill
                                    sizes="(max-width: 639px) 50vw, (max-width: 767px) 33vw, (max-width: 1500px) 20vw, 300px"
                                    loading="lazy"
                                    quality={75}
                                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                                />

                                {/* Arrow */}
                                <span className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full text-[#F58220] opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="w-6 h-6 -rotate-45"
                                        aria-hidden="true"
                                    >
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M8 12h8M12 8l4 4-4 4" />
                                    </svg>
                                </span>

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
