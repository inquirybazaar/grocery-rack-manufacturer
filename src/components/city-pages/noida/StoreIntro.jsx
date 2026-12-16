import content from "./noidaContent";
import { body, wrap } from "./ui";

const windows = [
    { src: "/categories/13.webp", alt: "Grocery wall rack", offset: "mt-10" },
    { src: "/categories/11.webp", alt: "Double-sided grocery rack", offset: "" },
    { src: "/categories/21.webp", alt: "Kirana shop grocery racks", offset: "mt-10" },
];

export default function StoreIntro() {
    const [lead, ...rest] = content.intro;

    return (
        <section className="bg-white py-12 sm:py-16">
            <div className={wrap}>
                <p className="mx-auto max-w-[980px] text-center text-lg font-semibold leading-8 text-[#102A43] sm:text-xl sm:leading-9">{lead}</p>

                <div className="mx-auto mt-10 grid max-w-[900px] grid-cols-3 items-start gap-3 sm:gap-8">
                    {windows.map((w) => (
                        <img key={w.src} src={w.src} alt={w.alt} loading="lazy" className={`aspect-[3/4] w-full rounded-t-full border-2 border-b-8 border-[#CBD5E1] border-b-[#F58220] object-contain px-2 pb-2 pt-6 sm:px-4 sm:pt-12 ${w.offset}`} />
                    ))}
                </div>

                <div className={`mt-10 grid gap-6 text-[#475569] md:grid-cols-3 ${body}`}>
                    {rest.map((p) => <p key={p} className="border-t-2 border-dashed border-[#CBD5E1] pt-5">{p}</p>)}
                </div>
            </div>
        </section>
    );
}
