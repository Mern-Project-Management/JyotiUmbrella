"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import blogsData from "@/data/blogs.json";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import FooterNew from "@/components/FooterNew";
import { Calendar, Clock, Share2, Tag } from "lucide-react";
import { notFound } from "next/navigation";

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const blog = blogsData.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  // Related blogs (excluding current)
  const relatedBlogs = blogsData.filter((b) => b.id !== blog.id).slice(0, 3);

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-white pt-20">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Blogs", href: "/blogs" },
            { label: blog.title },
          ]}
        />

        {/* Article Header Section */}
        <article className="py-12 px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            {/* Meta Info Bar */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-zinc-500 border-b border-zinc-200 pb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>
                  {new Date(blog.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div className="w-px h-4 bg-zinc-300" />
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>5 min read</span>
              </div>
              <div className="w-px h-4 bg-zinc-300" />
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                <span>Umbrella Care</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-zinc-900 mb-6 leading-tight">
              {blog.title}
            </h1>

            {/* Excerpt/Lead */}
            <p className="text-xl text-zinc-600 leading-relaxed mb-8 font-light border-l-4 border-[#007DCC] pl-6">
              {blog.excerpt}
            </p>

            {/* Author & Share */}
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-zinc-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#007DCC] to-[#D10056] flex items-center justify-center text-white font-bold text-lg">
                  JU
                </div>
                <div>
                  <div className="font-semibold text-zinc-900">Jyoti Umbrella Team</div>
                  <div className="text-sm text-zinc-500">Editorial Staff</div>
                </div>
              </div>

              {/* Social Share */}
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-zinc-700 mr-2">Share:</span>
                <button className="w-9 h-9 rounded-full bg-zinc-100 hover:bg-[#1877f2] hover:text-white flex items-center justify-center transition-all" title="Share on Facebook">
                  <span className="text-xs font-bold">f</span>
                </button>
                <button className="w-9 h-9 rounded-full bg-zinc-100 hover:bg-[#1da1f2] hover:text-white flex items-center justify-center transition-all" title="Share on Twitter">
                  <span className="text-xs font-bold">𝕏</span>
                </button>
                <button className="w-9 h-9 rounded-full bg-zinc-100 hover:bg-[#0a66c2] hover:text-white flex items-center justify-center transition-all" title="Share on LinkedIn">
                  <span className="text-xs font-bold">in</span>
                </button>
                <button className="w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-700 hover:text-white flex items-center justify-center transition-all" title="Share via Email">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden mb-12 shadow-2xl">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Content Section with Sidebar Layout */}
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-8">
                <div className="prose prose-lg prose-zinc max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: blog.content }} />

                  {/* Rich Content Sections */}
                  <h2 className="text-3xl font-bold text-zinc-900 mt-12 mb-6">Introduction</h2>
                  <p className="text-lg text-zinc-700 leading-relaxed mb-6">
                    Welcome to this comprehensive guide where we explore the intricate
                    details and expert insights that make this topic essential
                    knowledge for anyone interested in quality umbrellas and weather
                    protection. Understanding the fundamentals will help you make
                    informed decisions that enhance your daily comfort.
                  </p>

                  <div className="bg-gradient-to-br from-[#FFB900]/10 via-[#007DCC]/10 to-[#D10056]/10 border-l-4 border-[#007DCC] p-6 rounded-r-lg my-8">
                    <p className="text-zinc-800 font-medium italic">
                      "Quality weather protection is not just about staying dry—it's
                      about confidence, style, and preparedness for whatever nature
                      brings to your doorstep."
                    </p>
                  </div>

                  <h2 className="text-3xl font-bold text-zinc-900 mt-12 mb-6">Key Considerations</h2>
                  <p className="text-lg text-zinc-700 leading-relaxed mb-6">
                    When selecting the perfect umbrella, several factors come into
                    play. From material quality to structural integrity, each element
                    contributes to the overall performance and longevity of your
                    investment. Let's dive deeper into what makes a truly exceptional
                    umbrella stand out from the rest.
                  </p>

                  <h3 className="text-2xl font-bold text-zinc-900 mt-8 mb-4">Material Excellence</h3>
                  <p className="text-lg text-zinc-700 leading-relaxed mb-6">
                    Premium materials such as 210T pongee fabric, fiberglass ribs, and
                    aerospace-grade aluminum shafts ensure durability and weather
                    resistance that stands the test of time. These materials are
                    carefully selected through rigorous testing protocols that simulate
                    years of use in various weather conditions.
                  </p>

                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#007DCC] mt-2 flex-shrink-0" />
                      <span className="text-zinc-700"><strong>High-density fabrics</strong> repel water instantly and dry quickly</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#FFB900] mt-2 flex-shrink-0" />
                      <span className="text-zinc-700"><strong>Fiberglass ribs</strong> provide flexibility without permanent deformation</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#D10056] mt-2 flex-shrink-0" />
                      <span className="text-zinc-700"><strong>Aluminum shafts</strong> offer lightweight strength and corrosion resistance</span>
                    </li>
                  </ul>

                  <h3 className="text-2xl font-bold text-zinc-900 mt-8 mb-4">Engineering Innovation</h3>
                  <p className="text-lg text-zinc-700 leading-relaxed mb-6">
                    Modern umbrella design incorporates wind-tunnel testing,
                    aerodynamic canopy structures, and innovative deployment
                    mechanisms that make weather protection both reliable and
                    effortless. Our engineering team continuously pushes the
                    boundaries of what's possible in umbrella technology.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                    <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 rounded-lg bg-[#007DCC]/10 flex items-center justify-center mb-4">
                        <span className="text-2xl">🌪️</span>
                      </div>
                      <h4 className="font-bold text-zinc-900 mb-2">Wind Resistance</h4>
                      <p className="text-sm text-zinc-600">Tested to withstand winds up to 120 km/h with inverted-flex technology</p>
                    </div>
                    <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 rounded-lg bg-[#FFB900]/10 flex items-center justify-center mb-4">
                        <span className="text-2xl">⚡</span>
                      </div>
                      <h4 className="font-bold text-zinc-900 mb-2">Auto Deployment</h4>
                      <p className="text-sm text-zinc-600">One-touch opening in 0.3 seconds with anti-rebound spring mechanism</p>
                    </div>
                  </div>

                  <h2 className="text-3xl font-bold text-zinc-900 mt-12 mb-6">Expert Recommendations</h2>
                  <p className="text-lg text-zinc-700 leading-relaxed mb-6">
                    Our team of specialists recommends considering your specific needs
                    - whether it's daily commuting, travel convenience, or premium
                    aesthetic appeal - before making your selection. Each umbrella
                    category in our collection is designed for specific use cases and
                    weather conditions.
                  </p>

                  <h2 className="text-3xl font-bold text-zinc-900 mt-12 mb-6">Conclusion</h2>
                  <p className="text-lg text-zinc-700 leading-relaxed mb-6">
                    Understanding these fundamental principles will guide you toward
                    making an informed decision that aligns with your lifestyle and
                    weather protection needs. Remember, a well-chosen umbrella is an
                    investment in your daily comfort and preparedness. Visit our
                    showroom or explore our collection online to find the perfect
                    weather companion for every season.
                  </p>
                </div>

                {/* Tags Section */}
                <div className="mt-12 pt-8 border-t border-zinc-200">
                  <h3 className="text-sm font-semibold text-zinc-700 mb-4 uppercase tracking-wider">
                    Tagged Topics
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 rounded-full bg-zinc-100 hover:bg-[#007DCC] hover:text-white text-zinc-700 text-sm font-semibold cursor-pointer transition-all">
                      Umbrella Care
                    </span>
                    <span className="px-4 py-2 rounded-full bg-zinc-100 hover:bg-[#FFB900] hover:text-white text-zinc-700 text-sm font-semibold cursor-pointer transition-all">
                      Weather Protection
                    </span>
                    <span className="px-4 py-2 rounded-full bg-zinc-100 hover:bg-[#D10056] hover:text-white text-zinc-700 text-sm font-semibold cursor-pointer transition-all">
                      Design Innovation
                    </span>
                    <span className="px-4 py-2 rounded-full bg-zinc-100 hover:bg-[#B2054C] hover:text-white text-zinc-700 text-sm font-semibold cursor-pointer transition-all">
                      Product Guide
                    </span>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <aside className="lg:col-span-4">
                <div className="sticky top-24 space-y-8">
                  {/* Table of Contents */}
                  <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200">
                    <h3 className="text-lg font-bold text-zinc-900 mb-4">Table of Contents</h3>
                    <ul className="space-y-3 text-sm">
                      <li>
                        <a href="#introduction" className="text-zinc-600 hover:text-[#007DCC] transition-colors flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                          Introduction
                        </a>
                      </li>
                      <li>
                        <a href="#key-considerations" className="text-zinc-600 hover:text-[#D10056] transition-colors flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                          Key Considerations
                        </a>
                      </li>
                      <li>
                        <a href="#material-excellence" className="text-zinc-600 hover:text-[#FFB900] transition-colors flex items-center gap-2 pl-4">
                          <span className="w-1 h-1 rounded-full bg-zinc-300" />
                          Material Excellence
                        </a>
                      </li>
                      <li>
                        <a href="#engineering" className="text-zinc-600 hover:text-[#B2054C] transition-colors flex items-center gap-2 pl-4">
                          <span className="w-1 h-1 rounded-full bg-zinc-300" />
                          Engineering Innovation
                        </a>
                      </li>
                      <li>
                        <a href="#recommendations" className="text-zinc-600 hover:text-[#007DCC] transition-colors flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                          Expert Recommendations
                        </a>
                      </li>
                      <li>
                        <a href="#conclusion" className="text-zinc-600 hover:text-[#D10056] transition-colors flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                          Conclusion
                        </a>
                      </li>
                    </ul>
                  </div>

                  {/* CTA Card */}
                  <div className="bg-gradient-to-br from-[#007DCC] via-[#D10056] to-[#B2054C] rounded-2xl p-6 text-white">
                    <h3 className="text-xl font-bold mb-3">Explore Our Collection</h3>
                    <p className="text-sm opacity-90 mb-4">
                      Discover umbrellas designed for every weather condition and lifestyle.
                    </p>
                    <Link
                      href="/products"
                      className="block w-full py-3 px-4 bg-white text-[#007DCC] rounded-lg font-bold text-center hover:bg-zinc-100 transition-all"
                    >
                      View Products
                    </Link>
                  </div>

                  {/* Popular Posts */}
                  <div className="bg-white rounded-2xl p-6 border border-zinc-200">
                    <h3 className="text-lg font-bold text-zinc-900 mb-4">Popular Posts</h3>
                    <div className="space-y-4">
                      {blogsData.slice(0, 3).map((popularBlog) => (
                        <Link
                          key={popularBlog.id}
                          href={`/blogs/${popularBlog.slug}`}
                          className="block group"
                        >
                          <h4 className="text-sm font-semibold text-zinc-900 group-hover:text-[#007DCC] transition-colors line-clamp-2 mb-1">
                            {popularBlog.title}
                          </h4>
                          <p className="text-xs text-zinc-500">
                            {new Date(popularBlog.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        {relatedBlogs.length > 0 && (
          <section className="py-20 px-6 md:px-12 bg-zinc-50">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold text-zinc-900 mb-8">
                Continue Reading
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedBlogs.map((relatedBlog) => (
                  <Link
                    href={`/blogs/${relatedBlog.slug}`}
                    key={relatedBlog.id}
                    className="group bg-white rounded-xl overflow-hidden border border-zinc-200 hover:border-[#007DCC] hover:shadow-lg transition-all"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={relatedBlog.image}
                        alt={relatedBlog.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3 text-xs text-zinc-500">
                        <Calendar className="w-3 h-3" />
                        <span>
                          {new Date(relatedBlog.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <h3 className="font-bold text-zinc-900 mb-2 group-hover:text-[#D10056] transition-colors line-clamp-2">
                        {relatedBlog.title}
                      </h3>
                      <p className="text-sm text-zinc-600 line-clamp-2">
                        {relatedBlog.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <FooterNew />
    </>
  );
}
