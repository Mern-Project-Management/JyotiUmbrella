export interface CustomizationStage {
  id: string;
  step: string;
  title: string;
  category: string;
  description: string;
  technicalSpecs: { label: string; value: string }[];
  options?: {
    id: string;
    label: string;
    value: string;
    hex?: string;
    sublabel?: string;
  }[];
}

export interface BusinessSegment {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  subcategories: string[];
  description: string;
  recommendedModel: string;
  moq: string;
  turnaround: string;
  highlightTag: string;
  accentColor: string;
}

export interface ProductionStep {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  duration: string;
  deliverable: string;
  keyPoints: string[];
}

export const HERO_FLOATING_LABELS = [
  {
    id: "branding",
    title: "CUSTOM BRANDING",
    subtitle: "Precision Screen & Sublimation Printing",
    anchor: "top-right",
    position3D: { x: 0.85, y: 0.55, z: 0.2 },
    offset: { x: 120, y: -60 },
  },
  {
    id: "materials",
    title: "PREMIUM MATERIALS",
    subtitle: "190T Pongee • Teflon™ Coating • UV50+",
    anchor: "top-left",
    position3D: { x: -0.85, y: 0.45, z: -0.1 },
    offset: { x: -140, y: -40 },
  },
  {
    id: "production",
    title: "BULK PRODUCTION",
    subtitle: "50,000+ Monthly Capacity • ISO 9001",
    anchor: "bottom-left",
    position3D: { x: -0.7, y: -0.4, z: 0.3 },
    offset: { x: -130, y: 50 },
  },
  {
    id: "solutions",
    title: "CORPORATE SOLUTIONS",
    subtitle: "Bespoke Gifting, Retail & Event Fleets",
    anchor: "bottom-right",
    position3D: { x: 0.75, y: -0.5, z: -0.2 },
    offset: { x: 130, y: 50 },
  },
];

export const CUSTOMIZATION_STAGES: CustomizationStage[] = [
  {
    id: "fabric",
    step: "STAGE 01",
    category: "FABRIC & CANOPY",
    title: "Engineering The Shield",
    description:
      "Choose materials and finishes suited to your application, environment and brand requirements. Every weave is calibrated for superior water beading, wind deflection, and UV defense.",
    technicalSpecs: [
      { label: "Weave Density", value: "190T / 210T High-Density Pongee" },
      { label: "Surface Treatment", value: "Hydrophobic Teflon™ EcoElite Coating" },
      { label: "UV Protection Factor", value: "UPF 50+ Certified Sun Defense" },
      { label: "Windproof Rating", value: "Tested up to 60 km/h in aerodynamic tunnels" },
    ],
    options: [
      { id: "pongee", label: "Classic Pongee", value: "Matte silk-touch finish, zero water retention", sublabel: "Best for Corporate Gifting" },
      { id: "teflon", label: "Teflon™ Shield", value: "Nano-level water and dirt repelling barrier", sublabel: "Best for Heavy Weather" },
      { id: "rpet", label: "Eco RPET", value: "100% recycled PET ocean-bound plastic yarn", sublabel: "Sustainability Focused" },
      { id: "silver", label: "UV Silver Lining", value: "Reflective underside for tropical sun protection", sublabel: "Dual Sun & Rain Protection" },
    ],
  },
  {
    id: "color",
    step: "STAGE 02",
    category: "COLOR SYSTEM",
    title: "Brand-Aligned Palette",
    description:
      "Create an umbrella that reflects your brand identity with carefully selected colors and finishes. We offer exact Pantone Matching System (PMS) color dyeing to ensure zero discrepancy.",
    technicalSpecs: [
      { label: "Color Matching", value: "Pantone (PMS) & CMYK Lab Precision" },
      { label: "Dyeing Process", value: "Azo-Free Environment-Safe Vat Dyeing" },
      { label: "Color Fastness", value: "Grade 4-5 UV Lightfastness Guarantee" },
      { label: "Panel Configurations", value: "Monochrome, Alternating, Dual-Canopy" },
    ],
    options: [
      { id: "charcoal", label: "Executive Charcoal", value: "Deep matte black with graphite sheen", hex: "#121214", sublabel: "Pantone 426 C" },
      { id: "navy", label: "Corporate Royal Navy", value: "Sophisticated deep ocean blue", hex: "#0b1b36", sublabel: "Pantone 296 C" },
      { id: "racing-green", label: "Heritage Racing Green", value: "Understated prestige dark green", hex: "#132f22", sublabel: "Pantone 3435 C" },
      { id: "burgundy", label: "Bordeaux Burgundy", value: "Rich luxury wine crimson", hex: "#42131f", sublabel: "Pantone 504 C" },
      { id: "slate", label: "Architectural Slate", value: "Modern neutral medium grey", hex: "#3b4554", sublabel: "Pantone Cool Gray 10 C" },
      { id: "crimson", label: "Jyoti Crimson", value: "Vibrant high-visibility statement magenta", hex: "#ed2690", sublabel: "Pantone Process Magenta" },
    ],
  },
  {
    id: "branding",
    step: "STAGE 03",
    category: "BRAND IDENTIFICATION",
    title: "Precision Brand Application",
    description:
      "Add your logo, artwork or corporate identity across selected umbrella panels. From subtle monochromatic placement to full 360° photographic sublimation, we engineer exact brand visibility.",
    technicalSpecs: [
      { label: "Printing Techniques", value: "High-precision Silk Screen, Heat Transfer & CMYK Sublimation" },
      { label: "Placement Layouts", value: "1-Panel Subtle, 2-Panel Opposite, 4-Panel Quad, 8-Panel All-Over" },
      { label: "Hardware Branding", value: "Laser-engraved runner rings, ferrule caps, and handle coins" },
      { label: "Woven Tags", value: "Bespoke jacquard side-seam labels and tie-wrap embroidery" },
    ],
    options: [
      { id: "minimal-1", label: "Discreet Single Panel", value: "Understated executive insignia on one panel", sublabel: "Understated Luxury" },
      { id: "dual-2", label: "Dual Opposite Panels", value: "Balanced 360° visibility for events and hospitality", sublabel: "Most Popular B2B" },
      { id: "quad-4", label: "Quad Panel Placement", value: "Alternating brand identity and tagline display", sublabel: "High Impact" },
      { id: "allover", label: "All-Over Sublimation", value: "Full-bleed artistic canopy or interior sky print", sublabel: "Creative Campaigns" },
    ],
  },
  {
    id: "components",
    step: "STAGE 04",
    category: "FRAMEWORK & HANDLE",
    title: "Structural Engineering",
    description:
      "Select handles, frames and components according to your functional and design requirements. Reinforced fiberglass ribs paired with hardened shafts guarantee decades of wind resistance.",
    technicalSpecs: [
      { label: "Frame Backbone", value: "Black Electroplated Steel & High-Flex Fiberglass Ribs" },
      { label: "Opening Mechanism", value: "Smooth Auto-Open / Auto-Close Stainless Spring" },
      { label: "Handle Ergonomics", value: "Hand-turned Hardwood, Matte Soft-Touch or Anodized Metal" },
      { label: "Safety Runner", value: "Pinch-free smooth sliding runner with brass rivets" },
    ],
    options: [
      { id: "walnut", label: "Hardwood Walnut Handle", value: "Handcrafted natural wood with laser monogram", sublabel: "Prestige / VIP Gifting" },
      { id: "matte-soft", label: "Soft-Touch Ergonomic Grip", value: "Silky matte rubberized grip with wrist cord", sublabel: "Modern Professional" },
      { id: "brushed-metal", label: "Brushed Gunmetal Trim", value: "Anodized aluminum ring with knurled grip", sublabel: "Industrial High-End" },
      { id: "leather", label: "Stitched Vegan Leather", value: "Contoured crook handle with contrast stitching", sublabel: "Classic Heritage" },
    ],
  },
  {
    id: "packaging",
    step: "STAGE 05",
    category: "PACKAGING & UNBOXING",
    title: "The Executive Unboxing",
    description:
      "Complete your corporate solution with customized packaging and presentation options. Deliver an unmistakable unboxing impression for employees, clients, and VIP guests.",
    technicalSpecs: [
      { label: "Structure Options", value: "Rigid Cylindrical Tube, Magnetic Clamshell Box, Fabric Sleeve" },
      { label: "Finishing Touches", value: "Gold/Silver Foil Stamping, Spot UV, Soft-Touch Lamination" },
      { label: "Sleeve Matching", value: "Waterproof fabric sleeve matching umbrella canopy" },
      { label: "Personalization", value: "Individual recipient name embossing available" },
    ],
    options: [
      { id: "matte-box", label: "Luxury Gift Box", value: "Rigid matte black box with hot-stamped metallic foil", sublabel: "Executive Presentation" },
      { id: "cylinder-tube", label: "Rigid Cylinder Tube", value: "Architectural kraft tube with embossed metal caps", sublabel: "Sleek Modern Feel" },
      { id: "tailored-sleeve", label: "Branded Fabric Sleeve", value: "Canopy-matched slipcase with shoulder strap", sublabel: "Travel & Everyday" },
      { id: "custom-bundle", label: "VIP Welcome Kit Bundle", value: "Paired with leather luggage tag & certificate of origin", sublabel: "Premium Corporate Gifting" },
    ],
  },
];

export const BUSINESS_SEGMENTS: BusinessSegment[] = [
  {
    id: "hospitality",
    number: "01",
    name: "HOSPITALITY",
    subtitle: "Hotels, Luxury Resorts, Restaurants & Concierges",
    subcategories: ["5-Star Luxury Hotels", "Island Resorts", "Fine Dining Restaurants", "Valet & Concierge Fleets"],
    description:
      "Elevate guest arrivals and poolside comfort with high-wind hospitality canopies. Built with corrosion-resistant brass hardware and branded handle collars that embody five-star excellence.",
    recommendedModel: "Jyoti Royal Concierge 30\" Windproof Golf Umbrella",
    moq: "100 Units",
    turnaround: "12-15 Working Days",
    highlightTag: "Corrosion Proof & Wind Tested",
    accentColor: "#f59e0b",
  },
  {
    id: "corporate",
    number: "02",
    name: "CORPORATE",
    subtitle: "Executive Gifting, Employee Milestone Kits & Brand Programs",
    subcategories: ["Corporate Gifting", "Employee Welcome Kits", "Leadership Milestone Awards", "Investor Summits"],
    description:
      "A gift that associates carry with pride. Elegant, lightweight auto-open umbrellas packed in custom presentation boxes, creating long-term brand equity with every rainy commute.",
    recommendedModel: "Jyoti Executive Auto-Fold 3-Section Umbrella",
    moq: "50 Units",
    turnaround: "7-10 Working Days",
    highlightTag: "Luxury Unboxing Experience",
    accentColor: "#3b82f6",
  },
  {
    id: "events",
    number: "03",
    name: "EVENTS",
    subtitle: "Weddings, International Summits, Sports Tournaments & Galas",
    subcategories: ["Destination Weddings", "Global Conferences", "PGA & Golf Tournaments", "Outdoor Brand Galas"],
    description:
      "Transform unpredictable weather into a signature visual spectacle. Harmonize umbrellas with wedding palettes or sponsor branding for striking photography and attendee gratitude.",
    recommendedModel: "Jyoti Dual-Tone Event Shield Umbrella",
    moq: "100 Units",
    turnaround: "10 Working Days",
    highlightTag: "Photogenic & Color Matched",
    accentColor: "#ec4899",
  },
  {
    id: "retail",
    number: "04",
    name: "RETAIL",
    subtitle: "Private Label Collections, Fashion Boutiques & Merchandising",
    subcategories: ["Fashion Brand Lines", "Museum Gift Shops", "Automotive Accessory Ranges", "Bespoke Merchandise"],
    description:
      "Turn rainwear into high-margin lifestyle collections. We manufacture white-label and private-label umbrellas complete with retail barcodes, custom hangtags, and branded hardware.",
    recommendedModel: "Jyoti Signature Handcrafted Wooden Crook Umbrella",
    moq: "250 Units",
    turnaround: "18-20 Working Days",
    highlightTag: "Full Private Label & Retail Ready",
    accentColor: "#10b981",
  },
  {
    id: "outdoor",
    number: "05",
    name: "OUTDOOR",
    subtitle: "Adventure Brands, Travel Fleets, Recreation & Resorts",
    subcategories: ["Adventure & Travel Brands", "Country Clubs & Golf Links", "Yacht & Sailing Clubs", "Nature Sanctuaries"],
    description:
      "Engineered for untamed elements. Double-vented wind release canopies and fiberglass storm-ribs that survive alpine gale winds and torrential coastal squalls without inverting.",
    recommendedModel: "Jyoti StormVent 64\" Double-Canopy Golf Umbrella",
    moq: "100 Units",
    turnaround: "14 Working Days",
    highlightTag: "Double-Vented Hurricane Proof",
    accentColor: "#06b6d4",
  },
  {
    id: "promotional",
    number: "06",
    name: "PROMOTIONAL",
    subtitle: "Marketing Activations, Brand Campaigns & National Giveaways",
    subcategories: ["National Brand Campaigns", "Bank & Insurance Promotions", "FMCG Roadshows", "Trade Show Activations"],
    description:
      "Maximum impressions per rupee spent. High-visibility branding on durable canopies that offer months of daily exposure across dense city streets and public transit hubs.",
    recommendedModel: "Jyoti CityFlex Auto-Open Straight Umbrella",
    moq: "500 Units",
    turnaround: "10-12 Working Days",
    highlightTag: "Highest Daily Impressions ROI",
    accentColor: "#a855f7",
  },
];

export const PRODUCTION_STEPS: ProductionStep[] = [
  {
    id: "discover",
    number: "01",
    title: "DISCOVER",
    tagline: "Brand Identity, Requirement Mapping & Fleet Scoping",
    description:
      "We begin by understanding your exact corporate objectives, target recipients, climate conditions, quantity tiers, and brand guidelines.",
    duration: "1 - 2 Days",
    deliverable: "Custom Specification Brief & Comprehensive Costing Matrix",
    keyPoints: [
      "Application context analysis (gifting, daily staff use, luxury valet)",
      "Form-factor recommendation (compact foldable vs full-size golf)",
      "Tiered quantity pricing & volume optimization",
    ],
  },
  {
    id: "customize",
    number: "02",
    title: "CUSTOMIZE",
    tagline: "Material Curation, Color Palette & 3D Digital Proofing",
    description:
      "Our design engineering team matches your exact Pantone colors and generates photorealistic 3D mockups illustrating logo placement, handle finishes, and packaging.",
    duration: "2 - 3 Days",
    deliverable: "Digital 3D Interactive Proof & Pantone Dye Dip Swatches",
    keyPoints: [
      "Exact Pantone Matching System (PMS) color dyeing",
      "Vector artwork placement optimization across canopy panels",
      "Custom hardware etching & presentation box artwork layout",
    ],
  },
  {
    id: "prototype",
    number: "03",
    title: "PROTOTYPE",
    tagline: "Physical Sample Fabrication & Rigorous Quality Validation",
    description:
      "A complete golden pre-production sample is handcrafted for your executive team's physical evaluation and hands-on sign-off.",
    duration: "3 - 5 Days",
    deliverable: "Physical Pre-Production Golden Sample Delivered To Your Office",
    keyPoints: [
      "Physical canopy fabric hand-feel and tension verification",
      "Logo print crispness and adhesion wash-testing",
      "Mechanical open/close cycle and latch smoothness check",
    ],
  },
  {
    id: "manufacture",
    number: "04",
    title: "MANUFACTURE",
    tagline: "Automated Laser Cutting, Master Stitching & Wind Tunnel QC",
    description:
      "Production scales in our state-of-the-art facility. Fabric is precision laser cut, stitched with reinforced bonded thread, and hand-mounted on electroplated frames.",
    duration: "7 - 12 Days",
    deliverable: "Mass Production with 100% Multi-Point Quality Assurance",
    keyPoints: [
      "High-precision laser triangular canopy cutting for exact tension",
      "8-point reinforced rib stitching with moisture-proof thread",
      "Individual unit deployment and wind-resistance stress testing",
    ],
  },
  {
    id: "deliver",
    number: "05",
    title: "DELIVER",
    tagline: "Executive Packaging, Barcoding & Pan-India/Global Dispatch",
    description:
      "Finished umbrellas are steam-ironed, packed into bespoke gift presentation sleeves, barcode-tagged, and dispatched via express logistics partners with live tracking.",
    duration: "2 - 4 Days",
    deliverable: "Doorstep Delivery with Certificate of Manufacturing Quality",
    keyPoints: [
      "Individual polybagging and luxury presentation sleeve packing",
      "Multi-city batch distribution directly to branch offices or venues",
      "Post-delivery manufacturing warranty and dedicated account support",
    ],
  },
];
