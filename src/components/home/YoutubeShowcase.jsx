
"use client";

import { useState } from "react";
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
    const [activeIndex, setActiveIndex] = useState(0);
    const [swiperInstance, setSwiperInstance] = useState(null);

    return (
        <section className="py-15 bg-[#F5F7FA] overflow-hidden">

            <div className="max-w-7xl mx-auto px-5">

                {/* Heading */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">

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
                        className="inline-flex items-center gap-2 bg-[#102A43] hover:bg-[#F58220] text-white! px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 w-fit"
                    >
                        <FaYoutube size={19} />
                        Visit YouTube
                    </a>

                </div>

                {/* Video Slider */}
                <div className="youtube-showcase relative">

                    <Swiper
                        modules={[Navigation]}
                        onSwiper={setSwiperInstance}
                        onSlideChange={(swiper) => { setActiveIndex(swiper.realIndex); }}
                        slidesPerView="auto"
                        centeredSlides={true}
                        centeredSlidesBounds={false}
                        loop={true}
                        loopAdditionalSlides={videos.length}
                        initialSlide={0}
                        spaceBetween={20}
                        speed={800}
                        grabCursor={true}
                        watchSlidesProgress={true}
                        className="overflow-visible!"
                        breakpoints={{
                            0: { spaceBetween: 12, },
                            768: { spaceBetween: 10, },
                        }}
                    >

                        {videos.map((video, index) => {
                            const isActive = activeIndex === index;

                            return (
                                <SwiperSlide
                                    key={video.id}
                                    className="!w-[250px] sm:!w-[270px] md:!w-[300px] !h-auto"
                                >

                                    <div onClick={() => swiperInstance?.slideToLoop(index)}
                                        className={`
                                            relative w-full aspect-[9/16]
                                            rounded-2xl overflow-hidden
                                            bg-black
                                            transition-all duration-700 ease-out
                                            ${isActive
                                                ? "scale-100 opacity-100 shadow-2xl shadow-[#102A43]/20"
                                                : "scale-[0.82] opacity-70"
                                            }
                                        `}
                                    >

                                        {/* Actual YouTube Reel */}
                                        <iframe
                                            key={`${video.id}-${isActive}`}
                                            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&controls=1&loop=1&playlist=${video.id}`}
                                            title={video.title}
                                            className="absolute inset-0 w-full h-full border-0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowFullScreen
                                        />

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
                                className="h-full bg-[#F58220] rounded-full transition-all duration-500"
                                style={{
                                    width: `${((activeIndex + 1) / videos.length) * 100}%`,
                                }}
                            />
                        </div>

                        {/* Arrows */}
                        <div className="flex items-center gap-3">

                            <button
                                onClick={() => swiperInstance?.slidePrev()}
                                className="w-12 h-12 rounded-full bg-[#102A43] text-white flex items-center justify-center hover:bg-[#F58220] hover:scale-110 transition-all duration-300"
                                aria-label="Previous video"
                            >
                                <ArrowLeft size={20} />
                            </button>

                            <button
                                onClick={() => swiperInstance?.slideNext()}
                                className="w-12 h-12 rounded-full bg-[#F58220] text-white flex items-center justify-center hover:bg-[#102A43] hover:scale-110 transition-all duration-300"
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
