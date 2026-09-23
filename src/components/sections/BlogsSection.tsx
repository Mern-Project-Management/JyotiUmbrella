"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Clock } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function BlogsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const posts = [
    {
      id: "BLOG-001",
      title: "How to Choose the Right Umbrella for the Monsoon",
      slug: "how-to-choose-right-umbrella-monsoon",
      category: "Buying Guide",
      date: "2026-09-10",
      readTime: "5 min read",
      excerpt:
        "From canopy size to frame strength, discover the key factors to consider before choosing your next umbrella.",
      image:
        "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?q=80&w=800&auto=format&fit=crop",
      link: "/blog/how-to-choose-right-umbrella-monsoon",
    },
    {
      id: "BLOG-002",
      title: "The Anatomy of a Premium Umbrella",
      slug: "anatomy-of-premium-umbrella",
      category: "Design",
      date: "2026-09-05",
      readTime: "6 min read",
      excerpt:
        "Explore the materials, ribs, shaft, canopy and engineering that come together to create a premium umbrella.",
      image:
        "https://images.unsplash.com/photo-1542729453-31c2a7f9e5f7?q=80&w=800&auto=format&fit=crop",
      link: "/blog/anatomy-of-premium-umbrella",
    },
    {
      id: "BLOG-003",
      title: "5 Simple Ways to Make Your Umbrella Last Longer",
      slug: "ways-to-make-umbrella-last-longer",
      category: "Umbrella Care",
      date: "2026-08-28",
      readTime: "4 min read",
      excerpt:
        "Proper drying, storage and handling can significantly improve the everyday life of your umbrella.",
      image:
        "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=800&auto=format&fit=crop",
      link: "/blog/ways-to-make-umbrella-last-longer",
    },
    {
      id: "BLOG-004",
      title: "Wind-Tunnel Testing: The 120 KM/H Standard",
      slug: "wind-tunnel-testing-120-kmh",
      category: "Engineering",
      date: "2026-08-15",
      readTime: "4 min read",
      excerpt:
        "How spring-loaded carbon ribs withstand high-velocity gale force winds without canopy inversion.",
      image:
        "https://images.unsplash.com/photo-1521133573892-e44906baee46?q=80&w=800&auto=format&fit=crop",
      link: "/blog/wind-tunnel-testing-120-kmh",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (gridRef.current) {
        gsap.from(gridRef.current.children, {
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 0.85,
          ease: "power3.out",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="blogs"
      className="relative w-full min-h-screen py-24 sm:py-32 bg-[#f8fafc] text-zinc-900 overflow-hidden border-t border-zinc-200/80"
    >
      <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-6 flex items-center gap-3">
            <span className="w-6 h-px bg-[#ed2690]" />
            <span className="font-bold">08 — FROM THE WORLD OF UMBRELLAS</span>
          </div>

          <div className="text-xs font-mono uppercase tracking-widest text-[#ed2690] font-bold mb-3">
            Stories, Guides &amp; Inspiration
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-zinc-950 mb-6 tracking-tight">
            From the World of <strong className="font-black text-black">Umbrellas.</strong>
          </h2>

          <p className="text-base sm:text-lg text-zinc-600 font-normal leading-relaxed">
            Discover useful guides, umbrella care tips, design stories and insights into the world of weather protection.
          </p>
        </div>

        {/* 4 Column Blog Grid with Images in Light Theme */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {posts.map((post) => (
            <a
              key={post.id}
              href={post.link}
              className="group relative rounded-2xl bg-white border border-zinc-200/90 overflow-hidden hover:border-zinc-400 transition-all duration-300 flex flex-col justify-between hover:shadow-xl shadow-xs"
            >
              <div>
                {/* Image Container with Zoom */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70" />

                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/95 backdrop-blur-md text-zinc-900 border border-zinc-200 font-bold shadow-xs">
                      {post.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[10px] font-mono text-white/90 drop-shadow">
                    <Clock className="w-3 h-3 text-[#ed2690]" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2 font-medium">
                    {post.date}
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-zinc-950 mb-3 group-hover:text-[#ed2690] transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-zinc-600 font-normal leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-900 font-bold group-hover:text-[#ed2690] transition-colors">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
