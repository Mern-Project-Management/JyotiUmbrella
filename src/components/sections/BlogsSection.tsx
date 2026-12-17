"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import InquireButton from "@/components/ui/InquireButton";
import blogsData from "@/data/blogs.json";
import AnimatedTextTitle from "@/components/about/AnimatedTextTitle";

gsap.registerPlugin(ScrollTrigger);

interface BlogItem {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category?: string;
  readTime?: string;
}

interface BlogPostItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  date: string;
  image: string;
  content?: string;
}

interface BlogsSectionProps {
  content?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    ctaText?: string;
    ctaLink?: string;
    posts?: BlogPostItem[];
  };
}

export default function BlogsSection({ content }: BlogsSectionProps = {}) {
  const activeBlogs =
    content?.posts && content.posts.length > 0 ? content.posts : blogsData;
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const blogs: BlogItem[] = (activeBlogs as BlogItem[]).slice(0, 3);

  useEffect(() => {
    const grid = gridRef.current;
    const header = headerRef.current;
    if (!grid || !header) return;

    const ctx = gsap.context(() => {
      // Header Animation
      gsap.fromTo(
        header.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: header,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Grid Animation
      gsap.fromTo(
        grid.children,
        { y: 30, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 90%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="blogs"
      className="relative w-full py-8 sm:py-12 bg-[#f8fafc] text-zinc-900 overflow-hidden border-t border-zinc-200/80"
    >
      {/* Subtle atmospheric ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <div className="absolute top-[30%] right-[5%] w-[450px] h-[450px] bg-[#ed2690]/[0.035] rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] left-[5%] w-[400px] h-[400px] bg-zinc-900/[0.02] rounded-full blur-[90px]" />
      </div>

      <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl flex flex-col">
            <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-4 flex items-center gap-3">
              <span className="w-6 h-px bg-[#ed2690]" />
              <span className="font-bold">{content?.badge || "08 — WORLD OF UMBRELLAS"}</span>
            </div>

            <div className="text-xs font-mono uppercase tracking-widest text-[#ed2690] font-bold mb-3">
              Stories, Guides &amp; Inspiration
            </div>

            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-zinc-950 leading-tight mb-3">
              <strong className="font-black text-black">
                <AnimatedTextTitle text={content?.title || "From the World of Umbrellas."} textColor="#09090b" />
              </strong>
            </h2>

            <p className="text-[18px] text-zinc-600 font-normal leading-relaxed">
              {content?.subtitle ||
                "Discover useful guides, umbrella care tips, design stories and insights into the world of weather protection."}
            </p>
          </div>

          <InquireButton
            href={content?.ctaLink || "/blogs"}
            text={content?.ctaText || "View All Articles"}
            size="md"
            variant="dark"
            className="self-start md:self-end"
          />
        </div>

        {/* 3-Column Blog Grid (Exact design from the Blogs Page) */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {blogs.map((blog) => {
            const dateObj = new Date(blog.date);
            const day = dateObj.toLocaleDateString("en-US", { day: "2-digit" });
            const month = dateObj.toLocaleDateString("en-US", { month: "short" }).toUpperCase();

            return (
              <Link
                href={`/blogs/${blog.slug}`}
                key={blog.id}
                className="group bg-white rounded-3xl p-4 sm:p-5 border border-zinc-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Stacked Date Badge */}
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden bg-zinc-100 mb-5">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />

                    {/* Date Badge: Stacked day & month as in Blogs Page */}
                    <div className="absolute top-3.5 left-3.5 rounded-xl bg-[#1e293b]/95 backdrop-blur-md text-white px-3 py-2 text-center min-w-[50px] shadow-lg border border-white/10 flex flex-col items-center justify-center">
                      <span className="text-lg font-black leading-none">{day}</span>
                      <span className="text-[10px] font-extrabold tracking-wider uppercase text-zinc-300 mt-0.5">
                        {month}
                      </span>
                    </div>

                    {/* Category tag */}
                    {blog.category && (
                      <div className="absolute top-3.5 right-3.5">
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/95 text-zinc-800 shadow-md backdrop-blur-sm">
                          {blog.category}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-sm font-bold text-zinc-900 group-hover:text-[#ed2690] transition-colors line-clamp-2 leading-snug mb-3">
                    {blog.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 font-normal mb-4">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Divider & Read Full Article with Diagonal Arrow */}
                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between mt-auto">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ed2690] group-hover:gap-2.5 transition-all">
                    <span>Read Full Article</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>

                  {blog.readTime && (
                    <span className="text-xs text-zinc-400 font-medium">
                      {blog.readTime}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
