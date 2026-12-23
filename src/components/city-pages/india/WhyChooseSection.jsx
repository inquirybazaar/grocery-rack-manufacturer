import Link from "next/link";
import { ArrowUpRight, Award, Boxes, Factory, FolderKanban, Layers3, PackageCheck, Settings2 } from "lucide-react";

const reasons = [
    {
        icon: Award,
        title: "15+ Years of Experience",
        text: "Our website highlights more than 15 years of experience in retail display and shelving solutions, reflecting our continued involvement in the industry.",
    },
    {
        icon: FolderKanban,
        title: "5,000+ Completed Projects",
        text: "Arya Insulation's website highlights over 5,000 completed projects, representing its experience across retail display applications.",
    },
    {
        icon: Layers3,
        title: "Wide Product Range",
        text: "From grocery wall racks and double-sided gondola racks to kirana shop shelving, fruit and vegetable displays, counters and heavy-duty configurations, we offer multiple product categories.",
    },
    {
        icon: Settings2,
        title: "Custom Rack Solutions",
        text: "We understand that not every store has the same layout. Our team can discuss rack configurations according to the available dimensions, product categories and display requirements.",
    },
    {
        icon: Factory,
        title: "Retail-Focused Manufacturing",
        text: "Our process focuses on practical construction, suitable materials, precise fabrication and quality finishing.",
    },
    {
        icon: PackageCheck,
        title: "Bulk Order Enquiries",
        text: "We accept enquiries for larger retail requirements, including supermarket shelving and commercial display projects.",
    },
    {
        icon: Boxes,
        title: "Project Experience",
        text: "Our project portfolio showcases different retail shelving projects, including work listed in Noida, Gurugram, Ghaziabad, Greater Noida and New Delhi.",
    },
];

export default function WhyChooseSection() {
    return (
        <section id="why-choose-us" className="w-full bg-[#F3F5F7] py-10 sm:py-14">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="mb-10 max-w-[900px]">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-4xl lg:text-[46px]">
                        Why Choose Arya Insulation as Your{" "}
                        <span className="text-[#F58220]">Grocery Rack Manufacturer?</span>
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px] w-full">
                        Choosing a grocery rack manufacturer is an important decision because
                        the shelving system becomes a functional part of your retail business.
                    </p>
                    {/* <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">
                        Arya Insulation Pvt. Ltd. focuses on providing grocery and supermarket
                        shelving solutions for different retail formats.
                    </p> */}
                    <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-base lg:text-[17px]">
                        Here are some reasons retailers can consider our company for their
                        shelving requirements.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {reasons.map((reason) => {
                        const Icon = reason.icon;
                        return (
                            <div
                                key={reason.title}
                                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220] hover:shadow-xl"
                            >
                                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#102A43] text-[#F58220]">
                                    <Icon size={24} />
                                </span>
                                <h3 className="text-lg font-extrabold text-[#102A43]">
                                    {reason.title}:
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-[#475569]">{reason.text}</p>
                            </div>
                        );
                    })}
                </div>

                <p className="mt-8 text-sm font-medium text-[#102A43] sm:text-base">
                    You can learn more about our company, experience and approach on the{" "}
                    <Link
                        href="/about-us"
                        className="inline-flex items-center gap-1 font-bold text-[#F58220] underline underline-offset-4 hover:text-[#B54720]"
                    >
                        Arya Insulation About Us page
                        <ArrowUpRight size={16} />
                    </Link>
                    .
                </p>
            </div>
        </section>
    );
}
