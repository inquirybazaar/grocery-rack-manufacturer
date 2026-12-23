import content from "./noidaContent";
import { body, wrap } from "./ui";

export default function StoreIntro() {
    const [lead, range, experience, project] = content.intro;
    const card = `rounded-3xl p-6 sm:p-8 ${body}`;

    return (
        <section className="bg-white py-12 sm:py-16">
            {/* Mosaic: every row fills the full width, cells stretch to equal height */}
            <div className={`grid gap-4 lg:grid-cols-12 ${wrap}`}>
                <div className="flex items-center rounded-3xl bg-[#102A43] p-7 sm:p-10 lg:col-span-7">
                    <p className="text-lg font-semibold leading-8 text-white sm:text-xl sm:leading-9">{lead}</p>
                </div>

                <div className="relative min-h-[260px] overflow-hidden rounded-3xl lg:col-span-5">
                    <img src="/why2.webp" alt="Grocery racks stocked inside a retail store" loading="lazy" className="absolute inset-0 h-full! w-full object-cover" />
                </div>

                <p className={`bg-[#F1F3F6] text-[#475569] lg:col-span-4 ${card}`}>{range}</p>

                <div className="relative min-h-[260px] overflow-hidden rounded-3xl lg:col-span-4">
                    <img src="/hero-1.webp" alt="Supermarket aisles with stocked grocery racks" loading="lazy" className="absolute inset-0 h-full! w-full object-cover" />
                </div>

                <p className={`bg-[#F58220] font-medium text-[#102A43] lg:col-span-4 ${card}`}>{experience}</p>

                <p className={`border-2 border-[#102A43] text-[#102A43] lg:col-span-12 lg:text-center ${card}`}>{project}</p>
            </div>
        </section>
    );
}