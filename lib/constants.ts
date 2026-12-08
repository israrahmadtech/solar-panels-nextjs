import type {
  FaqItem,
  GalleryImage,
  NavLink,
  ProcessStep,
  SegmentItem,
  ServiceItem,
  SystemType,
} from "@/types/site";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solar Systems", href: "/solar-systems" },
  { label: "Products", href: "/products" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const marqueeItems: string[] = [
  "Residential Solar",
  "Commercial Solar",
  "Industrial Plants",
  "On-Grid Systems",
  "Off-Grid Systems",
  "Hybrid Systems",
  "Panels & Inverters",
  "Batteries",
  "Installation",
  "Maintenance & Repair",
  "Electrical Products",
  "Electronics",
];

export const processSteps: ProcessStep[] = [
  {
    title: "Free consultation",
    summary:
      "Tell us about your home, shop or factory and your current electricity load. We listen first, then advise honestly.",
  },
  {
    title: "Site survey & quote",
    summary:
      "We check your roof or site, sun direction and load, then prepare a clear quotation matched to your actual need.",
  },
  {
    title: "Installation",
    summary:
      "Panels, inverter, batteries and wiring are installed neatly and safely by our technical team.",
  },
  {
    title: "Testing & handover",
    summary:
      "The complete system is tested with you, and we explain how to use and monitor it day to day.",
  },
  {
    title: "Maintenance & repair",
    summary:
      "After installation we stay available for maintenance, fault finding and repair whenever you need us.",
  },
];

export const systemTypes: SystemType[] = [
  {
    id: "on-grid",
    title: "On-Grid Solar",
    tagline: "Cut your daytime bill",
    summary:
      "An on-grid system works together with the utility supply. Solar power runs your load during the day, and the grid covers you at night or on cloudy days.",
    bestFor: ["Homes with daytime usage", "Shops & offices", "Factories with steady load"],
    points: [
      "Best bill saving when most usage is in daytime",
      "No battery cost, simpler setup",
      "Grid stays as your backup",
    ],
  },
  {
    id: "off-grid",
    title: "Off-Grid Solar",
    tagline: "Power where the grid can't reach",
    summary:
      "An off-grid system runs independently with batteries storing solar energy for night use. Ideal where grid supply is weak, unavailable or too unreliable.",
    bestFor: ["Remote homes & farms", "Areas with long load-shedding", "Independent setups"],
    points: [
      "Batteries store energy for the night",
      "Full independence from the grid",
      "Sized carefully to your essential load",
    ],
  },
  {
    id: "hybrid",
    title: "Hybrid Solar",
    tagline: "Solar, battery & grid together",
    summary:
      "A hybrid system combines solar panels, batteries and the grid. You use solar first, store the extra, and the grid fills any gap — the most flexible option for most customers.",
    bestFor: ["Homes wanting backup + savings", "Businesses that can't stop", "Load-shedding areas"],
    points: [
      "Backup during load-shedding",
      "Solar used first, grid last",
      "Expandable as your load grows",
    ],
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Which solar system is right for my home or business?",
    answer:
      "It depends on your load, your roof or site, and how much load-shedding you face. On-grid suits strong daytime usage, off-grid suits places without reliable grid supply, and hybrid suits most customers who want both savings and backup. Share your recent electricity bill with us and we will recommend the right type and size.",
  },
  {
    question: "How do I get a quotation?",
    answer:
      "Call us with your location and a recent electricity bill, or fill in the contact form on this website. We will discuss your load, arrange a site survey if needed, and prepare a clear quotation for panels, inverter, batteries and installation.",
  },
  {
    question: "Do you only sell solar panels, or complete systems?",
    answer:
      "Both. NRCS Solar System deals in complete solar systems as well as panels, inverters and batteries, plus electrical and electronics products. We also provide installation, maintenance and repair services.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We serve customers throughout Pakistan, including Khyber Pakhtunkhwa. Our shop is at Shop No. 5–6, Adnan Market, Near HBL Bank, Bara Bazar. Contact us with your city and we will confirm how we can serve you.",
  },
  {
    question: "Can you repair or maintain a system installed by someone else?",
    answer:
      "Yes. We provide maintenance and repair services for solar systems, and we also deal in electrical and electronics parts, so fault finding and replacement parts can be handled together.",
  },
  {
    question: "What size system do I need?",
    answer:
      "System size depends on the appliances you want to run and for how many hours. As a starting point, note your heavy loads — ACs, fridge, motors, lights and fans — and send them to us with a recent bill. We will size the system to your real load instead of guessing.",
  },
  {
    question: "Do you supply electrical and electronics products separately?",
    answer:
      "Yes. Alongside solar, we buy and sell all kinds of electrical parts, equipment and accessories, industrial and commercial electrical supplies, and electronic parts and components.",
  },
  {
    question: "How long does installation take?",
    answer:
      "Timing depends on system size and site conditions. After the site survey and quotation, we will give you a clear installation schedule before work begins, and test the complete system with you at handover.",
  },
];

/**
 * Client-provided photos. The repo files in public/ keep numeric names
 * (one.jpeg, 23.jpeg, …) because binary renames cannot be pushed through
 * the GitHub connector. The site references descriptive paths under
 * /images/… and next.config.ts rewrites each one to its numeric repo
 * file (see the image map there). If the physical files are ever renamed
 * to the descriptive names, drop the rewrites and point these paths at
 * the renamed files. Photos on the client's avoid list (phone screenshot,
 * distant hazy shot, duplicate, desk close-up) are intentionally unused.
 */

export const siteImages = {
  hero: "/images/ground-mounted-solar-hero.jpeg", // ground hero — served via rewrite to the numeric repo file
  heroAlt:
    "Ground-mounted solar panel array installed by NRCS Solar System with trees and mountains behind",
  whyUs: "/images/commercial-inverters-owner.jpeg", // owner with 110kW inverters — served via rewrite to the numeric repo file
  whyUsAlt:
    "NRCS team member standing between two large commercial solar inverters",
  aboutHero: "/images/hillside-solar-team.jpeg", // hillside team — served via rewrite to the numeric repo file
  aboutHeroAlt:
    "NRCS installation team beside a hillside solar array with mountains behind",
  servicesHero: "/images/solar-panels-closeup.jpeg", // panels closeup — served via rewrite to the numeric repo file
  servicesHeroAlt: "Rows of clean blue solar panels on a rooftop",
  systemsHero: "/images/rooftop-array-blue-sky.jpeg", // rooftop, blue sky — served via rewrite to the numeric repo file
  systemsHeroAlt:
    "Rooftop solar array under a clear blue sky with mountains behind",
  faqHero: "/images/knox-inverter-battery-pair.jpeg", // Knox pair — served via rewrite to the numeric repo file
  faqHeroAlt:
    "Wall-mounted solar inverter and battery unit with tidy breaker wiring",
  contactHero: "/images/shop-office.jpeg", // shop office — served via rewrite to the numeric repo file
  contactHeroAlt:
    "Inside the NRCS Solar System shop with inverters on display",
  showroom: "/images/inverter-showroom-wall.jpeg", // showroom wall — served via rewrite to the numeric repo file
  showroomAlt:
    "NRCS shop showroom wall stocked with solar inverters and drives",
  warehouse: "/images/solar-panel-warehouse.jpeg", // warehouse — served via rewrite to the numeric repo file
  warehouseAlt: "Stacks of boxed solar panels in storage",
  structureBefore: "/images/steel-mounting-frame.jpeg", // steel frame — served via rewrite to the numeric repo file
  structureBeforeAlt:
    "Steel solar mounting structure on a rooftop before panels are fitted",
  structureAfter: "/images/finished-rooftop-array.jpeg", // finished rooftop — served via rewrite to the numeric repo file
  structureAfterAlt:
    "Completed rooftop solar array on its steel mounting structure",
  shopDesk: "/images/shop-owner-desk.jpeg", // shop desk, owner — served via rewrite to the numeric repo file
  shopDeskAlt:
    "NRCS shop interior with inverters and electrical products on display",
};

export const services: ServiceItem[] = [
  {
    id: "solar",
    title: "Solar Energy Solutions",
    summary:
      "Complete solar systems designed around your load — from a single home to large commercial and industrial plants.",
    points: [
      "Residential, commercial & industrial systems",
      "On-grid, off-grid and hybrid options",
      "Load-based sizing and honest quotations",
    ],
    image: "/images/solar-panels-closeup.jpeg", // panels closeup — served via rewrite to the numeric repo file
    imageAlt: "Rows of blue solar panels installed on a rooftop",
  },
  {
    id: "commercial",
    title: "Commercial & Industrial Solar",
    summary:
      "Bigger systems for shops, factories, warehouses and offices that want to cut electricity costs and keep operations running.",
    points: [
      "Rooftop and ground-mounted plants",
      "Custom steel mounting structures",
      "Office solar systems",
    ],
    image: "/images/commercial-field-installation.jpeg", // commercial field — served via rewrite to the numeric repo file
    imageAlt: "Ground-mounted solar installation in progress on open land",
  },
  {
    id: "products",
    title: "Panels, Inverters & Batteries",
    summary:
      "The core components of every system, matched to each other and to your load so your system performs as promised.",
    points: [
      "Solar panels for every system size",
      "Inverters for grid-tied and backup use",
      "Batteries for load-shedding backup",
    ],
    image: "/images/knox-inverter-battery-pair.jpeg", // Knox pair — served via rewrite to the numeric repo file
    imageAlt: "Solar inverter and battery unit mounted on a wall",
  },
  {
    id: "installation",
    title: "Installation, Maintenance & Repair",
    summary:
      "One accountable team from structure to switch-on — and the after-support to keep your system producing for years.",
    points: [
      "Complete installation and commissioning",
      "Maintenance visits and health checks",
      "Repair of existing solar systems",
    ],
    image: "/images/rooftop-panel-wiring.jpeg", // 12 panels wiring — served via rewrite to the numeric repo file
    imageAlt: "Technician wiring panels during a solar installation",
  },
  {
    id: "electrical",
    title: "Electrical Products",
    summary:
      "Electrical parts, equipment and accessories for homes, shops and industry — supplied and supported by the same team.",
    points: [
      "Electrical parts and accessories",
      "Industrial and commercial supplies",
      "Buying and selling of electrical equipment",
    ],
    image: "/images/knox-inverter-service.jpeg", // Knox service — served via rewrite to the numeric repo file
    imageAlt: "Technician checking a solar inverter display",
  },
  {
    id: "electronics",
    title: "Electronics Products",
    summary:
      "Electronics parts, components and accessories available at our Bara Bazar shop, with guidance on choosing the right part.",
    points: [
      "Electronics parts and components",
      "Accessories for home and business",
      "Buying and selling of electronics",
    ],
    image: "/images/inverter-showroom-wall.jpeg", // showroom wall — served via rewrite to the numeric repo file
    imageAlt: "Shop display wall of inverters and electronic equipment",
  },
];

export const segments: SegmentItem[] = [
  {
    id: "residential",
    title: "Homes",
    summary:
      "Rooftop systems that keep fans, lights, fridge and ACs running through load-shedding while cutting your monthly bill.",
    points: ["Rooftop design for your home", "Battery backup for load-shedding", "Lower monthly electricity bills"],
    image: "/images/finished-rooftop-array.jpeg", // finished rooftop — served via rewrite to the numeric repo file
    imageAlt: "Completed residential rooftop solar array",
  },
  {
    id: "commercial",
    title: "Shops & Commercial",
    summary:
      "Solar for shops, plazas and commercial buildings — steady power for lighting, cooling and daily business operations.",
    points: ["Systems for shops and plazas", "Custom steel structures", "Steady power for daily operations"],
    image: "/images/commercial-field-installation.jpeg", // commercial field — served via rewrite to the numeric repo file
    imageAlt: "Commercial ground-mounted solar installation",
  },
  {
    id: "industrial",
    title: "Industry",
    summary:
      "Large-scale plants and three-phase inverter setups for factories and industrial loads that cannot afford downtime.",
    points: ["Large plants and three-phase setups", "Ground-mounted and rooftop options", "Support for heavy industrial loads"],
    image: "/images/commercial-inverters-owner.jpeg", // owner with 110kW inverters — served via rewrite to the numeric repo file
    imageAlt: "Large industrial solar inverters in an equipment room",
  },
  {
    id: "office",
    title: "Offices",
    summary:
      "Quiet, dependable office solar systems that keep computers, networking and cooling running through the workday.",
    points: ["Dependable power for work hours", "Computers, networking and cooling", "Neat, professional installation"],
    image: "/images/shop-owner-desk.jpeg", // shop desk, owner — served via rewrite to the numeric repo file
    imageAlt: "Office and shop interior with solar equipment on display",
  },
];

export const products = [
  {
    id: "panels",
    title: "Solar Panels",
    summary:
      "The heart of every system. We match panel capacity to your roof space and load, for homes and large plants alike.",
    image: "/images/solar-panels-closeup.jpeg", // panels closeup — served via rewrite to the numeric repo file
    imageAlt: "Close view of blue solar panels in rows",
  },
  {
    id: "inverters",
    title: "Inverters",
    summary:
      "Convert solar power for your appliances and manage grid and battery flow — sized to your system and load pattern.",
    image: "/images/knox-inverter-battery-pair.jpeg", // Knox pair — served via rewrite to the numeric repo file
    imageAlt: "Wall-mounted solar inverter with breaker boxes",
  },
  {
    id: "batteries",
    title: "Batteries",
    summary:
      "Backup storage for evenings and load-shedding hours, sized to the appliances you need to keep running.",
    image: "/images/inverter-battery-install.jpeg", // inverter + batteries install — served via rewrite to the numeric repo file
    imageAlt: "Solar batteries and inverters installed in a home",
  },
];

export const showcaseItems = [
  {
    title: "24 kW rooftop solar structure",
    location: "Bara Bazar, Khyber",
    summary:
      "A complete elevated steel structure and panel installation, fabricated and installed by our own team from framing to final wiring.",
    image: "/images/finished-rooftop-array.jpeg", // finished rooftop — served via rewrite to the numeric repo file
    imageAlt: "Finished rooftop solar array on a steel structure",
  },
  {
    title: "Solar water pumping",
    location: "Khyber District",
    summary:
      "A solar-powered water pump system installed and demonstrated working — clean water without diesel or grid dependence.",
    image: "/images/ground-mounted-solar-hero.jpeg", // ground hero — served via rewrite to the numeric repo file
    imageAlt: "Ground-mounted solar array on open land",
  },
  {
    title: "Home system with battery backup",
    location: "Residential installation",
    summary:
      "A complete home setup with inverter and battery bank, commissioned and powered on so the family stays covered during load-shedding.",
    image: "/images/knox-inverter-battery-pair.jpeg", // Knox pair — served via rewrite to the numeric repo file
    imageAlt: "Home solar inverter and battery installation",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/finished-rooftop-array.jpeg", // finished rooftop — served via rewrite to the numeric repo file
    alt: "Completed rooftop solar array under a dramatic sky",
    caption: "Residential rooftop installation",
  },
  {
    src: "/images/rooftop-installation-work.jpeg", // rooftop installation work — served via rewrite to the numeric repo file
    alt: "Large rooftop solar array during installation",
    caption: "Rooftop installation in progress",
  },
  {
    src: "/images/rooftop-panel-wiring.jpeg", // 12 panels wiring — served via rewrite to the numeric repo file
    alt: "Technician wiring a twelve-panel rooftop array",
    caption: "Panel wiring and commissioning",
  },
  {
    src: "/images/hillside-solar-installation.jpeg", // hillside from above — served via rewrite to the numeric repo file
    alt: "Hillside solar installation above a mountain valley",
    caption: "Rural hillside installation",
  },
  {
    src: "/images/knox-inverter-battery-pair.jpeg", // Knox pair — served via rewrite to the numeric repo file
    alt: "Inverter and battery units with tidy wiring",
    caption: "Inverter & battery setup",
  },
  {
    src: "/images/commercial-field-installation.jpeg", // commercial field — served via rewrite to the numeric repo file
    alt: "Commercial ground-mounted solar rows on open land",
    caption: "Commercial ground-mount project",
  },
  {
    src: "/images/steel-mounting-frame.jpeg", // steel frame — served via rewrite to the numeric repo file
    alt: "Steel mounting frame before panels are fitted",
    caption: "Mounting structure, before panels",
  },
  {
    src: "/images/rooftop-solar-array.jpeg", // rooftop, 8 panels — served via rewrite to the numeric repo file
    alt: "Eight-panel rooftop array with workers below",
    caption: "Rooftop array, eight panels",
  },
  {
    src: "/images/rooftop-array-brick-wall.jpeg", // rooftop, brick wall — served via rewrite to the numeric repo file
    alt: "Rooftop solar array against a brick wall",
    caption: "Residential rooftop system",
  },
  {
    src: "/images/ground-mount-installation.jpeg", // ground-mount footings — served via rewrite to the numeric repo file
    alt: "Worker fixing ground-mount frame footings",
    caption: "Ground-mount structure work",
  },
];

export const comparisonRows = [
  {
    feature: "Works without grid power",
    onGrid: "No — shuts down for safety",
    offGrid: "Yes — fully independent",
    hybrid: "Yes — battery keeps you running",
  },
  {
    feature: "Battery backup",
    onGrid: "Not included",
    offGrid: "Yes — core of the system",
    hybrid: "Yes — sized to your backup needs",
  },
  {
    feature: "Uses grid when available",
    onGrid: "Yes — main power partner",
    offGrid: "No grid connection needed",
    hybrid: "Yes — grid tops up when needed",
  },
  {
    feature: "Best for",
    onGrid: "Bill reduction where grid is reliable",
    offGrid: "Remote areas with no grid",
    hybrid: "Homes & businesses facing load-shedding",
  },
  {
    feature: "Typical components",
    onGrid: "Panels + grid-tie inverter",
    offGrid: "Panels + inverter + batteries",
    hybrid: "Panels + hybrid inverter + batteries",
  },
];
