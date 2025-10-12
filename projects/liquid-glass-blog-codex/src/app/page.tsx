import { FloatingShapes } from "@/components/floating-shapes";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { FeaturedPosts } from "@/components/sections/featured-posts";
import { PlaygroundHighlights } from "@/components/sections/playground-highlights";
import { StackShowcase } from "@/components/sections/stack-showcase";
import { Newsletter } from "@/components/newsletter";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden pb-20">
      <FloatingShapes />
      <Navbar />
      <main className="flex w-full flex-col items-center gap-16">
        <Hero />
        <FeaturedPosts />
        <StackShowcase />
        <PlaygroundHighlights />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
