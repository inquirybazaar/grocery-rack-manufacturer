import { Store, Ruler, Truck } from "lucide-react";
import content from "./noidaContent";
import { h2, body, wrap } from "./ui";

const { title, text } = content.supplier;
const icons = [Store, Ruler, Truck];

export default function DeliveryRoute() {
    return (
        <section id="across-noida" className="bg-white py-12 sm:py-16">
            <div className={wrap}>
                <h2 className={`mx-auto max-w-[900px] text-center text-[#102A43] ${h2}`}>{title}</h2>

                <div className="relative mt-12 grid gap-10 md:grid-cols-3">
                    <span className="absolute left-[16%] right-[16%] top-10 hidden border-t-4 border-dotted border-[#F58220] md:block" />
                    {text.map((p, i) => {
                        const Icon = icons[i];
                        return (
                            <div key={p} className="relative text-center">
                                <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#F58220] bg-white text-[#102A43]">
                                    <Icon size={30} />
                                </span>
                                <p className={`mt-6 text-[#475569] ${body}`}>{p}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
