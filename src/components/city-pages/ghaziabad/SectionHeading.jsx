import Blocks from "./Blocks";

export default function SectionHeading({ section, dark }) {
    return (
    <div className="mb-7">
        <h2 className={`text-2xl font-semibold leading-tight tracking-tight md:text-4xl ${dark ? "text-white" : "text-[#102A43]"}`}>{section.title}</h2>
        <Blocks blocks={section.blocks} className={`mt-3 md:columns-2 md:gap-10 ${dark ? "text-white/80" : "text-[#475569]"}`} />
    </div>
    );
}
