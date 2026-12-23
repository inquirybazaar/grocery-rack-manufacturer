import Link from "next/link";

export const wrap = "mx-auto max-w-[1440px] px-5 md:px-10";
export const h2 = "text-balance text-3xl font-semibold leading-tight tracking-tight md:text-5xl";

const Text = ({ parts }) =>
    parts.map((part, i) =>
        typeof part === "string" ? (
            part
        ) : (
            <Link
                key={i}
                href={part[1]}
                className="rounded-sm font-semibold underline decoration-[#F58220] decoration-2 underline-offset-4 transition-colors hover:bg-[#F58220]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220]"
            >
                {part[0]}
            </Link>
        )
    );

// Items share each row and stretch, so there are no empty cells
const List = ({ items, ordered }) => {
    const Tag = ordered ? "ol" : "ul";
    return (
        <Tag className="flex flex-wrap gap-2">
            {items.map((item, i) => (
                <li
                    key={i}
                    className="flex min-w-0 flex-[1_1_100%] items-start gap-3 rounded-lg border border-[#F58220]/25 bg-[#F58220]/5 px-3 py-2 md:flex-[1_1_calc(50%-0.5rem)]"
                >
                    {ordered ? (
                        <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F58220] text-xs font-semibold tabular-nums text-[#1F1200]">
                            {i + 1}
                        </span>
                    ) : (
                        <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-[#F58220]" />
                    )}
                    <span className="min-w-0">
                        <Text parts={item} />
                    </span>
                </li>
            ))}
        </Tag>
    );
};

export default function Blocks({ blocks, className = "text-[#475569]" }) {
    return (
        <div className={`space-y-3 text-sm leading-7 md:text-base ${className}`}>
            {blocks.map((block, i) =>
                block.p ? (
                    <p key={i} className="text-pretty">
                        <Text parts={block.p} />
                    </p>
                ) : (
                    <List key={i} items={block.ol || block.ul} ordered={Boolean(block.ol)} />
                )
            )}
        </div>
    );
}