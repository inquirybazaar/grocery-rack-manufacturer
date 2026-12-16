import Link from "next/link";
import content from "./noidaContent";
import { h2, body, wrap } from "./ui";

const { title, text, link } = content.project;
const LINK_LABEL = "Grocery Rack Projects and Installations";
const [before, after] = link.split(LINK_LABEL);

const photos = [
    { src: "/projects/1.jpeg", name: "Modern Grocery Store Display", place: "Noida, Uttar Pradesh", pos: "w-[80%]", caption: "top-0" },
    { src: "/projects/5.jpeg", name: "Organized Kirana Store Racking", place: "Greater Noida, Uttar Pradesh", pos: "-mt-16 ml-auto w-[68%] border-8 border-white", caption: "bottom-0" },
];

export default function ProjectShowcase() {
    return (
        <section id="noida-project" className="bg-white py-12 sm:py-16">
            <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${wrap}`}>
                <div>
                    {photos.map((photo) => (
                        <figure key={photo.src} className={`relative overflow-hidden rounded-2xl shadow-2xl ${photo.pos}`}>
                            <img src={photo.src} alt={`${photo.name}, ${photo.place}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                            <figcaption className={`absolute inset-x-0 ${photo.caption} bg-[#102A43]/85 px-4 py-2 text-xs font-semibold text-white sm:text-sm`}>
                                {photo.name} · {photo.place}
                            </figcaption>
                        </figure>
                    ))}
                </div>

                <div>
                    <h2 className={`text-[#102A43] ${h2}`}>{title}</h2>
                    <div className={`mt-5 space-y-3 text-[#475569] ${body}`}>
                        {text.map((p) => <p key={p}>{p}</p>)}
                    </div>
                    <p className="mt-6 rounded-full bg-[#F1F3F6] px-6 py-4 text-sm font-semibold text-[#102A43] sm:text-base">
                        {before}<Link href="/our-projects" className="text-[#B54720]! underline underline-offset-4">{LINK_LABEL}</Link>{after}
                    </p>
                </div>
            </div>
        </section>
    );
}
