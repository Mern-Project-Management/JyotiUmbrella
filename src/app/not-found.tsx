"use client";

import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <span className="text-[180px] font-black text-transparent bg-clip-text bg-gradient-to-br from-[#ed2690] to-[#c71f7a] leading-none">
            404
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-4">
          Page Not Found
        </h1>
        
        <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#ed2690] text-white rounded-full font-bold uppercase tracking-wider hover:bg-[#c71f7a] transition-all shadow-lg hover:shadow-xl"
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-zinc-900 rounded-full font-bold uppercase tracking-wider hover:bg-zinc-100 transition-all border-2 border-zinc-200"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
