import { connectDB } from "@/libs/db";
import Blog from "@/models/Blog";
import ArticlePageClient from "./ArticlePageClient";

export async function generateMetadata({ params }) {
    const { slug } = await params;

    try {
        await connectDB();

        const blog = await Blog.findOne({
            slug,
            publishDate: { $lte: new Date() },
        })
            .select("title metaTitle metaDescription")
            .lean();

        if (!blog) {
            return {
                title: "Article Not Found | Arya Insulation",
            };
        }

        return {
            title: blog.metaTitle || blog.title,
            description: blog.metaDescription || "",
            openGraph: {
                title: blog.metaTitle || blog.title,
                description: blog.metaDescription || "",
                type: "article",
            },
        };
    } catch (error) {
        console.error("Article metadata error:", error);

        return {
            title: "Articles | Arya Insulation",
        };
    }
}

export default function Page() {
    return <ArticlePageClient />;
}