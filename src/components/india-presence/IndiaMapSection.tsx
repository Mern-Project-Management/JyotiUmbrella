"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import { INDIA_MAP_PATHS } from "@/data/indiaMapPaths";

export interface HubLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  category: "Manufacturing Hub" | "Regional Depot" | "Commercial Office" | "Logistics Center";
  x: number;
  y: number;
  tag: string;
  address: string;
  phone: string;
  capacity: string;
  partners: string;
  isPrimary?: boolean;
}

export const HUBS_DATA: HubLocation[] = [
  {
    id: "vapi",
    name: "Vapi Flagship Manufacturing & Logistics",
    city: "Vapi",
    state: "Gujarat",
    category: "Manufacturing Hub",
    x: 128,
    y: 432,
    tag: "Core Production Hub",
    address: "Phase II, GIDC Industrial Estate, Vapi, Gujarat 396195",
    phone: "+91 98251 00000",
    capacity: "50,000+ units / day",
    partners: "45+ Master Distributors",
    isPrimary: true,
  },
  {
    id: "valsad",
    name: "Valsad Regional Supply Depot",
    city: "Valsad",
    state: "Gujarat",
    category: "Regional Depot",
    x: 124,
    y: 422,
    tag: "South Gujarat Depot",
    address: "Dharampur Highway Industrial Belt, Valsad, Gujarat 396001",
    phone: "+91 98251 11000",
    capacity: "Regional Stocking Hub",
    partners: "20+ Retail Partners",
  },
  {
    id: "silvassa",
    name: "Silvassa Processing & Raw Material Center",
    city: "Silvassa",
    state: "Dadra and Nagar Haveli",
    category: "Manufacturing Hub",
    x: 137,
    y: 438,
    tag: "Precision Processing",
    address: "Piparia Industrial Estate, Silvassa, DNH 396230",
    phone: "+91 98251 22000",
    capacity: "Shaft & Rib Extrusion",
    partners: "Specialized Assembly",
  },
  {
    id: "sarigam",
    name: "Sarigam Coastal Depot",
    city: "Sarigam",
    state: "Gujarat",
    category: "Regional Depot",
    x: 129,
    y: 442,
    tag: "Distribution Wing",
    address: "Sarigam Industrial Area, Umbergaon Taluka, Gujarat 396155",
    phone: "+91 98251 33000",
    capacity: "Rapid Transit Warehouse",
    partners: "18+ Distributors",
  },
  {
    id: "umbergaon",
    name: "Umbergaon Export & Warehousing Hub",
    city: "Umbergaon",
    state: "Gujarat",
    category: "Logistics Center",
    x: 126,
    y: 450,
    tag: "Central Logistics",
    address: "GIDC Umbergaon, Coastal Industrial Belt, Gujarat 396171",
    phone: "+91 98251 44000",
    capacity: "Bulk Container Dispatch",
    partners: "All-India Freight Hub",
  },
  {
    id: "mumbai",
    name: "Mumbai Corporate Sales & Zonal Depot",
    city: "Mumbai",
    state: "Maharashtra",
    category: "Commercial Office",
    x: 136,
    y: 474,
    tag: "HQ Commercial Center",
    address: "Commercial Hub, Andheri East / Fort, Mumbai, MH 400001",
    phone: "+91 22 2400 0000",
    capacity: "Executive & Showroom",
    partners: "80+ Dealer Touchpoints",
    isPrimary: true,
  },
  {
    id: "nashik",
    name: "Nashik Regional Distribution Center",
    city: "Nashik",
    state: "Maharashtra",
    category: "Regional Depot",
    x: 165,
    y: 454,
    tag: "North Maharashtra Depot",
    address: "Ambad MIDC Industrial Zone, Nashik, Maharashtra 422010",
    phone: "+91 98251 55000",
    capacity: "15,000+ units reserve",
    partners: "25+ Stockists",
  },
  {
    id: "mp",
    name: "Madhya Pradesh Central Depot (Indore)",
    city: "Indore",
    state: "Madhya Pradesh",
    category: "Regional Depot",
    x: 268,
    y: 342,
    tag: "Central India Gateway",
    address: "Sanwer Road Industrial Area, Sector C, Indore, MP 452015",
    phone: "+91 731 280 0000",
    capacity: "Central India Dispatch",
    partners: "35+ Active Distributors",
    isPrimary: true,
  },
  {
    id: "rajasthan",
    name: "Rajasthan Regional Depot (Jaipur)",
    city: "Jaipur",
    state: "Rajasthan",
    category: "Regional Depot",
    x: 185,
    y: 255,
    tag: "Desert & Heritage Belt",
    address: "VKI Industrial Area, Road No. 9, Jaipur, Rajasthan 302013",
    phone: "+91 141 230 0000",
    capacity: "Full Canopy Range",
    partners: "30+ Retail Networks",
  },
  {
    id: "goa",
    name: "Goa Coastal & Leisure Supply Depot",
    city: "Goa",
    state: "Goa",
    category: "Regional Depot",
    x: 152,
    y: 567,
    tag: "High-Monsoon Depot",
    address: "Pilerne Industrial Estate, Bardez, Goa 403511",
    phone: "+91 832 240 0000",
    capacity: "Marine & Heavy Rain Umbrella Stock",
    partners: "22+ Hospitality Partners",
  },
  {
    id: "kerala",
    name: "Kerala Monsoon Depot (Kochi)",
    city: "Kochi",
    state: "Kerala",
    category: "Regional Depot",
    x: 206,
    y: 692,
    tag: "Heavy Monsoon Hub",
    address: "Kalamassery Industrial Zone, Kochi, Kerala 682033",
    phone: "+91 484 250 0000",
    capacity: "South Monsoon Inflow Depot",
    partners: "40+ South Distributors",
    isPrimary: true,
  },
  {
    id: "delhi",
    name: "Delhi NCR Northern Hub",
    city: "New Delhi",
    state: "Delhi",
    category: "Commercial Office",
    x: 233,
    y: 220,
    tag: "North Zone Office",
    address: "Okhla Industrial Area Phase III, New Delhi 110020",
    phone: "+91 11 4100 0000",
    capacity: "Northern Distribution Office",
    partners: "50+ Retail Partners",
  },
  {
    id: "kolkata",
    name: "Kolkata Eastern Depot",
    city: "Kolkata",
    state: "West Bengal",
    category: "Regional Depot",
    x: 485,
    y: 365,
    tag: "East Zone Gateway",
    address: "Howrah Industrial Belt, Kolkata, West Bengal 700001",
    phone: "+91 33 2200 0000",
    capacity: "Eastern India Zonal Supply",
    partners: "28+ Distributors",
  },
  {
    id: "bengaluru",
    name: "Bengaluru Tech & Retail Hub",
    city: "Bengaluru",
    state: "Karnataka",
    category: "Regional Depot",
    x: 225,
    y: 615,
    tag: "South Tech Belt",
    address: "Peenya Industrial Area, Bengaluru, Karnataka 560058",
    phone: "+91 80 2800 0000",
    capacity: "South India Express Hub",
    partners: "35+ Premium Retailers",
  },
];

// Hand-drawn spring loop curly arrow matching the image
function SpringLoopDoodleArrow({ className = "w-36 h-20 text-zinc-400" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* 3 decorative loops curving upward and right toward the map */}
      <path
        d="M 12 55
           C 24 55, 28 24, 40 24
           C 52 24, 46 62, 34 58
           C 22 54, 38 24, 56 24
           C 72 24, 70 64, 58 58
           C 46 52, 66 22, 88 24
           C 108 26, 102 62, 92 56
           C 80 50, 104 22, 126 26
           C 138 28, 146 36, 150 42"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrowhead */}
      <path
        d="M 138 38 L 151 43 L 146 54"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function IndiaMapSection() {
  const [activeHubId, setActiveHubId] = useState<string>("mumbai");
  const [hoveredHubId, setHoveredHubId] = useState<string | null>(null);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const activeHub = useMemo(
    () => HUBS_DATA.find((h) => h.id === activeHubId) || HUBS_DATA[0],
    [activeHubId]
  );

  const displayedHubs = useMemo(() => {
    if (filterCategory === "all") return HUBS_DATA;
    if (filterCategory === "mfg") {
      return HUBS_DATA.filter((h) => h.category === "Manufacturing Hub" || h.category === "Logistics Center");
    }
    if (filterCategory === "depot") {
      return HUBS_DATA.filter((h) => h.category === "Regional Depot");
    }
    return HUBS_DATA;
  }, [filterCategory]);

  const hoveredHub = useMemo(
    () => (hoveredHubId ? HUBS_DATA.find((h) => h.id === hoveredHubId) : null),
    [hoveredHubId]
  );

  // States where Jyoti has key presence
  const highlightedStates = useMemo(() => {
    return [
      "Madhya Pradesh",
      "Maharashtra",
      "Gujarat",
      "Dadra and Nagar Haveli",
      "Goa",
      "Kerala",
      "Rajasthan",
    ];
  }, []);

  return (
    <section className="relative w-full overflow-hidden p-[30px] lg:p-[50px] mb-[30px] lg:mb-[50px]">
      {/* Background ambient subtle grid and glows */}
      <div className="absolute inset-0 pointer-events-none opacity-40 " />
      {/* <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl pointer-events-none" /> */}

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ================= LEFT COLUMN: HERO CONTENT ================= */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            {/* Tag / Badge: matching manufacturing page overlines */}
            <div className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] uppercase text-zinc-500 mb-3 sm:mb-4 inline-flex items-center gap-2.5">
              <span className="w-5 h-px bg-[#ed2690]" />
              <span className="font-bold text-zinc-700">01 — OUR NETWORK</span>
              <span className="w-5 h-px bg-[#ed2690]" />
            </div>

            {/* Main Headline: signature font-light + strong font-extrabold from manufacturing page */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-zinc-950 tracking-tight leading-[1.12] mb-5">
              Discover Our <strong className="font-extrabold text-black">Offices &amp; Depots</strong> Across India &amp; Visit Us
            </h2>

            {/* Description matching manufacturing page typography */}
            <p className="text-xs sm:text-sm md:text-base text-zinc-600 leading-relaxed mb-6 font-normal">
              <strong className="text-zinc-900 font-semibold">Jyoti Umbrella</strong> operates across key commercial &amp; industrial hubs:{" "}
              <span className="text-zinc-800 font-medium">
                Vapi, Valsad, Umbergaon, Sarigam, Silvassa, Mumbai, Nashik, Goa, Kerala, Rajasthan &amp; MP.
              </span>
            </p>

            {/* CTA Pill Button & Looping Arrow Container */}
            <div className="relative sm:flex sm:flex-row sm:items-center sm:justify-start flex-col items-start gap-4">
              {/* Hand-drawn spring loop curly arrow pointing towards map */}
              <div className="hidden sm:block ml-4 -mt-1 pointer-events-none select-none">
                <SpringLoopDoodleArrow className="w-36 h-20 text-zinc-400/80" />
              </div>
              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-zinc-950 hover:bg-[#ed2690] text-white font-mono text-xs uppercase tracking-wider font-semibold shadow-lg shadow-zinc-950/10 hover:shadow-[#ed2690]/25 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Contact Our Team</span>
                <span className="w-5 h-5 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </div>

            {/* Active Hub Preview Card with manufacturing card typography */}
            {activeHub && (
              <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-zinc-200/90 shadow-xl shadow-zinc-900/5 transition-all duration-300">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ed2690] animate-pulse" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#ed2690]">
                      {activeHub.tag}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 border border-zinc-200">
                    {activeHub.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-950 mb-1">
                  {activeHub.name}
                </h3>
                
                <p className="text-xs text-zinc-500 mb-3 flex items-start gap-1.5 font-normal">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400 mt-0.5 flex-shrink-0" />
                  <span>{activeHub.address}</span>
                </p>

                <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-zinc-100 text-xs text-zinc-600">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-0.5">
                      Dispatch / Capacity
                    </span>
                    <span className="font-mono font-bold text-zinc-900">{activeHub.capacity}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-0.5">
                      Local Touchpoints
                    </span>
                    <span className="font-mono font-bold text-zinc-900">{activeHub.partners}</span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* ================= RIGHT COLUMN: INTERACTIVE INDIA MAP ================= */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
            
            {/* Map Outer Canvas Box - With ambient soft styling */}
            <div className="relative w-full max-w-[620px] aspect-[782/803] flex items-center justify-center bg-gradient-to-b from-blue-50/40 via-white/80 to-blue-50/30 rounded-3xl p-3 sm:p-6 border border-blue-100/80 shadow-2xl shadow-blue-500/5">
              
              {/* Subtle map header status */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-zinc-200/90 shadow-xs text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-700">
                <span className="w-2 h-2 rounded-full bg-zinc-800 animate-pulse" />
                <span>Active Network: {HUBS_DATA.length} Direct Depots</span>
              </div>

              {/* Hovered State Pill Overlay */}
              {hoveredState && (
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 px-3 py-1 rounded-full bg-zinc-950/90 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-mono uppercase tracking-wider font-semibold shadow-md pointer-events-none transition-all">
                  {hoveredState}
                </div>
              )}

              {/* SVG India Map with Exact Coordinates */}
              <svg
                viewBox="-20 -15 790 810"
                className="w-full h-full transition-all duration-300 select-none drop-shadow-sm"
              >
                {/* Defs for shadow filters */}
                <defs>
                  {/* Unified gentle soft map gradient (no darker highlighted blue patch) */}
                  <linearGradient id="defaultStateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.65" />
                  </linearGradient>

                  {/* Pin drop shadow */}
                  <filter id="pinShadow" x="-40%" y="-40%" width="180%" height="180%">
                    <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0f172a" floodOpacity="0.25" />
                  </filter>
                </defs>

                {/* State Paths - Uniform soft base map without darker highlighted blue */}
                <g className="states-group">
                  {Object.entries(INDIA_MAP_PATHS).map(([stateName, pathD]) => {
                    return (
                      <path
                        key={stateName}
                        d={pathD}
                        fill="url(#defaultStateGrad)"
                        stroke="#93c5fd"
                        strokeWidth="0.8"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        className="cursor-pointer transition-all duration-300 hover:brightness-95 hover:stroke-blue-500"
                        onMouseEnter={() => setHoveredState(stateName)}
                        onMouseLeave={() => setHoveredState(null)}
                      />
                    );
                  })}
                </g>

                {/* Default Attractive Stable Map Pointers */}
                <g className="pins-group">
                  {HUBS_DATA.map((hub) => {
                    const isSelected = activeHubId === hub.id;
                    const isHovered = hoveredHubId === hub.id;

                    return (
                      <g
                        key={hub.id}
                        transform={`translate(${hub.x}, ${hub.y})`}
                        className="cursor-pointer"
                        onClick={() => setActiveHubId(hub.id)}
                        onMouseEnter={() => {
                          setHoveredHubId(hub.id);
                          setHoveredState(hub.state);
                        }}
                        onMouseLeave={() => {
                          setHoveredHubId(null);
                          setHoveredState(null);
                        }}
                      >
                        {/* Generous invisible hit area circle for effortless, smooth hovering */}
                        <circle cx="0" cy="-10" r="20" fill="transparent" />

                        {/* Stable Ground Contact Shadow */}
                        <ellipse
                          cx="0"
                          cy="1.2"
                          rx="5"
                          ry="1.8"
                          fill="#0f172a"
                          fillOpacity="0.2"
                          pointerEvents="none"
                        />

                        {/* Modern Attractive Teardrop Pin - Vibrant Pink */}
                        <path
                          d="M 0 0 C -2.2 -3.5 -7.5 -8.5 -7.5 -13.5 A 7.5 7.5 0 1 1 7.5 -13.5 C 7.5 -8.5 2.2 -3.5 0 0 Z"
                          fill="#ed2690"
                          stroke="#ffffff"
                          strokeWidth={isSelected ? "1.8" : "1.5"}
                          filter="url(#pinShadow)"
                          className={`transition-all duration-200 ${
                            isHovered ? "opacity-0" : "opacity-100"
                          }`}
                        />

                        {/* Pin Inner Core - Crisp White Dot */}
                        <circle
                          cx="0"
                          cy="-13.5"
                          r="2.8"
                          fill="#ffffff"
                          className={`transition-all duration-200 ${
                            isHovered ? "opacity-0" : "opacity-100"
                          }`}
                        />
                      </g>
                    );
                  })}
                </g>

                {/* Topmost Layer: Elevated Hovered Pin & Tooltip (Guaranteed never covered by other pins) */}
                {hoveredHub && (
                  <g
                    transform={`translate(${hoveredHub.x}, ${hoveredHub.y})`}
                    pointerEvents="none"
                    className="transition-all duration-200"
                  >
                    {/* Elevated Hovered Pink Pin Marker */}
                    <g transform="scale(1.22) translate(0, -2)">
                      <ellipse cx="0" cy="2" rx="5.5" ry="2" fill="#0f172a" fillOpacity="0.25" />
                      <path
                        d="M 0 0 C -2.2 -3.5 -7.5 -8.5 -7.5 -13.5 A 7.5 7.5 0 1 1 7.5 -13.5 C 7.5 -8.5 2.2 -3.5 0 0 Z"
                        fill="#ed2690"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        filter="url(#pinShadow)"
                      />
                      <circle cx="0" cy="-13.5" r="3" fill="#ffffff" />
                    </g>

                    {/* Attractive Floating City Badge with Downward Pointer Tail */}
                    <g transform="translate(0, -32)">
                      {/* Tooltip Background Badge */}
                      <path
                        d={`M ${-(hoveredHub.city.length * 4.2 + 12)} -18 
                            h ${(hoveredHub.city.length * 8.4 + 24)} 
                            a 5 5 0 0 1 5 5 
                            v 12 
                            a 5 5 0 0 1 -5 5 
                            h ${-(hoveredHub.city.length * 4.2 + 7)} 
                            l -5 5 
                            l -5 -5 
                            h ${-(hoveredHub.city.length * 4.2 + 7)} 
                            a 5 5 0 0 1 -5 -5 
                            v -12 
                            a 5 5 0 0 1 5 -5 
                            z`}
                        fill="#09090b"
                        stroke="#3f3f46"
                        strokeWidth="1"
                        filter="url(#pinShadow)"
                      />
                      {/* City Name */}
                      <text
                        x="0"
                        y="-4.5"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="10"
                        fontWeight="700"
                        letterSpacing="0.06em"
                        style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}
                      >
                        {hoveredHub.city.toUpperCase()}
                      </text>
                    </g>
                  </g>
                )}
              </svg>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
