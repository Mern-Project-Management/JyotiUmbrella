export interface PortfolioProject {
  id: string;
  client: string;
  category: "tech" | "hospitality" | "automotive" | "retail";
  categoryLabel: string;
  umbrellaType: string;
  quantity: string;
  description: string;
  image: string;
  specs: {
    canopy: string;
    frame: string;
    handle: string;
    branding: string;
  };
  highlight: string;
  deliveryTime: string;
}

export interface CustomTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  avatarText: string;
  rating: number;
  projectType: string;
  volume: string;
  review: string;
  verified: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "PROJ-01",
    client: "Apex Cloud Technologies",
    category: "tech",
    categoryLabel: "Tech & Corporate",
    umbrellaType: "Executive 3-Fold Auto Open/Close",
    quantity: "2,500 Units",
    description: "Tailored executive employee gifting collection featuring dual-panel precision silk printing in corporate Pantone 293C with titanium-finish ribs.",
    image: "/images/products/categories/compact-umbrellas/duo.jpg",
    specs: {
      canopy: "210T Pongee with Nano-Teflon Coating",
      frame: "Reinforced 8-Rib Aluminum & Fiberglass",
      handle: "Matte Black Soft-Touch with Laser-Etched Logo",
      branding: "2-Panel Silk Screen + Custom Woven Band",
    },
    highlight: "100% Pantone color accuracy with zero feathering",
    deliveryTime: "18 Days",
  },
  {
    id: "PROJ-02",
    client: "The Oberoi Grand Residences",
    category: "hospitality",
    categoryLabel: "Luxury Hospitality",
    umbrellaType: "Classic 27\" Gentleman's Walking Umbrella",
    quantity: "1,500 Units",
    description: "Heritage luxury walking umbrellas crafted with forest green high-density pongee, genuine solid walnut curved handles, and discreet gold foil crest stamping.",
    image: "/images/products/categories/folding-umbrellas/duo.jpg",
    specs: {
      canopy: "Heavyweight 230T Pongee with Water-Bead Finish",
      frame: "14mm Hardened Steel Shaft with Brass Hardware",
      handle: "Hand-Turned Natural Walnut Curved Hook",
      branding: "Discreet Metallic Gold Crest on 2 Opposite Panels",
    },
    highlight: "Hand-turned natural wood with custom brass ferrule",
    deliveryTime: "22 Days",
  },
  {
    id: "PROJ-03",
    client: "Scuderia Motorsports Club",
    category: "automotive",
    categoryLabel: "Automotive & Golf",
    umbrellaType: "30\" Double-Canopy Aerodynamic Golf",
    quantity: "3,000 Units",
    description: "Pro-circuit wind-tunnel tested golf umbrellas featuring dual-layer vortex canopy vents, high-visibility reflective border tape, and anti-slip rubberized sport grip.",
    image: "/images/products/categories/golf-umbrellas/duo.jpg",
    specs: {
      canopy: "Vented Double Canopy with UPF 50+ UV Barrier",
      frame: "Flexible Heavy-Duty Fiberglass 120 km/h Ribs",
      handle: "Textured Ergonomic Sport Grip with Push Deployment",
      branding: "4-Panel Hi-Contrast Digital Print + 3M Reflective Rim",
    },
    highlight: "Certified to withstand 120 km/h severe squalls",
    deliveryTime: "20 Days",
  },
  {
    id: "PROJ-04",
    client: "Nordic Horizon Lifestyle Store",
    category: "retail",
    categoryLabel: "Fashion & Retail",
    umbrellaType: "Ultra-Lightweight 5-Fold Pocket Umbrella",
    quantity: "5,000 Units",
    description: "Minimalist pastel capsule collection created for premium lifestyle retail, packaged in custom cylinder craft boxes with scannable retail barcodes.",
    image: "/images/products/categories/travel-umbrellas/duo.jpg",
    specs: {
      canopy: "Ultra-Thin 190T Pongee with Water-Repellent Layer",
      frame: "6-Rib Aircraft Grade Aluminum Alloy (190g)",
      handle: "Flat Compact Matte ABS with Color-Matched Lanyard",
      branding: "Single-Panel Monogram + Custom Woven Label Tag",
    },
    highlight: "Featherweight 190g profile with retail-ready packaging",
    deliveryTime: "25 Days",
  },
  {
    id: "PROJ-05",
    client: "Zenith Private Wealth Advisors",
    category: "tech",
    categoryLabel: "Tech & Corporate",
    umbrellaType: "Titanium Series 23\" Auto Deploy",
    quantity: "1,200 Units",
    description: "Ultra-sleek executive umbrella presented in magnetic presentation boxes with silver-foil embossing for private banking ultra-HNI clientele.",
    image: "/images/products/categories/automatic-umbrellas/duo.jpg",
    specs: {
      canopy: "Black Diamond Weave with Titanium Underside",
      frame: "Kinetic 0.3s Open/Close Alloy Mechanism",
      handle: "Brushed Aluminum Trim with Diamond Knurling",
      branding: "Engraved Aluminum Handle Ring + Embossed Gift Box",
    },
    highlight: "Whisper-quiet 0.3s kinetic push-button deployment",
    deliveryTime: "15 Days",
  },
  {
    id: "PROJ-06",
    client: "AeroVanguard Logistics Group",
    category: "automotive",
    categoryLabel: "Automotive & Golf",
    umbrellaType: "Heavy-Duty StormDefier 120",
    quantity: "4,000 Units",
    description: "Industrial-grade field umbrellas deployed across nationwide airport terminals and ground transport fleets with all-weather durability.",
    image: "/images/products/categories/windproof-umbrellas/duo.jpg",
    specs: {
      canopy: "300D Ripstop Polyester with UV Block Coating",
      frame: "Double Reinforced Solid Core Fiberglass",
      handle: "High-Density Ribbed Polyurethane Grip",
      branding: "High-Visibility Fluorescent Screen Print on 4 Panels",
    },
    highlight: "Zero invert failure guarantee in commercial service",
    deliveryTime: "24 Days",
  },
];

export const CUSTOM_TESTIMONIALS: CustomTestimonial[] = [
  {
    id: "TEST-01",
    name: "Rajiv Singhania",
    role: "Chief Procurement Officer",
    company: "Falcon Technologies Global",
    location: "Bengaluru, Karnataka",
    avatarText: "RS",
    rating: 5,
    projectType: "Executive 3-Fold Auto Umbrellas",
    volume: "3,500 Units Delivered",
    review:
      "We ordered 3,500 custom umbrellas for our international annual summit in Goa. Jyoti's team matched our strict Pantone 293C blue with 100% precision. The kinetic 0.3-second automatic open/close mechanism felt remarkably solid, and not a single unit had defects. They delivered 4 days ahead of deadline.",
    verified: true,
  },
  {
    id: "TEST-02",
    name: "Ananya Deshmukh",
    role: "Head of Guest Amenities & Brand",
    company: "The Heritage Palace & Resorts",
    location: "Udaipur, Rajasthan",
    avatarText: "AD",
    rating: 5,
    projectType: "Classic Walking Umbrellas with Walnut Handle",
    volume: "2,000 Units Delivered",
    review:
      "Our luxury properties require guest umbrellas that look aristocratic yet survive relentless monsoon squalls. The natural walnut handles with our gold royal crest turned out stunning. Guests frequently ask where they can buy them at our hotel boutique. Truly unmatched craftsmanship.",
    verified: true,
  },
  {
    id: "TEST-03",
    name: "Vikramaditya Roy",
    role: "VP Marketing & Sponsorships",
    company: "Apex Horizon Automotive",
    location: "Gurugram, NCR",
    avatarText: "VR",
    rating: 5,
    projectType: "30\" Double-Canopy Golf Umbrellas",
    volume: "4,200 Units Delivered",
    review:
      "For our corporate golf invitational, we needed umbrellas that match German automotive engineering standards. The dual-canopy wind-venting system handled 80 km/h gusts on the course with ease. The branding was crisp, high-contrast, and fade-resistant. Jyoti is now our exclusive corporate partner.",
    verified: true,
  },
  {
    id: "TEST-04",
    name: "Meera Kulkarni",
    role: "Senior Merchandising Director",
    company: "Urban Living Retail Chains",
    location: "Mumbai, Maharashtra",
    avatarText: "MK",
    rating: 5,
    projectType: "Custom Retail Pocket Umbrella Capsule",
    volume: "15,000 Units Delivered",
    review:
      "Working with Jyoti directly as an OEM manufacturer reduced our procurement cost by 28% compared to intermediaries. Their QA protocols are rigorous — every carton came pre-barcoded and palletized according to our central warehouse SOPs. Zero customer returns during the entire season.",
    verified: true,
  },
];

export const CUSTOMIZATION_OPTIONS_LIST = [
  {
    id: "canopy-fabric",
    title: "Canopy Fabrics & UV Coatings",
    category: "Materials",
    description: "Engineered high-density textiles tailored for storm shedding, sun deflecting, and sustainable corporate mandates.",
    options: [
      { name: "210T High-Density Pongee", desc: "Silky tight weave, ultra-fast water beading, wrinkle resistant" },
      { name: "Nano-Teflon Hydrophobic", desc: "Repels oil, dirt, and heavy deluge; dries in seconds with a single shake" },
      { name: "UPF 50+ Titanium Silver", desc: "Reflects 99.2% of harmful UVA/UVB rays with thermal heat-shielding" },
      { name: "RPET Eco-Friendly Fabric", desc: "100% recycled PET plastic bottles with certified GRS traceability" },
    ],
  },
  {
    id: "logo-branding",
    title: "Logo Printing & Artwork Methods",
    category: "Branding",
    description: "State-of-the-art print technologies guaranteeing razor-sharp brand reproduction and weather resistance.",
    options: [
      { name: "High-Precision Silk Screen", desc: "Crisp vector reproduction with opaque ink layers for high durability" },
      { name: "Dye-Sublimation Full Canopy", desc: "Photographic full-color seamless prints spanning across all 8 panels" },
      { name: "3M Reflective Safety Ink", desc: "High-visibility reflective print visible up to 200m in nighttime rain" },
      { name: "Embossed Rubber Badge / Tag", desc: "Custom 3D molded silicone tag sewn onto canopy hem or tie strap" },
    ],
  },
  {
    id: "handles",
    title: "Bespoke Handles & Grips",
    category: "Ergonomics",
    description: "Tactile materials tailored for executive elegance, sport grip comfort, or rugged field durability.",
    options: [
      { name: "Solid Natural Walnut Wood", desc: "Hand-finished organic wood grain with optional laser crest engraving" },
      { name: "Soft-Touch Matte Rubber", desc: "Silky velvety texture with anti-slip grip even in downpours" },
      { name: "Anodized Aerospace Aluminum", desc: "Precision CNC milled metal handle with diamond knurled collar" },
      { name: "Hand-Stitched Leatherette", desc: "Luxury automotive-style stitched wrap with polished metallic accents" },
    ],
  },
  {
    id: "frame-specs",
    title: "Frame Architecture & Hardware",
    category: "Engineering",
    description: "Robust skeletal structures certified in wind tunnel simulations to prevent inversion and frame snapping.",
    options: [
      { name: "3-Fold Compact Pocket (21\")", desc: "Travel-ready 28cm closed profile, auto open/close kinetic button" },
      { name: "Executive Automatic Fold (23\")", desc: "Generous 105cm canopy diameter, balanced weight, quick deploy" },
      { name: "Double-Canopy Pro Golf (30\")", desc: "135cm coverage, vortex wind-release vents, solid fiberglass shaft" },
      { name: "Classic Gentleman's Walking (27\")", desc: "Timeless full-length canopy, hardened steel shaft, brass ferrule" },
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Specification & Creative Brief",
    desc: "Share your desired umbrella style, estimated quantity, brand color codes (Pantone), and logo vector files.",
    time: "Day 1",
  },
  {
    step: "02",
    title: "3D Virtual Mockup & Proofing",
    desc: "Our industrial design team generates a 3D digital simulation showing exact logo placement and color harmony.",
    time: "Within 24 Hours",
  },
  {
    step: "03",
    title: "Physical Golden Sample",
    desc: "A fully finished, functional prototype is crafted and dispatched to your office for executive physical inspection.",
    time: "5 - 7 Business Days",
  },
  {
    step: "04",
    title: "Automated Mass Production",
    desc: "Precision canopy laser-cutting, high-tension stitching, frame assembly, and UV/waterproofing immersion.",
    time: "12 - 18 Days",
  },
  {
    step: "05",
    title: "Multi-Point QC & Dispatch",
    desc: "100% wind-tunnel batch stress test, individual barcode packaging, and insured logistics right to your doorstep.",
    time: "Insured Pan-India",
  },
];
