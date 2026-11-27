import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

interface BlogPost {
  id: string;
  title: string;
  date: string; // e.g. "2024-09-12"
  excerpt: string;
  image: string; // path under public
  href: string;
}

const POSTS: BlogPost[] = [
  {
    id: "post-1",
    title: "Exploring the Annapurna Circuit",
    date: "2024-09-12",
    excerpt: "A step‑by‑step guide to trekking the Annapurna Circuit, covering logistics, gear, and breathtaking vistas.",
    image: "/about/about.jpg",
    href: "/blogs/exploring-annapurna",
  },
  {
    id: "post-2",
    title: "How to Prepare for High‑Altitude Treks",
    date: "2024-08-28",
    excerpt: "Tips on acclimatization, nutrition, and training to stay safe on the world’s highest peaks.",
    image: "/product/product-3.jpg",
    href: "/blogs/high-altitude-prep",
  },
  {
    id: "post-3",
    title: "Cultural Gems of the Himalayas",
    date: "2024-07-15",
    excerpt: "Discover the villages, festivals, and traditions that make a Himalayan trek unforgettable.",
    image: "/trekking/trekk.jpg",
    href: "/blogs/himalayan-culture",
  },
  {
    id: "post-1",
    title: "Exploring the Annapurna Circuit",
    date: "2024-09-12",
    excerpt: "A step‑by‑step guide to trekking the Annapurna Circuit, covering logistics, gear, and breathtaking vistas.",
    image: "/about/about.jpg",
    href: "/blogs/exploring-annapurna",
  },
  {
    id: "post-2",
    title: "How to Prepare for High‑Altitude Treks",
    date: "2024-08-28",
    excerpt: "Tips on acclimatization, nutrition, and training to stay safe on the world’s highest peaks.",
    image: "/team/women.jpg",
    href: "/blogs/high-altitude-prep",
  },
  {
    id: "post-3",
    title: "Cultural Gems of the Himalayas",
    date: "2024-07-15",
    excerpt: "Discover the villages, festivals, and traditions that make a Himalayan trek unforgettable.",
    image: "/trekking/trekk.jpg",
    href: "/blogs/himalayan-culture",
  },
  {
    id: "post-1",
    title: "Exploring the Annapurna Circuit",
    date: "2024-09-12",
    excerpt: "A step‑by‑step guide to trekking the Annapurna Circuit, covering logistics, gear, and breathtaking vistas.",
    image: "/home/adventure/bungee-jumping.jpg",
    href: "/blogs/exploring-annapurna",
  },
  {
    id: "post-2",
    title: "How to Prepare for High‑Altitude Treks",
    date: "2024-08-28",
    excerpt: "Tips on acclimatization, nutrition, and training to stay safe on the world’s highest peaks.",
    image: "/team/man.jpg",
    href: "/blogs/high-altitude-prep",
  },
  {
    id: "post-3",
    title: "Cultural Gems of the Himalayas",
    date: "2024-07-15",
    excerpt: "Discover the villages, festivals, and traditions that make a Himalayan trek unforgettable.",
    image: "/product/product-1.jpg",
    href: "/blogs/himalayan-culture",
  },
];

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="font-oswald text-3xl font-bold uppercase tracking-tight text-primary sm:text-4xl">
        {title}
      </h2>
      <p className="mt-2 text-sm font-sans text-slate-600 sm:text-base">
        {subtitle}
      </p>
    </div>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group/card flex h-full flex-col border border-slate-200/80 bg-white p-4 shadow-xs transition-all duration-300 hover:border-gray-300 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Link
          href={post.href}
          aria-label={post.title}
          className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A76B]"
        />
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
          className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
        />
      </div>
      <div className="mt-4 flex flex-1 flex-col px-2 pt-2">
        <h3 className="font-oswald text-xl font-bold uppercase tracking-tight text-primary">
          <Link
            href={post.href}
            className="transition-colors hover:text-[#C6A76B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A76B]"
          >
            {post.title}
          </Link>
        </h3>
        <div className="mt-2 flex items-center text-xs text-slate-500">
          <Calendar className="mr-1 h-3 w-3 text-[#C6A76B]" aria-hidden="true" />
          <span>{post.date}</span>
        </div>
        <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-slate-600">
          {post.excerpt}
        </p>
        <div className="mt-5">
          <Button
            href={post.href}
            variant="primary"
            fullWidth
            className="h-10! font-semibold!"
          >
            Read more <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  );
}

export default function Bloggrid() {
  return (
    <section aria-label="Blog" className="w-full bg-white py-16 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Blog"
          subtitle="Stories, tips, and travel guides from the mountains to the valleys."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
