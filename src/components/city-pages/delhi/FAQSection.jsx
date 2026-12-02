
"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight, MessageCircle, Headset } from "lucide-react";
import Popup from "../../layouts/Popup";

const faqs = [
    {
        question: "What is the price of a grocery rack in Delhi?",
        answer:
            "A standard 6 ft × 3 ft grocery rack starts at ₹[X], and a heavy-duty one at ₹[X]. See the price list above, or send us your shop size for an exact quote.",
    },
    {
        question: "How much weight can a grocery rack shelf hold?",
        answer:
            "Our standard shelf is rated up to [X kg] and our heavy-duty shelf up to [X kg], spread evenly. The rating for each shelf is written on your quote. Use the load checker above to see what your stock needs.",
    },
    {
        question: "Why do grocery rack shelves bend?",
        answer:
            "Usually because the shelf is too thin for the load, or heavy packs are bunched in the middle. A reinforced shelf with the load spread along its length stays straight.",
    },
    {
        question: "Where should heavy items go on a grocery rack?",
        answer:
            "On the bottom two shelves. Heavy packs are safer to lift from there, and a rack with its weight low stays steady.",
    },
    {
        question: "Do you make racks for loose dal and spices?",
        answer:
            "Yes. Our bin racks hold [12–24] lidded bins with front scoop openings and price labels, sized for the varieties you sell.",
    },
    {
        question: "Do you make godown racks for wholesalers?",
        answer:
            "Yes. We supply slotted angle godown racks and bulk-bag platforms for back stores and wholesale godowns across Delhi.",
    },
    {
        question: "What is your contact number in Delhi?",
        answer:
            "Call or WhatsApp +91 [number], [Mon–Sat, 9:30 am – 7 pm].",
    },
];

export default function FAQSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    return (
        <section className="bg-[#F8FAFC] px-5 py-10 md:px-10 md:py-16">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-10 lg:gap-14">

                {/* LEFT - FAQ 70% */}
                <div className="lg:col-span-7">

                    <span className="mb- block text-xs font-bold uppercase tracking-[0.22em] text-[#F58220]">
                        Got Questions? We Have Answers
                    </span>

                    <h2 className="text-3xl mb-10 font-semibold leading-tight tracking-tight text-[#102A43] md:text-5xl">
                        Frequently Asked
                        <span className="text-[#F58220]"> Questions.</span>
                    </h2>

                    {/* Accordion */}
                    <div className="border-t border-[#E2E8F0]">
                        {faqs.map((faq, index) => {
                            const isOpen = activeIndex === index;

                            return (
                                <div
                                    key={index}
                                    className="border-b border-[#E2E8F0]"
                                >
                                    <button
                                        onClick={() =>
                                            setActiveIndex(isOpen ? -1 : index)
                                        }
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-5 py-6 text-left"
                                    >
                                        <div className="flex items-start gap-4">
                                            <span className="mt-0.5 text-xs font-semibold text-[#F58220]">
                                                0{index + 1}
                                            </span>

                                            <h3 className={`text-base font-semibold transition-colors md:text-lg ${isOpen
                                                ? "text-[#F58220]"
                                                : "text-[#102A43]"
                                                }`}>
                                                {faq.question}
                                            </h3>
                                        </div>

                                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all ${isOpen
                                            ? "bg-[#F58220] text-white"
                                            : "bg-[#E2E8F0] text-[#102A43]"
                                            }`}>
                                            {isOpen ? (
                                                <Minus size={17} />
                                            ) : (
                                                <Plus size={17} />
                                            )}
                                        </span>
                                    </button>

                                    <div
                                        className={`grid transition-all duration-300 ease-in-out ${isOpen
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                            }`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="max-w-2xl pb-6 pl-9 text-sm leading-7 text-[#64748B]">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </div>

                {/* RIGHT - ENQUIRY CARD 30% */}
                <div className="lg:col-span-3">
                    <div className="sticky top-20 overflow-hidden rounded-[24px] bg-[#102A43] p-7 md:p-8">

                        {/* Decorative Background */}
                        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
                        <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#F58220]/10 blur-3xl" />

                        <div className="relative z-10">

                            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F58220] text-[#102A43]">
                                <Headset size={24} />
                            </div>

                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F58220]">
                                Need Assistance?
                            </span>

                            <h3 className="mt-4 text-3xl font-semibold leading-tight text-white">
                                Let's build your perfect store.
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-white/80">
                                Looking for quality grocery racks or customized
                                supermarket shelving? Our team is here to help.
                            </p>

                            <div className="my-7 h-px bg-white/15" />

                            <div className="space-y-4">
                                {[
                                    "Customized rack solutions",
                                    "Bulk order enquiries",
                                    "Expert product guidance",
                                ].map((item, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F58220]/20 text-[#F58220] text-xs">
                                            ✓
                                        </span>
                                        <span className="text-sm text-white/80">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => setIsPopupOpen(true)}
                                className="mt-9 flex w-full items-center justify-between rounded-xl bg-[#F58220] px-5 py-4 text-sm font-semibold text-[#102A43] transition-all duration-300 hover:bg-white"
                            >
                                Get a Free Quote
                                <ArrowUpRight size={19} />
                            </button>

                            <a
                                href="https://wa.me/918587901795"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl text-white! border border-white/20 px-5 py-4 text-sm font-medium text-white transition hover:bg-white/10"
                            >
                                <MessageCircle size={17} />
                                Chat on WhatsApp
                            </a>

                            <p className="mt-6 text-center text-xs text-white/80">
                                Let's discuss your shelving requirements.
                            </p>

                        </div>
                    </div>
                </div>

            </div>

            <Popup
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
            />
        </section>
    );
}
