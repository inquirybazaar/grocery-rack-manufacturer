import Link from "next/link";

export const wrap = "mx-auto max-w-[1440px] px-5 md:px-10";
export const h2 = "text-3xl font-semibold leading-tight tracking-tight md:text-5xl";

const Text = ({ parts }) => parts.map((part, i) => typeof part === "string" ? part : (
    <Link key={i} href={part[1]} className="font-semibold text-[#F58220] underline underline-offset-4">{part[0]}</Link>
));

export default function Blocks({ blocks, className = "text-[#475569]" }) {
    return (
        <div className={`space-y-3 text-sm leading-7 md:text-base ${className}`}>
            {blocks.map((block, i) => {
                if (block.p) return <p key={i}><Text parts={block.p} /></p>;
                const List = block.ol ? "ol" : "ul";
                return (
                    <List key={i} className={`space-y-1 pl-5 marker:text-[#F58220] ${block.ol ? "list-decimal" : "list-disc"}`}>
                        {(block.ol || block.ul).map((item, j) => <li key={j}><Text parts={item} /></li>)}
                    </List>
                );
            })}
        </div>
    );
}
