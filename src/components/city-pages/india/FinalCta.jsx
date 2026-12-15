import { Mail, Phone, Globe } from "lucide-react";

export default function FinalCta() {
    return (
        <section className="relative w-full overflow-hidden bg-[#102A43] py-10 text-white sm:py-14">
            <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-[#F58220]/10 blur-[100px]" />

            <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-12">
                <div>
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                        Get the Right Grocery Racks for{" "}
                        <span className="text-[#F58220]">Your Retail Business</span>
                    </h2>
                    <div className="mt-5 space-y-4 text-sm leading-7 text-slate-300 sm:text-base lg:text-[17px]">
                        <p>
                            Planning to open a grocery shop, upgrade your supermarket or organise
                            an existing departmental store? Arya Insulation Pvt. Ltd. offers a
                            wide range of grocery display racks and retail shelving solutions to
                            help businesses create organised, functional shopping spaces.
                        </p>
                        <p>
                            From kirana shop shelving and grocery wall racks to double-sided
                            supermarket displays and customised retail fixtures, our team can
                            discuss configurations according to your store&apos;s requirements.
                        </p>
                        <p>Contact us today to discuss your project and request a quotation.</p>
                    </div>
                </div>

                <div className="self-start rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
                    <p className="text-xl font-extrabold">Arya Insulation Pvt. Ltd.</p>

                    <ul className="mt-5 space-y-4 text-sm sm:text-base">
                        <li className="flex items-start gap-3">
                            <Phone size={20} className="mt-1 shrink-0 text-[#F58220]" />
                            <span>
                                <strong>Phone:</strong>{" "}
                                <a href="tel:+918587901795" className="text-white! hover:text-[#F58220]!">
                                    +91 85879 01795
                                </a>
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <Mail size={20} className="mt-1 shrink-0 text-[#F58220]" />
                            <span className="break-all">
                                <strong>Email:</strong>{" "}
                                <a href="mailto:aryaindustry36@gmail.com" className="text-white! hover:text-[#F58220]!">
                                    aryaindustry36@gmail.com
                                </a>
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <Globe size={20} className="mt-1 shrink-0 text-[#F58220]" />
                            <span>
                                <strong>Website:</strong>{" "}
                                <a href="https://groceryracks.in/" className="text-white! hover:text-[#F58220]!">
                                    https://groceryracks.in/
                                </a>
                            </span>
                        </li>
                    </ul>

                    <p className="mt-6 border-t border-white/15 pt-5 text-sm leading-7 text-slate-300">
                        Share your store dimensions, location and shelving requirements to get
                        started with your grocery rack enquiry.
                    </p>
                </div>
            </div>
        </section>
    );
}
