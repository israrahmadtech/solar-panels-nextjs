/**
 * NRCS Solar System product catalog.
 *
 * Quote-only catalog built from the client's real business (solar panels,
 * inverters, charge controllers, batteries, structures and accessories,
 * complete packages, and electrical/electronics products). Products are
 * illustrated with generated product shots alongside the client's own
 * installation photos, so customers can see both the equipment class and
 * real NRCS work. No prices, ratings or stock claims are shown:
 * specifications are category-typical classes, and the exact model, brand
 * and price are confirmed on enquiry.
 */

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  specs: ProductSpec[];
  suitableFor: string[];
  images: ProductImage[];
  related: string[];
}

export const productCategories = [
  "Solar Panels",
  "Inverters",
  "Charge Controllers",
  "Batteries",
  "Structures & Accessories",
  "Complete Packages",
  "Electrical & Electronics",
] as const;

export const specsNote =
  "Exact model, brand and price are confirmed on enquiry — sizes vary by load and site.";

export const brandsNote =
  "Equipment seen in our recent installations includes Knox, Inverex and Fujika. Final brand and model are confirmed with your quotation.";

export const products: Product[] = [
  {
    slug: "monocrystalline-solar-panel",
    name: "Monocrystalline Solar Panel",
    category: "Solar Panels",
    tagline: "High-efficiency panels for homes, shops and rooftops across KP.",
    description:
      "Our standard choice for residential and small commercial rooftops in Bara Bazar, Peshawar and across Khyber Pakhtunkhwa. Monocrystalline panels give strong output from a compact roof area, which suits the smaller rooftops common in our area. We size the array to your actual load and roof, then confirm the exact panel model in your quotation.",
    features: [
      "High cell efficiency for more watts from limited roof space",
      "Strong performance in hot, bright conditions",
      "Tempered glass front with anodized aluminium frame",
      "Suitable for on-grid, off-grid and hybrid systems",
      "Installed on galvanized rooftop structures by our own team",
    ],
    specs: [
      { label: "Panel class", value: "Monocrystalline, residential/commercial class" },
      { label: "Wattage classes", value: "400 W – 600 W class panels" },
      { label: "Efficiency class", value: "Around 20–23% typical for this class" },
      { label: "Frame", value: "Anodized aluminium, tempered glass front" },
      { label: "Use", value: "Rooftop arrays for homes, shops and offices" },
    ],
    suitableFor: ["Homes", "Shops", "Offices", "Small commercial rooftops"],
    images: [
      { src: "/api/product-images/monocrystalline-solar-panel.png", alt: "Monocrystalline solar panel product view" },
      { src: "/images/solar-panels-closeup.jpeg", alt: "Close-up of installed solar panels on a rooftop" },
      { src: "/images/rooftop-array-blue-sky.jpeg", alt: "Rooftop solar array under a clear blue sky" },
      { src: "/images/rooftop-solar-array.jpeg", alt: "Rooftop solar panel array installed by NRCS" },
    ],
    related: ["bifacial-solar-panel", "galvanized-rooftop-mounting-structure", "complete-home-solar-package"],
  },
  {
    slug: "bifacial-solar-panel",
    name: "Bifacial Solar Panel for Commercial Sites",
    category: "Solar Panels",
    tagline: "Double-sided generation for fields, warehouses and large roofs.",
    description:
      "Bifacial panels generate from both faces, picking up reflected light from the ground or roof surface below. They suit larger commercial and industrial sites around Peshawar and KP where ground-mounted or wide rooftop arrays are planned. Our team has installed large field arrays in the hills around Bara, and we design the layout around your site and load.",
    features: [
      "Generates from front and rear faces for higher total yield",
      "Well suited to ground-mounted and large commercial arrays",
      "Glass-to-glass build for long outdoor life",
      "Pairs with commercial on-grid inverters and structures",
      "Layout designed around your site, shading and load",
    ],
    specs: [
      { label: "Panel class", value: "Bifacial, commercial class" },
      { label: "Wattage classes", value: "500 W – 700 W class panels" },
      { label: "Generation", value: "Front and rear face (reflected light)" },
      { label: "Mounting", value: "Ground-mount or elevated rooftop structures" },
      { label: "Use", value: "Commercial, industrial and field installations" },
    ],
    suitableFor: ["Factories", "Warehouses", "Farms", "Large commercial roofs"],
    images: [
      { src: "/images/commercial-field-installation.jpeg", alt: "Large commercial solar field installation" },
      { src: "/images/ground-mounted-solar-hero.jpeg", alt: "Ground-mounted solar array with mountains behind" },
      { src: "/images/hillside-solar-installation.jpeg", alt: "Hillside solar installation seen from above" },
    ],
    related: ["commercial-industrial-solar-package", "ground-mount-solar-structure", "monocrystalline-solar-panel"],
  },
  {
    slug: "hybrid-solar-inverter",
    name: "Hybrid Solar Inverter",
    category: "Inverters",
    tagline: "Solar, grid and battery in one unit for homes and shops.",
    description:
      "A hybrid inverter is the heart of most home systems we install in Bara Bazar and Peshawar. It runs your load from solar during the day, charges batteries for the evening, and blends grid power when needed, so load-shedding hours stay covered. We match the inverter size to your fans, fridge, lights and other load before quoting.",
    features: [
      "Blends solar, battery and grid power automatically",
      "Built-in MPPT solar charge controller",
      "Battery backup for load-shedding hours",
      "LCD/app monitoring on most models in this class",
      "Expandable with additional panels later",
    ],
    specs: [
      { label: "Inverter class", value: "Hybrid, home and small-shop class" },
      { label: "Capacity classes", value: "3 kVA – 10 kVA class" },
      { label: "Solar charging", value: "Built-in MPPT controller" },
      { label: "Battery support", value: "Tubular and lithium battery options" },
      { label: "Use", value: "Homes and shops needing backup plus solar savings" },
    ],
    suitableFor: ["Homes", "Shops", "Clinics", "Small offices"],
    images: [
      { src: "/api/product-images/hybrid-solar-inverter.png", alt: "Hybrid solar inverter product view" },
      { src: "/images/knox-inverter-battery-pair.jpeg", alt: "Hybrid inverter and battery pair installed at a home" },
      { src: "/images/inverter-installation-smile.jpeg", alt: "NRCS installer beside a completed inverter setup" },
      { src: "/images/inverter-setup.jpeg", alt: "Inverter and battery setup installed indoors" },
    ],
    related: ["monocrystalline-solar-panel", "tubular-solar-battery", "complete-home-solar-package"],
  },
  {
    slug: "off-grid-solar-inverter",
    name: "Off-Grid Solar Inverter",
    category: "Inverters",
    tagline: "Independent power for areas with weak or no grid supply.",
    description:
      "For villages and sites around KP where grid supply is weak or unavailable, an off-grid inverter runs your load purely from solar and batteries. It charges the battery bank during the day and keeps essential load running at night. We size panels and batteries together so the system carries your real daily usage.",
    features: [
      "Runs without any grid connection",
      "Solar battery charging with load protection",
      "Pure sine wave output for sensitive appliances",
      "Battery bank sized to your night-time load",
      "Ideal for remote homes, farms and tube wells",
    ],
    specs: [
      { label: "Inverter class", value: "Off-grid, battery-based class" },
      { label: "Capacity classes", value: "1 kVA – 5 kVA class" },
      { label: "Output", value: "Pure sine wave" },
      { label: "Battery support", value: "Tubular battery banks, sized per load" },
      { label: "Use", value: "Remote homes, farms and off-grid sites" },
    ],
    suitableFor: ["Village homes", "Farms", "Remote sites", "Tube wells"],
    images: [
      { src: "/images/inverter-battery-install.jpeg", alt: "Off-grid inverter and batteries installed at a site" },
      { src: "/images/knox-inverter-service.jpeg", alt: "Technician servicing an inverter and battery setup" },
      { src: "/images/rooftop-array-brick-wall.jpeg", alt: "Rooftop solar array on a brick-walled home" },
    ],
    related: ["tubular-solar-battery", "monocrystalline-solar-panel", "complete-home-solar-package", "mppt-solar-charge-controller"],
  },
  {
    slug: "commercial-on-grid-inverter",
    name: "Commercial On-Grid Inverter",
    category: "Inverters",
    tagline: "Three-phase grid-tied power for industry and large buildings.",
    description:
      "Commercial on-grid inverters convert large rooftop and field arrays into daytime power for factories, warehouses, schools and offices. Our installation experience includes commercial inverter setups in the 110 kW class, and we handle structure, cabling and commissioning as one job. Sizing starts from your sanctioned load and daytime consumption.",
    features: [
      "Three-phase options for industrial loads",
      "Multiple MPPT inputs for large, split arrays",
      "Grid-tied daytime savings on electricity bills",
      "Monitoring for generation and fault alerts",
      "Installed and commissioned by our own team",
    ],
    specs: [
      { label: "Inverter class", value: "On-grid, commercial/industrial class" },
      { label: "Capacity classes", value: "10 kW – 110 kW class and above" },
      { label: "Phase", value: "Single and three-phase options" },
      { label: "Array support", value: "Multiple MPPT strings" },
      { label: "Use", value: "Factories, warehouses, schools and offices" },
    ],
    suitableFor: ["Factories", "Warehouses", "Schools", "Commercial buildings"],
    images: [
      { src: "/api/product-images/commercial-on-grid-inverter.png", alt: "Commercial on-grid solar inverter product view" },
      { src: "/images/commercial-inverters-owner.jpeg", alt: "NRCS owner standing between large commercial inverters" },
      { src: "/images/inverter-showroom-wall.jpeg", alt: "Wall of inverters at the NRCS shop" },
      { src: "/images/commercial-field-installation.jpeg", alt: "Commercial solar field feeding a large inverter" },
    ],
    related: ["commercial-industrial-solar-package", "bifacial-solar-panel", "lithium-wall-mount-battery"],
  },
  {
    slug: "mppt-solar-charge-controller",
    name: "MPPT Solar Charge Controller",
    category: "Charge Controllers",
    tagline: "Maximum-power charging for off-grid panels and battery banks.",
    description:
      "For off-grid and small solar systems around Bara Bazar, Peshawar and across KP, an MPPT charge controller sits between your panels and batteries and draws the most usable charging power from the array through the day. It is the right choice when panels and battery voltage do not match directly, or when you want stronger charging on cooler mornings and in changing light. We size the controller current to your panel array and battery bank, and can also advise on simpler PWM options for very small systems.",
    features: [
      "Tracks the panels' maximum power point for stronger battery charging",
      "Charges tubular and compatible battery banks in a controlled way",
      "Protection features on common models in this class, including overcharge protection",
      "LCD display class on common models for voltage and charging status",
      "PWM controller options available for small systems where MPPT is not needed",
    ],
    specs: [
      { label: "Controller class", value: "MPPT solar charge controller" },
      { label: "Current classes", value: "20A-100A class" },
      { label: "System voltage", value: "12/24/48V auto-recognition class" },
      { label: "Display", value: "LCD display class on common models" },
      { label: "Small-system option", value: "PWM controller options for small systems" },
    ],
    suitableFor: ["Homes", "Off-grid systems", "Farms", "Small shops"],
    images: [
      { src: "/api/product-images/mppt-charge-controller.png", alt: "MPPT solar charge controller product view" },
      { src: "/images/rooftop-panel-wiring.jpeg", alt: "Technician wiring rooftop solar panels" },
      { src: "/images/inverter-setup.jpeg", alt: "Inverter and battery setup installed indoors" },
    ],
    related: ["monocrystalline-solar-panel", "tubular-solar-battery", "off-grid-solar-inverter"],
  },
  {
    slug: "tubular-solar-battery",
    name: "Tubular Solar Battery",
    category: "Batteries",
    tagline: "Deep-cycle backup batteries for daily load-shedding.",
    description:
      "Tubular batteries remain the workhorse backup choice for homes across KP. Their deep-cycle design handles daily charge and discharge during load-shedding far better than ordinary batteries. We match the amp-hour size and number of batteries to your backup load, and our shop in Bara Bazar handles maintenance and replacement guidance.",
    features: [
      "Deep-cycle tubular plates built for daily cycling",
      "Reliable backup for fans, lights and fridge",
      "Works with hybrid and off-grid inverters",
      "Sizes matched to your backup hours",
      "Maintenance and replacement support from our shop",
    ],
    specs: [
      { label: "Battery class", value: "Deep-cycle tubular, solar class" },
      { label: "Capacity classes", value: "100 Ah – 250 Ah class" },
      { label: "Configuration", value: "12 V units, banked per system voltage" },
      { label: "Use", value: "Home and shop backup with solar charging" },
      { label: "Care", value: "Water level checks and terminal care guidance" },
    ],
    suitableFor: ["Homes", "Shops", "Offices", "Off-grid systems"],
    images: [
      { src: "/api/product-images/tubular-solar-battery.png", alt: "Tubular solar battery product view" },
      { src: "/images/knox-inverter-service.jpeg", alt: "Inverter and tubular battery setup being serviced" },
      { src: "/images/inverter-battery-install.jpeg", alt: "Battery bank installed with an inverter" },
      { src: "/images/knox-inverter-battery-pair.jpeg", alt: "Inverter paired with a solar battery at a home" },
    ],
    related: ["hybrid-solar-inverter", "off-grid-solar-inverter", "complete-home-solar-package", "mppt-solar-charge-controller"],
  },
  {
    slug: "lithium-wall-mount-battery",
    name: "Lithium Wall-Mount Battery",
    category: "Batteries",
    tagline: "Compact, maintenance-free storage with smart protection.",
    description:
      "Lithium wall-mount batteries store more usable energy in a compact, clean unit with built-in battery management. They suit homes and businesses that want longer backup without battery maintenance or a separate battery room. We confirm inverter compatibility and size the storage to your evening and night load.",
    features: [
      "High usable capacity in a compact wall-mount unit",
      "Built-in BMS protection for safety and life",
      "No water topping or routine maintenance",
      "Fast charging from solar during the day",
      "Expandable by adding units in parallel",
    ],
    specs: [
      { label: "Battery class", value: "Lithium (LiFePO4 class), wall-mount" },
      { label: "Capacity classes", value: "5 kWh – 15 kWh class units" },
      { label: "Protection", value: "Built-in battery management system" },
      { label: "Mounting", value: "Wall-mounted, indoor" },
      { label: "Use", value: "Homes and businesses wanting maintenance-free backup" },
    ],
    suitableFor: ["Homes", "Offices", "Clinics", "Businesses"],
    images: [
      { src: "/api/product-images/lithium-wall-mount-battery.png", alt: "Wall-mount lithium solar battery product view" },
      { src: "/images/inverter-showroom-wall.jpeg", alt: "Inverter and battery display wall at the NRCS shop" },
      { src: "/images/inverter-setup.jpeg", alt: "Clean indoor inverter and battery installation" },
      { src: "/images/shop-office.jpeg", alt: "Inside the NRCS shop office in Bara Bazar" },
    ],
    related: ["hybrid-solar-inverter", "commercial-on-grid-inverter", "complete-home-solar-package"],
  },
  {
    slug: "solar-water-pump-system",
    name: "Solar Water Pump System",
    category: "Structures & Accessories",
    tagline: "Solar-powered water for farms, tube wells and homes.",
    description:
      "Solar water pumps run directly from panels during daylight, removing diesel and grid costs for irrigation and water supply. We have installed solar pumping systems for local customers around Bara and KP, sizing panels and pump together for your bore depth and daily water need. No fuel, no electricity bill for pumping hours.",
    features: [
      "Runs directly on solar power during daylight",
      "Pump and panels sized to bore depth and flow need",
      "Controller with dry-run and overload protection",
      "Suitable for tube wells, farms and home water supply",
      "Installed with structure and cabling as one job",
    ],
    specs: [
      { label: "System class", value: "Solar pumping system with controller" },
      { label: "Pump classes", value: "Submersible and surface options by site" },
      { label: "Power source", value: "Dedicated solar array, sized per pump" },
      { label: "Protection", value: "Dry-run and overload protection in controller" },
      { label: "Use", value: "Irrigation, tube wells and water supply" },
    ],
    suitableFor: ["Farms", "Tube wells", "Village water supply", "Homes"],
    images: [
      { src: "/api/product-images/solar-water-pump.png", alt: "Solar water pump product view" },
      { src: "/images/ground-mount-installation.jpeg", alt: "Worker fixing ground-mount footings for a solar array" },
      { src: "/images/rocky-hillside-panels.jpeg", alt: "Solar panels installed on rocky hillside land" },
      { src: "/images/hillside-solar-home.jpeg", alt: "Solar array serving a hillside home" },
    ],
    related: ["ground-mount-solar-structure", "monocrystalline-solar-panel", "bifacial-solar-panel"],
  },
  {
    slug: "galvanized-rooftop-mounting-structure",
    name: "Galvanized Rooftop Mounting Structure",
    category: "Structures & Accessories",
    tagline: "Strong, rust-resistant frames built for KP rooftops.",
    description:
      "A solar system is only as good as the structure holding it. Our galvanized rooftop structures are fabricated and installed to hold panels at the right angle through wind, rain and years of sun. The before-and-after photos on our services page show a bare steel frame becoming a finished rooftop array.",
    features: [
      "Hot-dip galvanized steel for rust resistance",
      "Angle set for strong year-round generation",
      "Bolted, serviceable design for future expansion",
      "Sized to your roof layout and panel count",
      "Installed by the same team that fits your panels",
    ],
    specs: [
      { label: "Structure class", value: "Galvanized steel rooftop frame" },
      { label: "Finish", value: "Hot-dip galvanized, rust-resistant" },
      { label: "Tilt", value: "Set per site for generation and drainage" },
      { label: "Fixing", value: "Bolted clamps, serviceable design" },
      { label: "Use", value: "Residential and commercial rooftops" },
    ],
    suitableFor: ["Homes", "Shops", "Warehouses", "Commercial roofs"],
    images: [
      { src: "/api/product-images/mounting-structure-bracket.png", alt: "Galvanized solar mounting structure bracket product view" },
      { src: "/images/steel-mounting-frame.jpeg", alt: "Galvanized steel mounting frame before panels are fitted" },
      { src: "/images/finished-rooftop-array.jpeg", alt: "Finished rooftop array on its mounting structure" },
      { src: "/images/rooftop-panels-workers.jpeg", alt: "Workers fitting panels onto a rooftop structure" },
    ],
    related: ["monocrystalline-solar-panel", "complete-home-solar-package", "solar-cable-connectors-protection"],
  },
  {
    slug: "ground-mount-solar-structure",
    name: "Ground-Mount Solar Structure",
    category: "Structures & Accessories",
    tagline: "Field and hillside structures for larger arrays.",
    description:
      "Where roof space runs out, ground-mounted structures carry arrays on open land, including the hilly terrain around Bara where we regularly work. Footings and frames are set to the slope and soil of your site, keeping panels secure and serviceable. Ideal for farms, pumping systems and commercial fields.",
    features: [
      "Footings set to slope and soil conditions",
      "Galvanized steel frames for long outdoor life",
      "Service access kept clear under and around arrays",
      "Scales from small farm arrays to commercial fields",
      "Pairs with bifacial panels for extra yield",
    ],
    specs: [
      { label: "Structure class", value: "Ground-mount frame with footings" },
      { label: "Finish", value: "Galvanized steel" },
      { label: "Terrain", value: "Flat fields and hillside sites" },
      { label: "Access", value: "Clearance for cleaning and service" },
      { label: "Use", value: "Farms, pumps and commercial fields" },
    ],
    suitableFor: ["Farms", "Commercial fields", "Pump systems", "Hillside sites"],
    images: [
      { src: "/images/ground-mount-structure.jpeg", alt: "Underside view of a ground-mounted solar structure" },
      { src: "/api/product-images/mounting-structure-bracket.png", alt: "Galvanized solar mounting structure bracket product view" },
      { src: "/images/hillside-array-underside.jpeg", alt: "Ground-mounted array structure on a hillside" },
      { src: "/images/ground-mount-installation.jpeg", alt: "Installing footings for a ground-mounted array" },
    ],
    related: ["bifacial-solar-panel", "commercial-industrial-solar-package", "solar-water-pump-system"],
  },
  {
    slug: "solar-cable-connectors-protection",
    name: "Solar Cable, Connectors & Protection",
    category: "Structures & Accessories",
    tagline: "The wiring and safety gear that keeps a system reliable.",
    description:
      "Good cabling and protection decide whether a system runs safely for years. We supply and install solar DC cable, weatherproof connectors, DC/AC breakers, surge protection and earthing as part of every installation, and sell them over the counter at our Bara Bazar shop for electricians and DIY repairs.",
    features: [
      "UV-resistant solar DC cable in common sizes",
      "Weatherproof panel connectors and junction fittings",
      "DC/AC breakers and surge protection devices",
      "Earthing kits for structure and equipment safety",
      "Available at our Bara Bazar shop counter",
    ],
    specs: [
      { label: "Range", value: "Solar cable, connectors, breakers, SPDs, earthing" },
      { label: "Cable class", value: "Solar DC cable, common installation sizes" },
      { label: "Connectors", value: "Weatherproof panel connector class" },
      { label: "Protection", value: "Breakers and surge protection for DC/AC sides" },
      { label: "Use", value: "New installs, expansions and repairs" },
    ],
    suitableFor: ["Electricians", "Home systems", "Repairs", "System expansions"],
    images: [
      { src: "/api/product-images/solar-cable-connectors.png", alt: "Solar cable and MC4 connectors product view" },
      { src: "/images/rooftop-panel-wiring.jpeg", alt: "Technician wiring rooftop solar panels" },
      { src: "/images/rooftop-installation-work.jpeg", alt: "Installation work in progress on a rooftop array" },
      { src: "/images/steel-mounting-frame.jpeg", alt: "Mounting frame ready for panel wiring" },
    ],
    related: ["galvanized-rooftop-mounting-structure", "monocrystalline-solar-panel", "hybrid-solar-inverter"],
  },
  {
    slug: "complete-home-solar-package",
    name: "Complete Home Solar Package",
    category: "Complete Packages",
    tagline: "Panels, inverter, batteries, structure and installation in one quote.",
    description:
      "Our most requested package for homes in Bara Bazar, Peshawar and across KP: a complete system designed around your load, from panels and structure to inverter, batteries and safe wiring. Share your electricity bill and load details, and we size the package honestly instead of selling a fixed box. Installation, testing and handover are included.",
    features: [
      "Complete system: panels, inverter, batteries, structure",
      "Sized from your bill and real appliance load",
      "Hybrid backup for load-shedding hours",
      "Safe wiring, protection and earthing included",
      "Installed, tested and handed over by our team",
    ],
    specs: [
      { label: "Package class", value: "Complete residential solar system" },
      { label: "System types", value: "Hybrid or off-grid, per your need" },
      { label: "Sizing", value: "From your bill, load and backup hours" },
      { label: "Includes", value: "Panels, inverter, batteries, structure, wiring, install" },
      { label: "Use", value: "Homes of all sizes" },
    ],
    suitableFor: ["Homes", "Small shops", "Offices", "Clinics"],
    images: [
      { src: "/images/finished-rooftop-array.jpeg", alt: "Finished home rooftop solar package" },
      { src: "/api/product-images/monocrystalline-solar-panel.png", alt: "Monocrystalline solar panel product view" },
      { src: "/images/rooftop-array-blue-sky.jpeg", alt: "Home rooftop array under a blue sky" },
      { src: "/images/hillside-solar-team.jpeg", alt: "NRCS team with a completed hillside home array" },
    ],
    related: ["hybrid-solar-inverter", "monocrystalline-solar-panel", "tubular-solar-battery", "solar-dc-fan"],
  },
  {
    slug: "commercial-industrial-solar-package",
    name: "Commercial & Industrial Solar Package",
    category: "Complete Packages",
    tagline: "Daytime power for factories, warehouses and institutions.",
    description:
      "For factories, warehouses, schools and commercial buildings, we design complete packages around daytime load: large arrays, commercial inverters, structures and protection, installed and commissioned as one project. Our work includes a completed 24 kW rooftop structure in Bara Bazar and large field arrays in the surrounding hills.",
    features: [
      "Designed around sanctioned load and daytime usage",
      "Commercial inverters with monitoring",
      "Rooftop or ground-mount structures included",
      "Protection, earthing and commissioning included",
      "Single team responsible from survey to handover",
    ],
    specs: [
      { label: "Package class", value: "Complete commercial/industrial solar system" },
      { label: "System type", value: "On-grid daytime generation, hybrid options" },
      { label: "Scale", value: "From small commercial roofs to field arrays" },
      { label: "Includes", value: "Panels, inverters, structures, wiring, commissioning" },
      { label: "Use", value: "Factories, warehouses, schools, offices" },
    ],
    suitableFor: ["Factories", "Warehouses", "Schools", "Commercial buildings"],
    images: [
      { src: "/images/ground-mounted-solar-hero.jpeg", alt: "Large ground-mounted commercial solar array" },
      { src: "/images/commercial-field-installation.jpeg", alt: "Commercial solar field installation" },
      { src: "/images/commercial-inverters-owner.jpeg", alt: "Commercial inverters at a completed project" },
    ],
    related: ["commercial-on-grid-inverter", "bifacial-solar-panel", "ground-mount-solar-structure"],
  },
  {
    slug: "electrical-products-accessories",
    name: "Electrical Products & Accessories",
    category: "Electrical & Electronics",
    tagline: "Electrical and electronics supplies from our Bara Bazar shop.",
    description:
      "Alongside solar, our Bara Bazar shop supplies electrical and electronics products, parts and accessories for homes, shops and industry. From cable and switchgear to repair parts, customers across the area buy over the counter and get honest guidance on what fits their job. Visit the shop or send an enquiry for availability.",
    features: [
      "Electrical cable, switchgear and fittings",
      "Electronics parts and accessories",
      "Supplies for residential, commercial and industrial jobs",
      "Over-the-counter sales at our Bara Bazar shop",
      "Guidance on the right part for your repair or project",
    ],
    specs: [
      { label: "Range", value: "Electrical products, electronics parts and accessories" },
      { label: "Customers", value: "Residential, commercial and industrial" },
      { label: "Sales", value: "Shop counter and enquiry-based" },
      { label: "Location", value: "Shop No. 5–6, Adnan Market, Bara Bazar" },
      { label: "Use", value: "Installations, repairs and project supplies" },
    ],
    suitableFor: ["Electricians", "Shops", "Industry", "Home repairs"],
    images: [
      { src: "/images/solar-panel-warehouse.jpeg", alt: "Stock of panels and electrical products in our warehouse" },
      { src: "/images/shop-office.jpeg", alt: "Inside the NRCS shop in Bara Bazar" },
      { src: "/api/product-images/solar-dc-fan.png", alt: "Solar DC fan product view" },
      { src: "/images/shop-owner-desk.jpeg", alt: "NRCS owner at the shop desk" },
    ],
    related: ["solar-cable-connectors-protection", "complete-home-solar-package", "hybrid-solar-inverter", "solar-dc-fan", "solar-street-light"],
  },
  {
    slug: "solar-dc-fan",
    name: "Solar DC Fan",
    category: "Electrical & Electronics",
    tagline: "Low-wattage DC cooling that keeps running through load-shedding.",
    description:
      "When load-shedding hits during a Peshawar summer, a solar DC fan keeps air moving without draining your battery the way a regular AC fan does. These low-wattage fans run from a 12V solar and battery setup, so they pair naturally with the home systems we install across Bara Bazar and KP and help your backup hours stretch further. They suit bedrooms, shops, hostels and offices where cooling matters most during outages, and our shop can advise on the right fan class for your battery size.",
    features: [
      "Low-wattage DC motor class that sips battery power",
      "Runs on a 12V solar and battery class supply",
      "DC pedestal and table fan classes for rooms and counters",
      "Multi-speed control class for day and night use",
      "Backup cooling for load-shedding hours at home or in the shop",
    ],
    specs: [
      { label: "Fan classes", value: "DC pedestal and table fan classes" },
      { label: "Power class", value: "12V solar and battery class" },
      { label: "Consumption", value: "Low-wattage DC class" },
      { label: "Use", value: "Load-shedding backup for homes and shops" },
      { label: "Control", value: "Multi-speed class" },
    ],
    suitableFor: ["Homes", "Shops", "Hostels", "Offices"],
    images: [
      { src: "/api/product-images/solar-dc-fan.png", alt: "Solar DC fan product view" },
      { src: "/images/shop-office.jpeg", alt: "Inside the NRCS shop in Bara Bazar" },
      { src: "/images/hillside-solar-home.jpeg", alt: "Solar array serving a hillside home" },
    ],
    related: ["complete-home-solar-package", "tubular-solar-battery", "electrical-products-accessories"],
  },
  {
    slug: "solar-street-light",
    name: "Solar Street Light",
    category: "Electrical & Electronics",
    tagline: "All-in-one solar lighting for streets, yards and farm paths.",
    description:
      "An all-in-one solar street light puts the panel, battery and LED lamp in a single unit, so a street, home yard, farm path or school ground around Bara Bazar, Peshawar and KP can be lit without trenching cables or depending on grid supply. The built-in sensor switches the light on at dusk and off at dawn, charging again through the day. Our team can advise on pole or wall mounting for your site and fit the light as part of a wider solar job.",
    features: [
      "All-in-one design with built-in solar panel and battery",
      "Dusk-to-dawn automatic sensor class, no manual switching",
      "Pole and wall mounting options for different sites",
      "No grid wiring needed for streets, yards and paths",
      "Fitted by our team as part of your solar installation",
    ],
    specs: [
      { label: "Light class", value: "All-in-one solar LED street light class" },
      { label: "Sensor", value: "Dusk-to-dawn automatic sensor class" },
      { label: "Mounting", value: "Pole and wall mounting options" },
      { label: "Power", value: "Built-in solar panel and battery class" },
      { label: "Use", value: "Streets, homes, farms and yards" },
    ],
    suitableFor: ["Streets", "Homes", "Farms", "Schools"],
    images: [
      { src: "/api/product-images/solar-street-light.png", alt: "All-in-one solar street light product view" },
      { src: "/images/ground-mounted-solar-hero.jpeg", alt: "Ground-mounted solar array with mountains behind" },
      { src: "/images/hillside-solar-home.jpeg", alt: "Solar array serving a hillside home" },
    ],
    related: ["electrical-products-accessories", "ground-mount-solar-structure", "complete-home-solar-package"],
  },
];

export const popularProductSlugs = [
  "complete-home-solar-package",
  "hybrid-solar-inverter",
  "monocrystalline-solar-panel",
  "commercial-industrial-solar-package",
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return product.related
    .map((slug) => getProduct(slug))
    .filter((item): item is Product => Boolean(item));
}

export function getPopularProducts(): Product[] {
  return popularProductSlugs
    .map((slug) => getProduct(slug))
    .filter((item): item is Product => Boolean(item));
}
