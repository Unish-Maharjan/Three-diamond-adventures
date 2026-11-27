import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { BLOG_ARTICLES, type BlogArticle } from "./blogData";
import Button from "../ui/Button";

export default function SingleBlogContent({
  article,
}: {
  article: BlogArticle;
}) {
  const related = BLOG_ARTICLES.filter((item) => item.slug !== article.slug);

  return (
    <article className="w-full bg-white pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-32">
      {/* Header & Hero Image */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-primary transition-colors hover:text-[#C6A76B]"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Back to Blogs</span>
        </Link>

        <h1 className="mt-3 font-oswald text-3xl font-bold uppercase leading-[1.1] tracking-tight text-primary sm:text-5xl lg:text-6xl">
          {article.title}
        </h1>

        <p className="mt-5 max-w-3xl font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
          {article.lead}
        </p>

        {/* Full-Width Cover Photo */}
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 95vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Editorial Body */}
      <div className="mx-auto mt-14 max-w-5xl space-y-14 px-4 sm:px-6 lg:px-8">
        {/* Section 1: Text Left, Image Right */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
              {article.sectionOneTitle}
            </h2>
            <p className="mt-3 font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
              {article.sectionOneIntro}
            </p>
            <ul className="mt-5 space-y-3">
              {article.sectionOneBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-slate-700"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A76B]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
              <Image
                src={article.sideImageOne}
                alt={article.sectionOneTitle}
                fill
                sizes="(min-width: 768px) 38vw, 92vw"
                className="object-cover"
              />
            </div>
         
          </div>
        </div>

        {/* Section 2: Image Left, Text Right */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="order-2 md:order-1 md:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
              <Image
                src={article.sideImageTwo}
                alt={article.sectionTwoTitle}
                fill
                sizes="(min-width: 768px) 38vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="order-1 md:order-2 md:col-span-7">
            <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
              {article.sectionTwoTitle}
            </h2>
            <p className="mt-3 font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
              {article.sectionTwoIntro}
            </p>
            <ul className="mt-5 space-y-3">
              {article.sectionTwoBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-slate-700"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A76B]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pull Quote */}
        <blockquote className="border-l-4 border-[#C6A76B] bg-slate-50/70 px-6 py-6 sm:px-8">
          <p className="font-serif text-xl italic leading-relaxed text-primary sm:text-2xl">
            &ldquo;{article.quote}&rdquo;
          </p>
        </blockquote>

        {/* Author Box */}
        <div className="flex flex-wrap items-center gap-4 border-y border-slate-200 py-6">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-slate-100">
            <Image
              src={article.authorImage}
              alt={article.authorName}
              fill
              sizes="56px"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="font-oswald text-lg font-bold uppercase tracking-tight text-primary">
              {article.authorName}
            </p>
            <p className="font-sans text-xs text-slate-500">
              {article.authorRole}
            </p>
          </div>
        </div>

        {/* Related Articles */}
        <section aria-label="Related Articles" className="pt-4">
          <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight text-primary sm:text-3xl">
            Related Articles
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="flex flex-col border border-slate-200 bg-white"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(min-width: 768px) 45vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mt-2 font-oswald text-xl font-bold uppercase tracking-tight text-primary">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-slate-600">
                    {post.lead}
                  </p>
                  <Button
                    variant="primary"
                    className="pointer-events-none mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider"
                  >
                    Read Article
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
