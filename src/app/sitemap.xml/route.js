import { connectDB } from "@/libs/db";
import Blog from "@/models/Blog";
import { getAllSlugs } from "@/utils/products";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const siteUrl = "https://groceryracks.in";

const staticPaths = [
    "/",
    "/about-us",
    "/our-products",
    "/our-projects",
    "/our-articles",
    "/contact-us",
    "/sitemap",
    "/grocery-racks-in-delhi",
    "/grocery-racks-in-gurgaon",
    "/grocery-racks-in-noida",
    "/grocery-racks-in-ghaziabad",
    "/grocery-racks-manufacturer-india",
];

function escapeXml(value) {
    return value.replace(/[<>&"']/g, (character) => {
        const entities = {
            "<": "&lt;",
            ">": "&gt;",
            "&": "&amp;",
            '"': "&quot;",
            "'": "&apos;",
        };

        return entities[character];
    });
}

export async function GET() {
    await connectDB();

    const blogs = await Blog.find({
        publishDate: { $lte: new Date() },
    })
        .select("slug")
        .lean();

    const paths = [
        ...staticPaths,
        ...getAllSlugs().map((slug) => `/${encodeURIComponent(slug)}`),
        ...blogs.map((blog) => `/our-articles/${encodeURIComponent(blog.slug)}`),
    ];

    const urls = [...new Set(paths)].map(
        (path) => `  <url><loc>${escapeXml(`${siteUrl}${path}`)}</loc></url>`
    );

    const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls,
        "</urlset>",
    ].join("\n");

    return new Response(xml, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "no-store",
        },
    });
}