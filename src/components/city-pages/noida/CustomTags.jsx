import content from "./noidaContent";
import { h2, body, wrap } from "./ui";

const { title, intro, items, closing } = content.custom;
const tilt = ["lg:-rotate-2", "lg:rotate-1", "lg:-rotate-1", "lg:rotate-2", "lg:-rotate-2", "lg:rotate-1"];

export default function CustomTags() {
    return (
        <section id="custom-racks" className="bg-white py-12 sm:py-16">
            <div className={wrap}>
                <h2 className={`mx-auto max-w-[900px] text-center text-[#102A43] ${h2}`}>{title}</h2>
                <div className={`mx-auto mt-5 max-w-[860px] space-y-3 text-center text-[#475569] ${body}`}>
                    {intro.map((p) => <p key={p}>{p}</p>)}
                </div>

                {/* Hang tags on a rail */}
                <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item, i) => (
                        <li key={item.label} className="relative border-t-4 border-[#102A43] pt-8">
                            <span className="absolute left-1/2 top-0 h-8 w-0.5 bg-[#94A3B8]" />
                            <div className={`h-full rounded-2xl bg-[#F1F3F6] px-6 pb-7 pt-5 text-center [clip-path:polygon(14%_0,86%_0,100%_42px,100%_100%,0_100%,0_42px)] ${tilt[i]}`}>
                                <span className="mx-auto block h-4 w-4 rounded-full border-4 border-[#F58220] bg-white" />
                                <h3 className="mt-4 text-lg font-extrabold text-[#102A43]">{item.label}</h3>
                                <p className="mt-2 text-sm leading-7 text-[#475569]">{item.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>

                <p className="mx-auto mt-10 max-w-[860px] text-center text-lg font-semibold leading-8 text-[#102A43]">{closing}</p>
            </div>
        </section>
    );
}
