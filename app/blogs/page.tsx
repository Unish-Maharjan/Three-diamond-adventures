import Bloggrid from "@/components/blogs/Bloggrid";
import FinalCta from "@/components/home/Final-cta";

export default function Blogs() {
  return (
    <main className="w-full min-h-screen bg-white pt-14 sm:pt-16 lg:pt-[4.5rem]">
      <Bloggrid />
      <FinalCta/>
    </main>
  );
}