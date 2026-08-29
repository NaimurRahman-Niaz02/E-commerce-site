/**
 * E-COMMERCE DESIGN SYSTEM: CENTRALIZED MOCK DATA & FIXTURES
 * Simulates REST API payloads for products, categories, orders, reviews, and customers.
 */

const MOCK_CATEGORIES = [
  {
    id: "keyboards",
    name: "Keyboards",
    slug: "keyboards",
    count: 14,
    description: "Custom mechanical keyboards and hot-swappable switches",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M10 13h4"/></svg>`
  },
  {
    id: "audio",
    name: "Audio & Headsets",
    slug: "audio",
    count: 18,
    description: "Active noise-cancelling headphones and studio studio monitors",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>`
  },
  {
    id: "mice",
    name: "Mice & Control",
    slug: "mice",
    count: 12,
    description: "Ergonomic wireless precision mice and ultra-light desk pads",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/></svg>`
  },
  {
    id: "displays",
    name: "Displays & Hubs",
    slug: "displays",
    count: 9,
    description: "4K Color-accurate displays, monitor arms, and Thunderbolt 4 docks",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>`
  },
  {
    id: "accessories",
    name: "Desk Setup",
    slug: "accessories",
    count: 22,
    description: "Solid walnut monitor risers, cable management, and magnetic charging",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`
  }
];

const MOCK_PRODUCTS = [
  {
    id: "prod-1",
    name: "Apex Pro Mechanical Wireless Keyboard",
    brand: "Keychronix",
    category: "keyboards",
    price: 189.00,
    compareAtPrice: 229.00,
    discount: "-17%",
    rating: 4.9,
    reviewCount: 142,
    stock: 28,
    isNew: true,
    isFeatured: true,
    isTrending: true,
    sku: "KCX-APX-87W",
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Engineered for uncompromising productivity and tactile supremacy. Features CNC anodized aluminum frame, pre-lubed Gateron Pro switches, Bluetooth 5.2 / 2.4GHz tri-mode connectivity, and hot-swappable PCB.",
    features: [
      "Tri-mode connectivity (2.4G Wireless, Bluetooth 5.2, USB-C)",
      "Hot-swappable 5-pin PCB with South-Facing RGB",
      "Double-shot PBT Cherry profile keycaps",
      "4000mAh battery lasting up to 300 hours (backlight off)",
      "QMK/VIA programmable custom keymaps"
    ],
    specifications: {
      "Dimensions": "358 x 134 x 38 mm",
      "Weight": "1,140g (Solid Aluminum)",
      "Connectivity": "Wireless 2.4G, BT 5.2, Wired USB-C",
      "Polling Rate": "1000 Hz",
      "Battery": "4000 mAh Li-ion rechargeable",
      "Warranty": "2 Years Manufacturer Warranty"
    },
    variants: {
      color: ["Space Gray", "Matte Midnight", "Frost Silver"],
      switches: ["Gateron Oil King Linear", "Gateron Baby Kangaroo Tactile", "Silent Red"]
    }
  },
  {
    id: "prod-2",
    name: "Nova ANC Studio Wireless Headphones",
    brand: "Acoustix",
    category: "audio",
    price: 279.00,
    compareAtPrice: 329.00,
    discount: "-15%",
    rating: 4.8,
    reviewCount: 98,
    stock: 14,
    isNew: false,
    isFeatured: true,
    isTrending: true,
    sku: "ACX-NV-500",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Immerse yourself into high-fidelity sound with 40mm custom beryllium drivers and hybrid active noise cancellation with 4 adaptive spatial ambient mics.",
    features: [
      "Hybrid Active Noise Cancellation with Transparency Mode",
      "Custom 40mm Beryllium dynamic drivers",
      "Up to 45 hours playback on a single USB-C charge",
      "Memory foam ear cushions with breathable lambskin leather",
      "LDAC, aptX Adaptive, and AAC high-res codec support"
    ],
    specifications: {
      "Frequency Response": "10 Hz – 40,000 Hz",
      "Weight": "260g",
      "Battery Life": "45 Hours (ANC On)",
      "Fast Charging": "10 mins charge = 5 hours playback",
      "Bluetooth": "5.3 Multi-Point Connectivity"
    },
    variants: {
      color: ["Obsidian Black", "Arctic White", "Sage Green"]
    }
  },
  {
    id: "prod-3",
    name: "ErgoFlow Precision Wireless Mouse",
    brand: "LogiTechne",
    category: "mice",
    price: 99.00,
    compareAtPrice: 119.00,
    discount: "-16%",
    rating: 4.7,
    reviewCount: 215,
    stock: 45,
    isNew: false,
    isFeatured: true,
    isTrending: false,
    sku: "LGT-EGF-3",
    images: [
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Designed for ergonomics and speed. Features the MagSpeed electromagnetic scroll wheel, 8K DPI Darkfield tracking sensor on any surface, and quiet tactile clicks.",
    features: [
      "MagSpeed Electromagnetic Scrolling (1000 lines/sec)",
      "8000 DPI Darkfield sensor works seamlessly on glass",
      "Easy-Switch pair up to 3 devices simultaneously",
      "USB-C Quick charge (lasts up to 70 days per full charge)",
      "Ergonomic sculpted thumb cradle with gesture controls"
    ],
    specifications: {
      "Sensor": "Darkfield High Precision Optical",
      "DPI Range": "200 to 8000 DPI",
      "Weight": "141g",
      "Battery": "500 mAh rechargeable"
    },
    variants: {
      color: ["Graphite Slate", "Pale Gray"]
    }
  },
  {
    id: "prod-4",
    name: "Clarity 27-inch 4K UHD Studio Display",
    brand: "ViewMaster",
    category: "displays",
    price: 549.00,
    compareAtPrice: 629.00,
    discount: "-12%",
    rating: 4.9,
    reviewCount: 64,
    stock: 6,
    isNew: true,
    isFeatured: true,
    isTrending: true,
    sku: "VM-CLR-274K",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Ultra-crisp 4K IPS panel with 99% DCI-P3 wide color gamut, 90W USB-C Power Delivery single-cable laptop connection, and built-in height/pivot adjustable stand.",
    features: [
      "3840 x 2160 IPS 4K Panel @ 60Hz with HDR400",
      "99% DCI-P3, 100% sRGB Factory Color Calibrated (Delta E < 1.5)",
      "90W USB-C Power Delivery hub with 4x USB-A ports",
      "Pivot, Tilt, Swivel, and Height-adjustable aluminum stand",
      "Low Blue Light & Anti-Glare matte coating"
    ],
    specifications: {
      "Screen Size": "27-inch 16:9",
      "Resolution": "3840 x 2160 UHD",
      "Brightness": "400 cd/m²",
      "Ports": "1x USB-C (90W PD), 2x HDMI 2.0, 1x DP 1.4, 4x USB 3.2",
      "VESA Mount": "100 x 100 mm"
    },
    variants: {
      stand: ["Ergonomic Aluminum Stand", "VESA Arm Adapter Only"]
    }
  },
  {
    id: "prod-5",
    name: "Solid American Walnut Desk Shelf Riser",
    brand: "NordicCraft",
    category: "accessories",
    price: 139.00,
    compareAtPrice: 159.00,
    discount: "-12%",
    rating: 5.0,
    reviewCount: 88,
    stock: 19,
    isNew: false,
    isFeatured: false,
    isTrending: true,
    sku: "NC-WLR-01",
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Handcrafted from sustainable solid American walnut and powder-coated steel legs. Elevates dual monitors to ergonomic eye level while creating clean storage underneath.",
    features: [
      "100% Solid American Walnut wood with natural oil finish",
      "Heavy gauge matte black steel support legs with cork padding",
      "Supports up to 100 lbs (45 kg) weight capacity",
      "Integrated aluminum storage tray for pens and accessories"
    ],
    specifications: {
      "Dimensions": "115 x 23 x 11 cm",
      "Weight": "4.2 kg",
      "Material": "Solid Walnut & Powder Coated Steel"
    },
    variants: {
      wood: ["Natural Walnut", "White Oak", "Smoked Ash"]
    }
  },
  {
    id: "prod-6",
    name: "Thunderbolt 4 Quad-Display Modular Dock",
    brand: "HyperLink",
    category: "displays",
    price: 249.00,
    compareAtPrice: 289.00,
    discount: "-13%",
    rating: 4.6,
    reviewCount: 52,
    stock: 0,
    isNew: false,
    isFeatured: false,
    isTrending: false,
    sku: "HL-TB4-14P",
    images: [
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80"
    ],
    description: "14 ports in one solid unibody chassis. Up to 40Gbps data transfer, 100W laptop charging, dual 4K @ 60Hz or single 8K output, and 2.5GbE Ethernet.",
    features: [
      "14 Ports: 3x Thunderbolt 4, 4x USB-A 3.2, 1x HDMI 2.1, 1x DP 1.4, 2.5G LAN, SD/microSD, 3.5mm Audio",
      "100W Host Charging with 180W external power supply",
      "Full Intel Thunderbolt 4 certified"
    ],
    specifications: {
      "Host Connection": "Thunderbolt 4 / USB4",
      "Max Resolution": "Dual 4K @ 60Hz or Single 8K @ 30Hz",
      "Power Output": "100W to host"
    },
    variants: {
      color: ["Space Titanium", "Matte Black"]
    }
  },
  {
    id: "prod-7",
    name: "Custom Coiled Aviator USB-C Cable",
    brand: "Keychronix",
    category: "keyboards",
    price: 34.00,
    compareAtPrice: 42.00,
    discount: "-19%",
    rating: 4.8,
    reviewCount: 310,
    stock: 50,
    isNew: false,
    isFeatured: false,
    isTrending: true,
    sku: "KCX-CAB-AVI",
    images: [
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Double-sleeved braided paracord with Techflex outer layer and detachable 4-pin GX16 metal aviator connector.",
    features: [
      "Detachable GX16 4-pin aviator connector",
      "Double-sleeved PET mesh for durability and shape retention",
      "Gold-plated USB-C to USB-A connectors"
    ],
    specifications: {
      "Coil Length": "15 cm (Coiled) + 1.2 m (Straight)",
      "Connector": "USB-C to USB-A with GX16 Aviator"
    },
    variants: {
      color: ["Cyberpunk Laser", "Monochrome Noir", "Matcha Green"]
    }
  },
  {
    id: "prod-8",
    name: "Aerox Ultra-Lightweight Wireless Gaming Mouse",
    brand: "AeroTech",
    category: "mice",
    price: 79.00,
    compareAtPrice: 99.00,
    discount: "-20%",
    rating: 4.7,
    reviewCount: 164,
    stock: 8,
    isNew: true,
    isFeatured: true,
    isTrending: true,
    sku: "ART-ARX-66",
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Only 59g weight with a solid honeycomb-free shell, flawless 26K DPI optical sensor, optical switches rated for 90 million clicks, and 80 hours battery.",
    features: [
      "59 grams ultra-lightweight structural engineering",
      "PixArt 3395 Optical Sensor (26,000 DPI, 650 IPS)",
      "Optical switch tech eliminates debounce delay",
      "Pure Virgin PTFE smooth glide feet"
    ],
    specifications: {
      "Weight": "59 grams",
      "Sensor": "PixArt 3395",
      "Polling Rate": "1000Hz (Optional 4000Hz dongle)"
    },
    variants: {
      color: ["Chalk White", "Stealth Black"]
    }
  }  },
  {
    id: "prod-9",
    name: "Linear Switch Modder Kit & Lube Station",
    brand: "Keychronix",
    category: "accessories",
    price: 39.00,
    compareAtPrice: 49.00,
    discount: "-20%",
    rating: 4.9,
    reviewCount: 182,
    stock: 35,
    isNew: true,
    isFeatured: true,
    isTrending: false,
    sku: "KCX-LUB-KIT",
    images: ["https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80"],
    description: "Complete mechanical keyboard switch tuning kit.",
    features: ["CNC switch opener", "Krytox 205g0 lube"],
    specifications: { "Material": "Acrylic" },
    variants: { "kit": ["Standard"] }
  },
  {
    id: "prod-10",
    name: "Acoustic Felt Desk Mat",
    brand: "NordicCraft",
    category: "accessories",
    price: 45.00,
    compareAtPrice: 55.00,
    discount: "-18%",
    rating: 4.8,
    reviewCount: 220,
    stock: 60,
    isNew: false,
    isFeatured: true,
    isTrending: true,
    sku: "NC-MAT-XL",
    images: ["https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80"],
    description: "High-density natural merino wool felt desk pad.",
    features: ["Water-resistant", "Non-slip"],
    specifications: { "Size": "900 x 400 mm" },
    variants: { "color": ["Charcoal"] }
  },
  {
    id: "prod-11",
    name: "Studio Vibe 2.0 Desktop Monitor Speakers",
    brand: "Acoustix",
    category: "audio",
    price: 199.00,
    compareAtPrice: 249.00,
    discount: "-20%",
    rating: 4.9,
    reviewCount: 95,
    stock: 12,
    isNew: true,
    isFeatured: true,
    isTrending: true,
    sku: "ACX-SV-20",
    images: ["https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80"],
    description: "Compact near-field reference desktop monitors.",
    features: ["60W RMS", "USB DAC"],
    specifications: { "Power": "60W" },
    variants: { "color": ["Matte White"] }
  },
  {
    id: "prod-12",
    name: "ErgoLift Monitor Arm",
    brand: "ViewMaster",
    category: "displays",
    price: 119.00,
    compareAtPrice: 149.00,
    discount: "-20%",
    rating: 4.8,
    reviewCount: 135,
    stock: 24,
    isNew: false,
    isFeatured: false,
    isTrending: true,
    sku: "VM-ARM-HD",
    images: ["https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=800&auto=format&fit=crop&q=80"],
    description: "Premium counterbalanced gas spring monitor arm.",
    features: ["Supports up to 15kg", "VESA"],
    specifications: { "Max Capacity": "15 kg" },
    variants: { "finish": ["Matte Black"] }

];


];

const MOCK_COUPONS = [
  { code: "SAVE20", discountPercent: 20, description: "20% off entire order", minSpend: 100 },
  { code: "WELCOME10", discountPercent: 10, description: "10% off for new customers", minSpend: 50 },
  { code: "FREESHIP", discountPercent: 0, freeShipping: true, description: "Free standard shipping", minSpend: 40 }
];

const MOCK_SPECIALS = [
  {
    id: "spec-1",
    tag: "SUMMER STUDIO EVENT",
    badge: "20% OFF",
    title: "Apex Pro Wireless Keyboards",
    description: "Solid CNC aluminum chassis with hot-swappable switches & tri-mode wireless.",
    originalPrice: "29.00",
    specialPrice: "83.20",
    code: "SAVE20",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
    link: "pages/product-details.html?id=prod-1",
    bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)"
  },
  {
    id: "spec-2",
    tag: "STUDIO AUDIO DROP",
    badge: "SAVE 0",
    title: "Nova ANC Studio Wireless Headphones",
    description: "40mm custom beryllium drivers with hybrid spatial active noise cancellation.",
    originalPrice: "29.00",
    specialPrice: "79.00",
    code: "STUDIOAUDIO",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    link: "pages/product-details.html?id=prod-2",
    bgGradient: "linear-gradient(135deg, #18181b 0%, #064e3b 100%)"
  },
  {
    id: "spec-3",
    tag: "CREATOR BUNDLE",
    badge: "LIMITED DROP",
    title: "4K Clarity Display + Solid Walnut Riser",
    description: "90W USB-C single-cable dock hub with factory color calibrated 99% DCI-P3 panel.",
    originalPrice: "88.00",
    specialPrice: "49.00",
    code: "CREATORPACK",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
    link: "pages/product-details.html?id=prod-4",
    bgGradient: "linear-gradient(135deg, #1e293b 0%, #312e81 100%)"
  },
  {
    id: "spec-4",
    tag: "ERGONOMIC SPEED",
    badge: "INSTANT 0 OFF",
    title: "ErgoFlow Precision Wireless Mouse",
    description: "MagSpeed electromagnetic scroll wheel with 8,000 DPI Darkfield tracking.",
    originalPrice: "19.00",
    specialPrice: "9.00",
    code: "FLOW20",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80",
    link: "pages/product-details.html?id=prod-3",
    bgGradient: "linear-gradient(135deg, #09090b 0%, #172554 100%)"
  }
];


const MOCK_EVENTS = [
  {
    id: "evt-1",
    title: "Summer Studio Acoustic Drop",
    tagline: "Save up to 25% on Reference ANC Audio",
    date: "Aug 15 – Sep 10, 2026",
    description: "Exclusive bundle deals on Nova ANC Headphones and Studio Vibe reference monitors.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    link: "pages/products.html?category=audio"
  },
  {
    id: "evt-2",
    title: "Ultimate 4K Minimalist Setup Giveaway",
    tagline: "Win a Complete ,500 Studio Desk Overhaul",
    date: "All August & September 2026",
    description: "Every order placed this month is automatically entered into our grand prize draw.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
    link: "pages/products.html"
  }
];

const MOCK_BLOGS = [
  {
    id: "blog-1",
    title: "The Science of Acoustic Keyboard Dampening",
    category: "Hardware Engineering",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
    excerpt: "Discover how poron foam gaskets and solid CNC aluminum chassis transform high-pitched plastic clatter into deep, satisfying thock."
  },
  {
    id: "blog-2",
    title: "Ergonomic Desk Hygiene: Designing Workspaces for Focus",
    category: "Ergonomics & Health",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
    excerpt: "Neutral wrist angles, eye-level monitor height with solid walnut risers, and the physiological impact on tendon fatigue."
  },
  {
    id: "blog-3",
    title: "Single-Cable Studio: How 90W USB-C PD Eliminates Chaos",
    category: "Studio Workflow",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80",
    excerpt: "Consolidate power charging, 4K 60Hz video streaming, peripheral hubs, and Gigabit LAN into a single stealth cable."
  }
];
