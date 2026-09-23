"use client";

import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";
import FooterNew from "@/components/FooterNew";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactUsPage() {
  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-[#dacfc5]">
        {/* Banner */}
        <PageBanner
          title="Contact Us"
          subtitle="Get in Touch"
          description="Have questions about our products or services? We're here to help. Reach out to our team and we'll get back to you promptly."
          breadcrumbItems={[{ label: "Contact Us" }]}
          icon={<Mail className="w-8 h-8 text-[#7faa8a]" />}
        />

        {/* Contact Information & Form */}
        <section className="px-6 md:px-12 pb-24">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              
              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-white/40 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-xl">
                  <h2 className="text-2xl font-light text-zinc-900 mb-6 tracking-tight">Contact Information</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#7faa8a]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-[#7faa8a]" />
                      </div>
                      <div>
                        <h3 className="font-light text-zinc-900 mb-1">Phone</h3>
                        <p className="text-zinc-600 font-light">+91 (XXX) XXX-XXXX</p>
                        <p className="text-zinc-600 font-light">+91 (XXX) XXX-XXXX</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#ce615b]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-[#ce615b]" />
                      </div>
                      <div>
                        <h3 className="font-light text-zinc-900 mb-1">Email</h3>
                        <p className="text-zinc-600 font-light">info@jyotiumbrella.com</p>
                        <p className="text-zinc-600 font-light">sales@jyotiumbrella.com</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#7faa8a]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-[#7faa8a]" />
                      </div>
                      <div>
                        <h3 className="font-light text-zinc-900 mb-1">Address</h3>
                        <p className="text-zinc-600 font-light">
                          Jyoti Umbrella Manufacturing Unit<br />
                          Industrial Area, Phase-II<br />
                          Mumbai, Maharashtra - 400001<br />
                          India
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/40 backdrop-blur-md rounded-2xl p-8 border border-white/60 text-zinc-900">
                  <h3 className="text-xl font-light mb-3 tracking-tight">Business Hours</h3>
                  <div className="space-y-2 text-sm font-light">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="font-normal">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-normal">9:00 AM - 2:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-normal">Closed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white/40 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-xl">
                <h2 className="text-2xl font-light text-zinc-900 mb-6 tracking-tight">Send us a Message</h2>
                
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-light text-zinc-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-zinc-200 bg-white/60 focus:border-[#ed2690] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/20 transition-all font-light"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-light text-zinc-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-zinc-200 bg-white/60 focus:border-[#ed2690] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/20 transition-all font-light"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-light text-zinc-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-lg border border-zinc-200 bg-white/60 focus:border-[#ed2690] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/20 transition-all font-light"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-light text-zinc-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-zinc-200 bg-white/60 focus:border-[#ed2690] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/20 transition-all font-light"
                      placeholder="Inquiry about products"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-light text-zinc-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-zinc-200 bg-white/60 focus:border-[#ed2690] focus:outline-none focus:ring-2 focus:ring-[#ed2690]/20 transition-all resize-none font-light"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#7faa8a] hover:bg-[#6d9479] text-white font-light py-4 px-6 rounded-lg transition-all flex items-center justify-center gap-2 group shadow-lg"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterNew />
    </>
  );
}
