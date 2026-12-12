"use client";

import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FaYoutube } from "react-icons/fa";

import "swiper/css";

const videos = [
    {
        id: "hQfd0uZE5AY",
        title: "Retail Display Rack Showcase",
    },
    {
        id: "nzrPR66USZ4",
        title: "Smart Supermarket Rack Solutions",
    },
    {
        id: "rwtP2lnHRVw",
        title: "Modern Retail Display Systems",
    },
    {
        id: "Thu8pAkt4gg",
        title: "Premium Display Rack Designs",
    },
    {
        id: "uLoB7KTVS3A",
        title: "Retail Store Rack Collection",
    },
    {
        id: "DTc5RKwwxOI",
        title: "Innovative Rack Solutions",
    },
    {
        id: "arBo9VtUVQg",
        title: "Arya Insulation Projects",
    },
];

export default function YoutubeShowcase() {
    const sectionRef = useRef(null);
    const swiperRef = useRef(null);

    const [activeIndex, setActiveIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    // Detect mobile screen
    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 767px)");

        const handleResize = () => {
            setIsMobile(mediaQuery.matches);
        };

        handleResize();

        mediaQuery.addEventListener("change", handleResize);

        return () => {
            mediaQuery.removeEventListener("change", handleResize);
        };
    }, []);

    // Load videos only when section enters viewport
    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold: 0.1,
                rootMargin: "0px",
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-10 md:py-15 bg-[#F5F7FA] overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-4 md:px-5">

                {/* Heading */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7 md:mb-10">

                    <div>
                        <div className="flex items-center gap-3 mb-2">

                            <span className="w-8 h-[2px] bg-[#F58220]" />

                            <span className="text-[#F58220] font-bold tracking-[3px] text-xs uppercase">
                                Our Work In Action
                            </span>

                            <span className="w-8 h-[2px] bg-[#F58220]" />

                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold text-[#102A43]">
                            See Our Racks
                            <br />
                            <span className="text-[#F58220]">
                                In Action.
                            </span>
                        </h2>
                    </div>

                    <a
                        href="https://www.youtube.com/@AryaInsulation"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#102A43] hover:bg-[#F58220] text-white! px-6 py-3 rounded-full font-semibold text-sm transition-colors duration-300 w-fit"
                    >
                        <FaYoutube size={19} />
                        Visit YouTube
                    </a>

                </div>

                {/* Video Slider */}
                <div className="youtube-showcase relative">

                    <Swiper
                        modules={[Navigation]}
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                        onSlideChange={(swiper) => {
                            setActiveIndex(swiper.realIndex);
                        }}
                        slidesPerView="auto"
                        centeredSlides={true}
                        centeredSlidesBounds={false}
                        loop={true}
                        initialSlide={0}
                        spaceBetween={12}
                        speed={800}
                        grabCursor={true}
                        watchSlidesProgress={true}
                        className="overflow-visible!"
                        breakpoints={{
                            0: {
                                spaceBetween: 12,
                            },
                            768: {
                                spaceBetween: 10,
                            },
                        }}
                    >

                        {videos.map((video, index) => {
                            const isActive = activeIndex === index;

                            // Mobile: only active video
                            // Desktop: all videos
                            const shouldLoadVideo =
                                isVisible &&
                                isMobile !== null &&
                                (!isMobile || isActive);

                            return (
                                <SwiperSlide
                                    key={video.id}
                                    className="!w-[min(72vw,250px)] sm:!w-[270px] md:!w-[300px] !h-auto"
                                >

                                    <div
                                        className={`
                                            relative w-full aspect-[9/16]
                                            rounded-2xl overflow-hidden
                                            bg-black
                                            transition-[transform,opacity]
                                            duration-700 ease-out
                                            ${
                                                isActive
                                                    ? "scale-100 opacity-100 shadow-2xl shadow-[#102A43]/20"
                                                    : "scale-[0.82] opacity-95"
                                            }
                                        `}
                                    >

                                        {shouldLoadVideo ? (

                                            /* Actual YouTube Player */
                                            <iframe
                                                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&mute=1&playsinline=1&rel=0&controls=1&loop=1&playlist=${video.id}`}
                                                title={video.title}
                                                className="absolute inset-0 w-full h-full border-0"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                allowFullScreen
                                            />

                                        ) : (

                                            /* Lightweight Thumbnail */
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    swiperRef.current?.slideToLoop(index);
                                                }}
                                                aria-label={`Play ${video.title}`}
                                                className="group absolute inset-0 w-full h-full cursor-pointer"
                                            >

                                                <img
                                                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                                                    alt={video.title}
                                                    width={480}
                                                    height={360}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="absolute inset-0 w-full h-full object-cover"
                                                />

                                                {/* Overlay */}
                                                <div className="absolute inset-0 bg-black/25" />

                                                {/* Play Button */}
                                                <div className="absolute inset-0 flex items-center justify-center">

                                                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">

                                                        <FaYoutube
                                                            size={30}
                                                            className="text-white"
                                                        />

                                                    </div>

                                                </div>

                                                {/* Video Title */}
                                                <div className="absolute bottom-0 left-0 right-0 p-4 pt-12 bg-gradient-to-t from-black/90 to-transparent">

                                                    <p className="text-white text-sm font-semibold text-left">
                                                        {video.title}
                                                    </p>

                                                </div>

                                            </button>

                                        )}

                                    </div>

                                </SwiperSlide>
                            );
                        })}

                    </Swiper>

                    {/* Bottom Navigation */}
                    <div className="flex items-center justify-between mt-5 gap-5">

                        {/* Progress */}
                        <div className="h-[3px] bg-gray-200 rounded-full flex-1 overflow-hidden">

                            <div
                                className="h-full bg-[#F58220] rounded-full transition-[width] duration-500"
                                style={{
                                    width: `${
                                        ((activeIndex + 1) / videos.length) * 100
                                    }%`,
                                }}
                            />

                        </div>

                        {/* Arrows */}
                        <div className="flex items-center gap-3">

                            <button
                                type="button"
                                onClick={() => swiperRef.current?.slidePrev()}
                                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#102A43] text-white flex items-center justify-center hover:bg-[#F58220] hover:scale-110 transition duration-300"
                                aria-label="Previous video"
                            >
                                <ArrowLeft size={20} />
                            </button>

                            <button
                                type="button"
                                onClick={() => swiperRef.current?.slideNext()}
                                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#F58220] text-white flex items-center justify-center hover:bg-[#102A43] hover:scale-110 transition duration-300"
                                aria-label="Next video"
                            >
                                <ArrowRight size={20} />
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}