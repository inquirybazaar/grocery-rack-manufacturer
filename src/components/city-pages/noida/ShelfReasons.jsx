import content from "./noidaContent";
import { h2, body, wrap } from "./ui";

const { title, intro, items } = content.why;
const [years, projects, ...rest] = items;

export default function ShelfReasons() {
    return (
        <section id="why-arya" className="bg-[#F1F3F6] py-12 sm:py-16">
            <div className={wrap}>
                <h2 className={`max-w-[900px] text-[#102A43] ${h2}`}>{title}</h2>
                <div className={`mt-5 max-w-[900px] space-y-3 text-[#475569] ${body}`}>
                    {intro.map((p) => <p key={p}>{p}</p>)}
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    {[years, projects].map((item) => (
                        <div key={item.title} className="flex flex-col items-center gap-5 rounded-[40px] bg-white p-6 text-center sm:flex-row sm:rounded-full sm:pr-12 sm:text-left">
                            <span className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-[#102A43] text-3xl font-extrabold text-[#F58220]">
                                {item.title.split(" ")[0]}
                            </span>
                            <div>
                                <h3 className="text-xl font-extrabold text-[#102A43]">{item.title}</h3>
                                {item.text.map((p) => <p key={p} className="mt-2 text-sm leading-7 text-[#475569]">{p}</p>)}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Remaining reasons standing on shelves */}
                <div className="mt-8 flex flex-wrap justify-center">
                    {rest.map((item) => (
                        <div key={item.title} className="flex w-full flex-col justify-end border-b-[10px] border-[#102A43] px-3 pt-6 sm:w-1/2 lg:w-1/3">
                            <div className="h-full rounded-t-2xl border-t-4 border-[#F58220] bg-white p-6">
                                <h3 className="text-lg font-extrabold text-[#102A43]">{item.title}</h3>
                                {item.text.map((p) => <p key={p} className="mt-2 text-sm leading-7 text-[#475569]">{p}</p>)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
