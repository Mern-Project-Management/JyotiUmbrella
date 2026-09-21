"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import blogsData from "@/data/blogs.json";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import FooterNew from "@/components/FooterNew";
import { BookOpen, Calendar, ArrowRight, Search } from "lucide-react";

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBlogs = blogsData.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 pt-20">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: "Blogs" }]} />

        {/* Hero Section */}
        <section className="py-16 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-8 h-8 text-[#007DCC]" />
              <span className="text-xs font-mono tracking-[0.3em] uppercase text-zinc-500 font-bold">
                Storm Journal
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-zinc-900 mb-6 leading-tight">
              Stories, Insights
              <br />
              <span className="bg-gradient-to-r from-[#007DCC] via-[#D10056] to-[#B2054C] bg-clip-text text-transparent">
                & Umbrella Culture
              </span>
            </h1>
            <p className="text-lg text-zinc-600 max-w-2xl leading-relaxed mb-8">
              Dive into the world of weather protection, design innovation, and
              craftsmanship. Your source for umbrella knowledge and lifestyle
              inspiration.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-zinc-200 focus:border-[#007DCC] focus:outline-none text-zinc-900 placeholder-zinc-400 transition-all"
              />
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {filteredBlogs.length > 0 && (
          <section className="px-6 md:px-12 pb-12">
            <div className="max-w-7xl mx-auto">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 rounded-full bg-[#007DCC] text-white text-xs font-bold uppercase tracking-wider">
                  Featured Article
                </span>
              </div>
              <Link
                href={`/blogs/${filteredBlogs[0].slug}`}
                className="group block relative bg-white rounded-3xl overflow-hidden border border-zinc-200 hover:border-[#007DCC] transition-all duration-500 hover:shadow-2xl"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="relative h-64 md:h-full overflow-hidden">
                    <Image
                      src={filteredBlogs[0].image}
                      alt={filteredBlogs[0].title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-4 h-4 text-zinc-400" />
                      <span className="text-sm text-zinc-500">
                        {new Date(filteredBlogs[0].date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4 group-hover:text-[#007DCC] transition-colors">
                      {filteredBlogs[0].title}
                    </h2>
                    <p className="text-lg text-zinc-600 leading-relaxed mb-6">
                      {filteredBlogs[0].excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-[#D10056] font-semibold group-hover:gap-3 transition-all">
                      <span>Read Full Article</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* All Articles Grid */}
        <section className="px-6 md:px-12 pb-24">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-zinc-900 mb-12">
              Latest Articles
            </h2>

            {filteredBlogs.length === 0 ? (
              <div className="text-center py-20">
                <BookOpen className="w-16 h-16 text-zinc-300 mx-auto mb-4" />
                <p className="text-xl text-zinc-500">No articles found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredBlogs.slice(1).map((blog) => (
                  <Link
                    href={`/blogs/${blog.slug}`}
                    key={blog.id}
                    className="group bg-white rounded-2xl overflow-hidden border border-zinc-200 hover:border-[#007DCC] transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="w-4 h-4 text-zinc-400" />
                        <span className="text-xs text-zinc-500">
                          {new Date(blog.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-[#D10056] transition-colors line-clamp-2">
                        {blog.title}
                      </h3>

                      <p className="text-sm text-zinc-600 leading-relaxed mb-4 line-clamp-3">
                        {blog.excerpt}
                      </p>

                      <div className="flex items-center gap-2 text-[#B2054C] font-semibold text-sm group-hover:gap-3 transition-all">
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="px-6 md:px-12 pb-24">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#007DCC] via-[#FFB900] to-[#D10056] rounded-3xl p-12 text-white">
            <BookOpen className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay in the Loop
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Subscribe to our Storm Journal for the latest articles, tips, and
              industry insights delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-8 py-4 bg-white text-[#007DCC] rounded-full font-bold uppercase tracking-wider hover:bg-zinc-100 transition-all whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
