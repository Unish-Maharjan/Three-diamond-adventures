import SingleBlogContent from "@/components/blogs/SingleBlogContent";
import { BLOG_ARTICLES, getBlogBySlug } from "@/components/blogs/blogData";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({ slug: post.slug }));
}

export default async function SingleBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);

  return (
    <main className="w-full min-h-screen bg-white">
      <SingleBlogContent article={article} />
    </main>
  );
}
