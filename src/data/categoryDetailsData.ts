export interface CategoryDetailInfo {
  slug: string;
  about: string;
  inDepthTitle: string;
  inDepthParagraphs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const CATEGORY_DETAILS: Record<string, CategoryDetailInfo> = {
  "compact-umbrellas": {
    slug: "compact-umbrellas",
    about:
      "Everyday carry 3-fold chassis, aircraft-grade 6061-T6 aluminum central shafts, and hydrophobic nanocoatings engineered for business commuters, executive briefcases, handbags, and travel luggage. Built to deliver instant storm protection without unnecessary bulk or weight.",
    inDepthTitle: "In-Depth Compact Umbrellas Description & Technical Guide",
    inDepthParagraphs: [
      "Jyoti Compact Umbrellas deliver industrial-grade storm deflection and all-weather resilience formulated for daily corporate commuters, outdoor travelers, and bulk institutional procurement. Every model is engineered with a high-tension 3-fold telescoping chassis that slips effortlessly into briefcases, laptop backpacks, and coat pockets without creating bulk.",
      "Our umbrella ribs combine high-purity 6061-T6 aircraft aluminum alloy with flexible fiberglass joint tips. In the event of severe turbulent downtown updrafts (tested up to 65 km/h in aerodynamic wind tunnels), the canopy flexes and safely inverts rather than snapping. A single tap of the closing runner restores the canopy to its factory tension with zero rib distortion.",
      "Canopy construction utilizes 210T high-density micro-weave pongee infused with authentic DuPont Teflon™ EcoElite hydrophobic nanotechnology. Rain droplets bead into spherical droplets and roll off effortlessly. A single shake dispels residual dampness, allowing you to store your umbrella safely inside your bag almost immediately.",
      "Additionally, all SolarShield™ models feature a multi-layer black vinyl interior barrier certified for UPF 50+ ultraviolet protection. This blocks 99.9% of harmful UVA/UVB rays and lowers ambient under-canopy temperatures by up to 5°C on scorching summer afternoons, making it a dual-use essential year-round.",
    ],
    faqs: [
      {
        question: "How can I request an official quote or bulk commercial pricing for Compact Umbrellas?",
        answer:
          "Click the 'Inquire' or 'Quote' button on any product card, or reach out to our commercial team via the contact form or phone at +91 80800 00000. We provide customized B2B quotation sheets with tiered bulk pricing within 24 hours.",
      },
      {
        question: "What is the folded size and weight of Jyoti Compact Umbrellas?",
        answer:
          "Our Compact models range between 18 cm and 26 cm in folded length with a diameter under 5 cm, and weigh between 175g and 240g. They effortlessly slip into briefcases, laptop bags, handbags, and car gloveboxes.",
      },
      {
        question: "How do compact frames withstand strong windstorms without snapping?",
        answer:
          "Jyoti Compact Umbrellas combine aircraft-grade 6061-T6 aluminum central shafts with flexible fiberglass rib tips. Under extreme gale gusts (tested up to 65 km/h), the ribs flex and safely invert rather than snapping, resetting instantly with zero structural fatigue.",
      },
      {
        question: "Are Jyoti Compact Umbrellas compliant with Indian and international quality standards?",
        answer:
          "Yes. All umbrella components adhere strictly to ISO 9001:2015 manufacturing protocols, ASTM wind-tunnel aerodynamic standards, and REACH eco-certified Teflon fabric coatings.",
      },
      {
        question: "Does the compact umbrella canopy fabric dry quickly after heavy rain?",
        answer:
          "Yes. We use premium 210T high-density micro-weave pongee infused with authentic Teflon™ EcoElite hydrophobic nanotechnology. Rain forms spherical beads and rolls off immediately; a single brisk shake prepares it for bag storage.",
      },
      {
        question: "Can we order customized compact umbrellas with corporate logos and Pantone colors?",
        answer:
          "Yes. We specialize in bespoke corporate umbrellas with high-definition silk-screen printing, full-bleed digital transfers, Pantone fabric matching, customized handles, and premium gift box presentation.",
      },
    ],
  },
  "automatic-umbrellas": {
    slug: "automatic-umbrellas",
    about:
      "Instant kinetic deployment umbrellas featuring precision high-tension spring mechanics for 0.3s one-touch open and anti-rebound closure. Engineered for seamless vehicle entry and exit in torrential monsoon downpours.",
    inDepthTitle: "In-Depth Automatic Umbrellas Description & Technical Guide",
    inDepthParagraphs: [
      "Jyoti Automatic Umbrellas represent the pinnacle of kinetic convenience and rapid-response weather protection. Engineered with tempered carbon-steel deployment springs, a single thumb click opens the full canopy in 0.3 seconds, providing instant overhead shelter when exiting vehicles or building entryways in driving rains.",
      "Safety is paramount in our kinetic mechanisms. Standard automatic umbrellas pose snap-back risks when closing the central shaft; Jyoti Automatic models integrate a patented multi-point step-lock ratchet that prevents rebound accidents. You can safely compress the shaft incrementally without fear of recoil.",
      "The architectural frame pairs hardened electroplated steel ribs with flexible composite tips, resisting sudden wind shear up to 70 km/h. Double-bonded anchor seams secure the canopy to prevent rib detachment during repeated automatic deployment cycles.",
      "Every canopy is woven from hydrophobic 210T pongee treated with DuPont Teflon™ EcoElite coating. Water droplets bounce off like mercury, ensuring the umbrella can be closed and stowed in briefcases with minimal moisture transfer.",
    ],
    faqs: [
      {
        question: "How does the automatic open and close mechanism work?",
        answer:
          "A single press of the handle button activates the kinetic spring to deploy the canopy. A second press instantly collapses the canopy ribs, allowing effortless single-handed operation while carrying luggage or closing car doors.",
      },
      {
        question: "What prevents the central shaft from springing open when closing?",
        answer:
          "Our engineered anti-rebound ratchet brake locks the central telescopic shaft at each stage of compression, preventing sudden accidental spring recoil.",
      },
      {
        question: "How many open/close cycles are Jyoti Automatic Umbrellas tested for?",
        answer:
          "Every batch undergoes automated fatigue testing exceeding 1,200 continuous deployment cycles to guarantee dependable daily performance over years of use.",
      },
      {
        question: "Can automatic umbrellas withstand strong city wind gusts?",
        answer:
          "Yes. The dual-flex composite fiberglass tips absorb turbulent air currents. If subjected to extreme gusts, the ribs invert safely without permanent distortion.",
      },
      {
        question: "Can we order automatic umbrellas with corporate branding?",
        answer:
          "Yes. We provide silk-screen logo printing, engraved metallic handle buttons, customized umbrella sleeves, and premium packaging for corporate orders.",
      },
      {
        question: "What maintenance is recommended for automatic mechanisms?",
        answer:
          "Always shake off excess water and allow the canopy to air dry open before securing the strap. Avoid manually pulling the canopy open with your hands; always use the push button.",
      },
    ],
  },
  "folding-umbrellas": {
    slug: "folding-umbrellas",
    about:
      "Heavy-duty multi-section folding umbrellas built with multi-segment spines, flexible fiberglass joints, and water-repellent pongee fabric. The commuter's dependable daily workhorse for city monsoon travel.",
    inDepthTitle: "In-Depth Folding Umbrellas Description & Technical Guide",
    inDepthParagraphs: [
      "Jyoti Folding Umbrellas balance robust structural durability with convenient portability. Designed for daily metro, bus, and pedestrian commuters, each umbrella features multi-segment hardened aluminum ribs engineered to resist heavy wear and frequent unfolding.",
      "Unlike fragile consumer umbrellas, our folding chassis incorporates flexible fiberglass joint pins that absorb turbulent gusts and downtown wind tunnels without fatigue or metal snapping.",
      "The canopy is tailored from high-density 210T micro-weave pongee treated with water-shedding hydrophobic finishes, ensuring zero water soaking even during prolonged monsoon downpours.",
      "Ergonomic molded handles provide a comfortable, secure grip in cold and wet weather, complete with a woven wrist lanyard and matching protective slip pouch.",
    ],
    faqs: [
      {
        question: "What is the difference between 2-Fold and 3-Fold folding umbrellas?",
        answer:
          "2-Fold models offer a slightly larger, stiffer canopy arc similar to classic stick umbrellas, while 3-Fold models compress into a shorter profile for effortless bag storage.",
      },
      {
        question: "How durable are the rib hinges during daily use?",
        answer:
          "Our folding hinges are reinforced with solid brass rivets and flexible fiberglass joints, laboratory-tested to withstand over 1,000 manual folding cycles.",
      },
      {
        question: "Is the canopy 100% waterproof?",
        answer:
          "Yes. We use premium 210T pongee fabric with double-coated water repellent treatment to prevent leakage even during relentless monsoon rains.",
      },
      {
        question: "Are folding umbrellas suitable for corporate gifting?",
        answer:
          "Yes. Folding umbrellas are among our top-selling corporate promotional gifts due to their practical everyday utility and large printable panel area.",
      },
      {
        question: "What warranty is provided on folding umbrellas?",
        answer:
          "We offer a comprehensive manufacturing defect warranty covering frame joints, fabric stitching, and runner mechanics.",
      },
      {
        question: "How should I clean and dry my folding umbrella?",
        answer:
          "Rinse gently with clear water if exposed to muddy street spray, and leave the canopy open to dry naturally before folding.",
      },
    ],
  },
  "golf-umbrellas": {
    slug: "golf-umbrellas",
    about:
      "Expansive 155cm double-canopy tournament umbrellas engineered with aerodynamic pressure relief vents, non-conductive fiberglass shafts, and storm defiance for outdoor golf courses and executive hospitality.",
    inDepthTitle: "In-Depth Golf Umbrellas Description & Technical Guide",
    inDepthParagraphs: [
      "Jyoti Golf Umbrellas deliver unmatched weather shelter across expansive 150cm to 160cm canopy spans. Engineered specifically for professional golf courses, outdoor sports events, luxury resorts, and high-end VIP chauffeured services.",
      "The defining innovation is our patented dual-canopy aerodynamic pressure bypass system. High-velocity gale winds pass through the overlapping vent slits without inverting the umbrella or straining the user's wrist, while rain is completely repelled.",
      "Safety is vital in open outdoor environments. The entire frame—including the central shaft, stretchers, and ribs—is constructed from 100% non-conductive, ultra-stiff composite fiberglass to significantly reduce lightning risk on open fairways.",
      "The textured ergonomic EVA foam sports grip fits comfortably in hand and slides seamlessly into all standard golf bag umbrella holders and golf cart mounts.",
    ],
    faqs: [
      {
        question: "How large is the coverage of a Jyoti Golf Umbrella?",
        answer:
          "With an open canopy arc span of 155cm (approx 60 inches), it comfortably provides complete, dry shelter for two to three adults simultaneously.",
      },
      {
        question: "How does the vented double canopy prevent inversion?",
        answer:
          "Strong wind gusts enter the lower canopy and vent out harmlessly through the overlapping upper slits, equalizing air pressure while keeping rain strictly outside.",
      },
      {
        question: "Does the fiberglass frame protect against lightning?",
        answer:
          "Yes. The non-conductive fiberglass shaft and ribs do not conduct electricity, making them much safer than steel-shaft umbrellas on open outdoor grounds.",
      },
      {
        question: "Will the umbrella fit into standard golf carts and bags?",
        answer:
          "Yes. The handle diameter and overall stick length are precision-dimensioned to fit all standard golf cart umbrella brackets and golf caddy bags.",
      },
      {
        question: "Can golf clubs and tournament sponsors print custom logos?",
        answer:
          "Yes. We specialize in tournament branding with multi-color panel screen printing, custom color-blocked panels, and printed handle caps.",
      },
      {
        question: "What fabric is used on the golf umbrella canopy?",
        answer:
          "We use extra-durable 210T heavy-duty pongee with UV 50+ silver/vinyl coating and DuPont Teflon water-shedding treatment.",
      },
    ],
  },
  "windproof-umbrellas": {
    slug: "windproof-umbrellas",
    about:
      "Gale-tunnel certified storm umbrellas featuring inverted-flex rib architectures tested to withstand 120 km/h wind shear. Engineered for coastal monsoons and high-altitude mountain winds.",
    inDepthTitle: "In-Depth Windproof Umbrellas Description & Technical Guide",
    inDepthParagraphs: [
      "Jyoti Windproof Umbrellas are constructed for extreme weather frontiers where ordinary umbrellas collapse within seconds. Tested in certified aerodynamic wind tunnels, our frames withstand head-on gusts exceeding 100 to 120 km/h.",
      "Our proprietary Inverted-Flex architecture utilizes titanium-memory alloy rib joints and high-tensile fiberglass tips. When extreme gusts strike, the ribs flex safely into an inverted curve rather than fracturing, snapping back into shape with zero damage.",
      "The canopy is double-stitched with bonded industrial nylon thread at all tension points. Hydrophobic Teflon coatings ensure that moisture glides off rapidly without weighing down the canopy.",
      "Equipped with tactical knurled grips and reinforced center shafts, Jyoti Windproof models provide dependable shelter for airport ground personnel, maritime facilities, and exposed city centers.",
    ],
    faqs: [
      {
        question: "What wind speed are Jyoti Windproof Umbrellas tested against?",
        answer:
          "Our windproof models are laboratory wind-tunnel certified to withstand sustained winds and gusts up to 100–120 km/h (Beaufort Scale 10–11).",
      },
      {
        question: "What happens if the canopy inverts in a massive storm gust?",
        answer:
          "The memory-flex fiberglass ribs allow safe inversion without snapping. Simply point the umbrella into the wind or pull the runner down to reset it instantly.",
      },
      {
        question: "Are the metal components corrosion-resistant?",
        answer:
          "Yes. All shafts, springs, and joints undergo electroplated anti-rust salt-spray testing to ensure decades of rust-free reliability even in salty coastal air.",
      },
      {
        question: "Is this umbrella heavier than normal models?",
        answer:
          "Despite its reinforced heavy-duty frame, the use of aerospace aluminum and composite fiberglass keeps the weight under 450g.",
      },
      {
        question: "Can we order windproof umbrellas for industrial workforces?",
        answer:
          "Yes. Many infrastructure firms, shipping ports, and security contractors equip their outdoor personnel with customized Jyoti Windproof umbrellas.",
      },
      {
        question: "What warranty coverage is included?",
        answer:
          "We offer an industry-leading structural warranty against rib breakage and mechanism malfunction under normal wind use.",
      },
    ],
  },
  "travel-umbrellas": {
    slug: "travel-umbrellas",
    about:
      "Ultra-packable travel umbrellas with TSA-compliant dimensions, quick-drying nano coatings, and protective zippered hardcases designed for international transit and carry-on luggage.",
    inDepthTitle: "In-Depth Travel Umbrellas Description & Technical Guide",
    inDepthParagraphs: [
      "Engineered for globetrotters, business travelers, and adventurers, Jyoti Travel Umbrellas deliver maximum packability without sacrificing canopy coverage. Compact dimensions easily satisfy international airline carry-on regulations.",
      "Crafted with ultralight aviation aluminum and composite carbon ribs, each umbrella weighs as little as 175g to 220g. You will barely notice it inside your backpack, briefcase, or cabin luggage.",
      "Canopies are woven from ultra-dense 50D micro-pongee infused with Teflon™ EcoElite nanotechnology. Moisture rolls off like beads of mercury, allowing the umbrella to dry almost immediately before being zipped into its waterproof hardcase.",
      "Built-in UPF 50+ sun protection blocks 99.9% of harmful ultraviolet rays, keeping you shielded whether trekking through humid tropical rainstorms or sunny European streets.",
    ],
    faqs: [
      {
        question: "Is this umbrella allowed in airline carry-on baggage?",
        answer:
          "Yes. All Jyoti Travel Umbrellas strictly meet TSA, DGCA, and international airline hand-luggage size and safety standards.",
      },
      {
        question: "Does it come with a protective travel case?",
        answer:
          "Yes, our travel models include a tailored zippered EVA waterproof hardcase or slimline ripstop sleeve to protect your belongings from residual dampness.",
      },
      {
        question: "How compact is the umbrella when fully folded?",
        answer:
          "When collapsed, our travel models measure between 18 cm and 22 cm, making them small enough to slip into any bag pocket or purse.",
      },
      {
        question: "Does the fabric provide sun and heat protection?",
        answer:
          "Yes. The certified UPF 50+ coating blocks 99.9% of UVA/UVB rays and lowers ambient under-canopy temperature by up to 5°C.",
      },
      {
        question: "Can travel agencies or airlines order branded models?",
        answer:
          "Yes. We frequently supply customized travel umbrellas with logo printing and custom travel cases for tour operators, airlines, and luxury resorts.",
      },
      {
        question: "How does the umbrella handle sudden airport tarmac winds?",
        answer:
          "Flexible fiberglass rib tips provide dynamic shock absorption against sudden tarmac wind shear, preventing frame damage.",
      },
    ],
  },
  "premium-umbrellas": {
    slug: "premium-umbrellas",
    about:
      "Bespoke luxury umbrellas featuring solid hand-turned chestnut wood handles, 24-karat gold-plated ferrule rings, and custom woven silk-finish canopies for executive gifting and sartorial distinction.",
    inDepthTitle: "In-Depth Premium Umbrellas Description & Technical Guide",
    inDepthParagraphs: [
      "Jyoti Premium Umbrellas represent the summit of bespoke umbrella craftsmanship. Handcrafted by master artisans with decades of experience, every piece reflects timeless sartorial refinement and engineering precision.",
      "Handles are individually hand-turned from sustainably sourced Canadian maple, Italian chestnut, and polished cherry wood. Polished brass and 24-karat gold-plated ferrule rings accentuate the heirloom-quality presentation.",
      "The canopy is woven from rich, jacquard-finish 210T micro-silk pongee that drapes with an elegant tailored silhouette while offering complete water-repellent performance and UV protection.",
      "Packaged in presentation velvet pouches and foil-stamped luxury rigid boxes, our Premium collection is the preferred choice for CEO gifting, diplomatic delegations, and discerning gentlemen.",
    ],
    faqs: [
      {
        question: "What wood is used for the handcrafted handles?",
        answer:
          "We use solid hand-turned Canadian maple, natural Italian chestnut crook handles, and seasoned dark cherry wood, polished with natural oils.",
      },
      {
        question: "Can we personalize the umbrella with custom laser engraving?",
        answer:
          "Yes. We offer precision laser engraving on the wooden handle and personalized engraved metallic collar rings for individual names or corporate crests.",
      },
      {
        question: "What presentation packaging is provided?",
        answer:
          "Each Premium umbrella comes encased in a soft velvet drawstring pouch and a rigid gold-embossed presentation gift box.",
      },
      {
        question: "Are premium stick umbrellas strong enough for stormy weather?",
        answer:
          "Absolutely. Beneath the classic aesthetics lies an 8-rib hardened steel spine and reinforced stretchers engineered to withstand serious weather.",
      },
      {
        question: "What is the delivery time for custom engraved orders?",
        answer:
          "Custom engraved and bespoke gift orders are typically crafted and dispatched within 5–7 business days.",
      },
      {
        question: "How should natural wooden handles be cared for?",
        answer:
          "Wipe gently with a dry microfiber cloth after rain exposure. Occasional application of natural wood wax or mineral oil preserves the rich grain and luster.",
      },
    ],
  },
  "transparent-umbrellas": {
    slug: "transparent-umbrellas",
    about:
      "Panoramic optical clarity POE dome umbrellas offering 360° visibility in heavy downpours with deep birdcage cloche curves and sleek matte black architectural skeletons.",
    inDepthTitle: "In-Depth Transparent Umbrellas Description & Technical Guide",
    inDepthParagraphs: [
      "Jyoti Transparent Umbrellas combine cinematic aesthetics with panoramic 360° visibility. Perfect for city rain walks, photography shoots, weddings, and architectural events where unobstructed line of sight is essential.",
      "We utilize optically pure, non-yellowing POE (Polyolefin Elastomer) film with 0.96 light transmission. Unlike cheap PVC that sticks or clouds, our high-grade POE remains clear, flexible, and odorless in all temperatures.",
      "The deep birdcage cloche canopy curve envelops your head and shoulders, providing superior splash protection while keeping your face and hair completely dry.",
      "A sleek blackened steel skeleton with smooth automatic push deployment provides reliable wind resistance and striking visual contrast through the crystal-clear dome.",
    ],
    faqs: [
      {
        question: "What material is the clear canopy made of?",
        answer:
          "We use premium 100% recyclable POE (Polyolefin Elastomer) film, which offers crystal-clear transparency without the stickiness or chemical odors of PVC.",
      },
      {
        question: "Does the deep cloche bubble canopy block the wind?",
        answer:
          "Yes. The curved dome design wraps around your shoulders, deflecting diagonal rain and strong gusts much better than flat umbrellas.",
      },
      {
        question: "Are transparent umbrellas suitable for weddings and photo shoots?",
        answer:
          "Yes! They are a top choice for wedding photography, fashion editorials, and film sets because they illuminate the subject while keeping them completely dry.",
      },
      {
        question: "Will the clear film stick together when folded?",
        answer:
          "Our POE film is treated with an anti-adhesion finish that prevents sticking, ensuring smooth opening even after months of folded storage.",
      },
      {
        question: "Can we print logos on transparent umbrellas?",
        answer:
          "Yes. We can print logos, delicate patterns, or border trim onto clear panels using specialized UV inks that adhere permanently to the POE dome.",
      },
      {
        question: "How do I clean and maintain the clear canopy?",
        answer:
          "Simply wipe with a clean damp cloth and allow to air dry. Avoid abrasive sponges or harsh solvent-based cleaning agents.",
      },
    ],
  },
};

export function getCategoryDetails(slug: string): CategoryDetailInfo {
  return (
    CATEGORY_DETAILS[slug] || {
      slug,
      about:
        "High-performance umbrellas engineered with aerospace-grade materials, precision joints, and hydrophobic coatings.",
      inDepthTitle: `In-Depth Umbrella Engineering Guide`,
      inDepthParagraphs: [
        "Jyoti Umbrella delivers industrial-grade storm deflection and all-weather resilience formulated for daily corporate commuters, outdoor travelers, and institutional procurement.",
        "Our frames combine high-purity aluminum alloys with flexible fiberglass joint tips that flex under severe gusts without snapping.",
        "Canopies are woven from high-density pongee infused with Teflon™ hydrophobic nanotechnology, shedding moisture instantly.",
      ],
      faqs: [
        {
          question: "How can I request bulk commercial pricing?",
          answer: "Click the Quote button on any product card or contact our sales team at +91 80800 00000.",
        },
        {
          question: "Are custom logos and colors supported?",
          answer: "Yes, we offer silk-screen printing, Pantone matching, and bespoke packaging for corporate orders.",
        },
      ],
    }
  );
}
