import { MapPin } from "lucide-react";

const cities = [
    {
        title: "Grocery Racks in Delhi",
        paragraphs: [
            "Retailers looking for grocery racks in Delhi may require wall-mounted shelving, double-sided racks, departmental store displays or complete grocery store shelving arrangements.",
            "The suitable configuration depends on the shop dimensions, available floor area and merchandise categories.",
            "Our project portfolio includes a Commercial Retail Rack Installation in Dwarka, New Delhi. This provides a relevant example of our retail display project experience in the capital.",
        ],
    },
    {
        title: "Grocery Racks in Noida",
        paragraphs: [
            "Noida has retail businesses ranging from neighbourhood grocery stores to larger departmental outlets and supermarkets.",
            "For businesses looking for grocery racks in Noida, shelving arrangements can be discussed according to the store size, product categories and intended display layout.",
            "Our portfolio features a Modern Grocery Store Display project in Noida, Uttar Pradesh.",
        ],
    },
    {
        title: "Grocery Racks in Gurgaon (Gurugram)",
        paragraphs: [
            "Businesses searching for supermarket racks in Gurgaon need shelving solutions that match their store layout and merchandise requirements.",
            "Wall racks, centre gondola displays, specialised product shelving and additional storage units can be considered when planning a new retail outlet or upgrading an existing store.",
            "Our project portfolio showcases a Premium Racks Installation in Gurugram, Haryana.",
        ],
    },
    {
        title: "Grocery Racks in Ghaziabad",
        paragraphs: [
            "Grocery shops, kirana retailers and departmental stores in Ghaziabad need practical display arrangements that support everyday retail operations.",
            "Depending on the available space, retailers can consider wall-side shelving, central display units, corner racks and other specialised grocery fixtures.",
            "Our portfolio also features a Retail Display and Shelving Solutions project in Ghaziabad, Uttar Pradesh.",
        ],
    },
];

export default function ServiceAreas() {
    return (
        <section id="service-areas" className="w-full bg-[#102A43] py-10 text-white sm:py-14">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

                <div className="mb-10 max-w-[900px]">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
                        Grocery Rack Manufacturer Serving{" "}
                        <span className="text-[#F58220]">Delhi, Noida, Gurgaon and Ghaziabad</span>
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base lg:text-[17px]">
                        Arya Insulation&apos;s project portfolio includes retail display and
                        shelving work across several locations in the Delhi-NCR region.
                        Businesses planning new grocery stores, supermarkets and retail outlets
                        in these cities can contact our team to discuss their requirements.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {cities.map((city) => (
                        <div
                            key={city.title}
                            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#F58220]/70 sm:p-8"
                        >
                            <div className="mb-4 flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F58220] text-[#102A43]">
                                    <MapPin size={20} />
                                </span>
                                <h3 className="text-xl font-extrabold sm:text-2xl">{city.title}</h3>
                            </div>
                            <div className="space-y-3 text-sm leading-7 text-slate-300">
                                {city.paragraphs.map((p) => (
                                    <p key={p}>{p}</p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <p className="mt-8 text-sm font-semibold text-white sm:text-base">
                    For all four locations, contact our team with your shop dimensions,
                    preferred rack categories and quantity requirements to discuss a
                    suitable quotation.
                </p>
            </div>
        </section>
    );
}
