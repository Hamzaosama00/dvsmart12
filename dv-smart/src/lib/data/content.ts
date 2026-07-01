// Centralized data for DV Smart website
// All real industrial photography sourced via image search

export const companyInfo = {
  name: "DV Smart",
  owner: "Ayaz",
  tagline: "Engineering Smarter Solutions for Tomorrow.",
  email: "info@dvsmart.com.pk",
  phone: "+92 300 1234567",
  whatsapp: "+92 300 1234567",
  address: "Plot 24, Industrial Estate, Hayatabad, Peshawar, KP, Pakistan",
  hours: "Mon - Sat: 9:00 AM - 6:00 PM",
};

export const heroImage = "https://sfile.chatglm.cn/images-ppt/96107579f03f.jpg";
export const heroImageAlt = "https://sfile.chatglm.cn/images-ppt/bc952d407bee.jpeg";

export const aboutImage = "https://sfile.chatglm.cn/images-ppt/a322d4c23d69.jpg";
export const aboutImageAlt = "https://sfile.chatglm.cn/images-ppt/721cd6918b44.png";

export const stats = [
  { value: 50, suffix: "+", label: "Machines Delivered" },
  { value: 100, suffix: "+", label: "Happy Clients" },
  { value: 10, suffix: "+", label: "Industries Served" },
  { value: 24, suffix: "/7", label: "Nationwide Support" },
];

export const machines = [
  {
    id: "solar-auto-cleaning",
    name: "Solar Auto Cleaning Machine",
    tagline: "Automated solar panel cleaning for maximum energy yield",
    description:
      "Our flagship Solar Auto Cleaning Machine is engineered to keep large-scale solar installations operating at peak efficiency. Using precision water-spray nozzles, soft-bristle rotary brushes, and an intelligent rail-based drive system, it removes dust, pollen, and bird debris without scratching tempered glass panels. An onboard controller schedules cleaning cycles at dawn or dusk to minimize water evaporation and energy loss, while IoT connectivity lets facility managers monitor cleanliness scores and machine health remotely. Designed for Pakistan's high-dust environments, it reduces manual cleaning costs by up to 80% and recovers up to 12% of lost generation capacity.",
    image: "https://sfile.chatglm.cn/images-ppt/282e054aa71c.png",
    features: [
      "Automated rail-guided cleaning cycles",
      "Soft-bristle rotary brushes, zero panel damage",
      "Low-water consumption with recycling option",
      "Remote IoT monitoring and scheduling",
      "Compatible with rooftop and ground-mount arrays",
      "Solar-powered self-supply, no grid needed",
    ],
    flagship: true,
  },
  {
    id: "smart-vending",
    name: "Smart Vending Machine",
    tagline: "Cashless, connected, intelligent retail at scale",
    description:
      "The DV Smart Vending platform brings modern retail intelligence to any location. Each machine ships with a 21.5-inch Full HD touchscreen, cashless payment (card, QR, mobile wallets), real-time inventory tracking, and a cloud dashboard that flags low-stock situations before they happen. Energy-efficient compressor logic and LED interior lighting keep operating costs low, while the tempered glass front and reinforced steel body withstand high-traffic public environments. Ideal for hospitals, universities, office towers, transit hubs, and retail chains.",
    image: "https://sfile.chatglm.cn/images-ppt/98bbcb3f7ef2.webp",
    features: [
      "21.5-inch Full HD interactive touchscreen",
      "Cashless: card, QR, mobile wallets",
      "Real-time cloud inventory dashboard",
      "Energy-efficient compressor & LED lighting",
      "Anti-vandalism reinforced steel body",
      "Remote diagnostics and over-the-air updates",
    ],
    flagship: false,
  },
  {
    id: "industrial-automation",
    name: "Industrial Automation Machine",
    tagline: "PLC-driven systems that modernize legacy production lines",
    description:
      "DV Smart designs and deploys turnkey industrial automation solutions built around PLCs, servo drives, machine vision, and SCADA dashboards. From pick-and-place cells and packaging lines to multi-stage assembly and quality inspection stations, every system is engineered for reliability, safety, and uptime. Our engineers integrate with existing ERP/MES systems and provide full HMI programming, electrical panel building, on-site commissioning, and operator training — so your line is back in production with minimum disruption.",
    image: "https://sfile.chatglm.cn/images-ppt/216069b2cde5.jpg",
    features: [
      "PLC, servo, and stepper motion control",
      "Machine vision inspection and rejection",
      "SCADA dashboards with historical logging",
      "ERP / MES integration via OPC-UA",
      "Custom HMI programming and electrical panels",
      "On-site commissioning and operator training",
    ],
    flagship: false,
  },
  {
    id: "custom-manufacturing",
    name: "Custom Machine Manufacturing",
    tagline: "Bespoke engineering solutions for your unique process",
    description:
      "When an off-the-shelf machine won't fit your process, our custom engineering team builds one that will. We start with a deep-dive consultation to map your workflow, bottlenecks, and KPIs, then deliver a fully documented design package — CAD models, BOM, electrical schematics, and simulation results — before a single component is cut. Our in-house CNC, fabrication, and assembly cells manufacture the machine under one roof, followed by FAT, installation, and post-launch support. The result is a solution that fits your process exactly, not the other way around.",
    image: "https://sfile.chatglm.cn/images-ppt/09873fea8b40.jpg",
    features: [
      "Process consulting and workflow mapping",
      "Full CAD / CAM / simulation design package",
      "In-house CNC, fabrication, and assembly",
      "Factory Acceptance Testing (FAT) before delivery",
      "Installation, commissioning, and operator training",
      "12-month warranty + lifetime spares support",
    ],
    flagship: false,
  },
];

export const features = [
  {
    icon: "Settings",
    title: "Custom Engineering",
    description:
      "Every machine begins with a deep-dive into your process. We engineer solutions that fit your workflow, not the other way around.",
  },
  {
    icon: "Target",
    title: "Precision Manufacturing",
    description:
      "In-house CNC, fabrication, and assembly cells hold tight tolerances on every component — so your machine performs consistently for years.",
  },
  {
    icon: "ShieldCheck",
    title: "Premium Quality Materials",
    description:
      "We source certified steel, food-grade stainless, and industrial-grade electronics from trusted suppliers, never compromising on durability.",
  },
  {
    icon: "Headset",
    title: "Professional Support",
    description:
      "Our engineers are reachable by phone, WhatsApp, and email. Most issues are resolved remotely; on-site visits are scheduled within 48 hours.",
  },
  {
    icon: "MapPin",
    title: "Nationwide Installation",
    description:
      "From Karachi to Peshawar, our installation crews deliver, install, and commission machines across all four provinces of Pakistan.",
  },
  {
    icon: "Wrench",
    title: "After-Sales Service",
    description:
      "A 12-month warranty, lifetime spares support, and annual maintenance contracts keep your investment running long after handover.",
  },
];

export const process = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We sit down with your team to understand the workflow, bottlenecks, and KPIs that matter. The output is a written brief and a clear scope of work.",
  },
  {
    step: "02",
    title: "Engineering Design",
    description:
      "Our mechanical, electrical, and software engineers produce CAD models, simulations, BOM, and schematics — reviewed with you before any metal is cut.",
  },
  {
    step: "03",
    title: "Manufacturing",
    description:
      "In-house CNC, fabrication, painting, and assembly cells build the machine under one roof, with quality checks at every stage of production.",
  },
  {
    step: "04",
    title: "Quality Testing",
    description:
      "Every machine undergoes Factory Acceptance Testing (FAT) — running cycles under load, measuring tolerances, and validating safety interlocks.",
  },
  {
    step: "05",
    title: "Installation",
    description:
      "Our crew delivers, installs, integrates with your line, and runs Site Acceptance Testing (SAT) before handing the machine over to your operators.",
  },
  {
    step: "06",
    title: "Maintenance & Support",
    description:
      "After-sales support includes a 12-month warranty, lifetime spares, remote diagnostics, and optional Annual Maintenance Contracts (AMC).",
  },
];

export const projects = [
  {
    name: "Hyderabad Solar Farm Cleaning Fleet",
    machine: "Solar Auto Cleaning Machine",
    industry: "Solar Energy",
    location: "Hyderabad, Sindh",
    description:
      "Deployed 8 rail-guided cleaning units across a 12 MW solar farm. Recovered 11.4% of lost generation capacity within the first quarter.",
    image: "https://sfile.chatglm.cn/images-ppt/e42c05f0e6de.jpg",
  },
  {
    name: "Lahore Beverages Packaging Line",
    machine: "Industrial Automation Machine",
    industry: "Manufacturing",
    location: "Lahore, Punjab",
    description:
      "Designed and installed a vision-guided pick-and-place cell that lifted line throughput by 32% while reducing rejection rate to under 0.4%.",
    image: "https://sfile.chatglm.cn/images-ppt/37e9db9eab0c.jpg",
  },
  {
    name: "Karachi Warehouse Conveyor System",
    machine: "Industrial Automation Machine",
    industry: "Warehousing & Logistics",
    location: "Karachi, Sindh",
    description:
      "Engineered a 120-meter modular conveyor with zone-control routing and SCADA monitoring — cut order-picking time by 38%.",
    image: "https://sfile.chatglm.cn/images-ppt/b1f6e5b882a3.jpg",
  },
  {
    name: "Islamabad Hospital Smart Vending Network",
    machine: "Smart Vending Machine",
    industry: "Hospitals",
    location: "Islamabad, ICT",
    description:
      "Rolled out 24 smart vending units across a hospital campus with cashless payment and real-time inventory — 99.4% uptime in year one.",
    image: "https://sfile.chatglm.cn/images-ppt/d5026b924720.png",
  },
  {
    name: "Faisalabad Food Processing Line",
    machine: "Custom Machine Manufacturing",
    industry: "Food Processing",
    location: "Faisalabad, Punjab",
    description:
      "Built a custom stainless-steel dosing and sealing machine for a snack foods brand — met food-grade compliance and doubled daily output.",
    image: "https://sfile.chatglm.cn/images-ppt/fe60699c4cfa.png",
  },
  {
    name: "Multan Textile Automation Upgrade",
    machine: "Industrial Automation Machine",
    industry: "Manufacturing",
    location: "Multan, Punjab",
    description:
      "Retrofitted legacy looms with PLC-based tension control and HMI dashboards — extended machine life by 7 years without capital replacement.",
    image: "https://sfile.chatglm.cn/images-ppt/e78cce1e6581.jpg",
  },
];

export const industries = [
  { icon: "Sun", name: "Solar Energy", description: "Cleaning & monitoring systems for utility-scale solar farms" },
  { icon: "Factory", name: "Manufacturing", description: "Automation cells, packaging lines, and inspection systems" },
  { icon: "ShoppingCart", name: "Retail", description: "Smart vending machines and self-checkout solutions" },
  { icon: "Building2", name: "Factories", description: "Turnkey PLC, SCADA, and HMI modernization programs" },
  { icon: "Wheat", name: "Agriculture", description: "Automated sorting, dosing, and irrigation control systems" },
  { icon: "Warehouse", name: "Warehouses", description: "Conveyors, zone routing, and WMS-integrated automation" },
  { icon: "HeartPulse", name: "Hospitals", description: "Cashless vending, sterile-line automation, and tracking" },
  { icon: "GraduationCap", name: "Educational Institutions", description: "Campus vending and lab automation equipment" },
  { icon: "HardHat", name: "Construction", description: "Custom material handling and site automation systems" },
  { icon: "UtensilsCrossed", name: "Food Processing", description: "Food-grade dosing, sealing, and inspection machines" },
];

export const testimonials = [
  {
    name: "Imran Yousuf",
    company: "Operations Director, Hyderabad Solar Park",
    rating: 5,
    review:
      "DV Smart's cleaning fleet recovered over 11% of our lost generation within the first quarter. The machines are reliable, the support is responsive, and the IoT dashboard gives our team complete visibility. A genuinely professional engineering partner.",
    photo: "https://sfile.chatglm.cn/images-ppt/c212a26aa8e2.jpg",
  },
  {
    name: "Ayesha Khan",
    company: "CEO, Lahore Beverages Pvt Ltd",
    rating: 5,
    review:
      "The pick-and-place cell DV Smart built for us lifted throughput by 32%. Ayaz and his team understood our line on day one and delivered exactly what was promised — on time, on budget, and beyond spec.",
    photo: "https://sfile.chatglm.cn/images-ppt/0161f38b0f2d.jpg",
  },
  {
    name: "Bilal Ahmed",
    company: "Plant Manager, Multan Textiles",
    rating: 5,
    review:
      "We were about to write off six legacy looms. DV Smart retrofitted them with PLC tension control and HMI dashboards instead — extending their life by an estimated seven years. That is real engineering value.",
    photo: "https://sfile.chatglm.cn/images-ppt/b405ffe86385.jpg",
  },
  {
    name: "Sana Malik",
    company: "Procurement Head, Islamabad Hospital Network",
    rating: 5,
    review:
      "Rolling out 24 vending units across our campus used to be a logistical nightmare. DV Smart delivered, installed, and trained our staff in under three weeks. Cashless payment works flawlessly. Highly recommended.",
    photo: "https://sfile.chatglm.cn/images-ppt/537c645a7b89.jpg",
  },
];

export const faqs = [
  {
    question: "What machines do you manufacture?",
    answer:
      "DV Smart designs and manufactures four core product lines: Solar Auto Cleaning Machines, Smart Vending Machines, Industrial Automation Machines, and fully custom-built machines for unique processes. Within each line we offer multiple sizes, configurations, and feature sets — so the machine you receive is matched to your specific use case rather than forced into a one-size-fits-all model.",
  },
  {
    question: "Can machines be customized?",
    answer:
      "Yes — customization is at the heart of what we do. Every machine we ship can be tailored in size, capacity, material (including food-grade stainless steel), control system (PLC, servo, vision), HMI language, connectivity (IoT, SCADA, ERP), and finish. For unique workflows that no standard machine can serve, our custom engineering team designs a bespoke solution from the ground up.",
  },
  {
    question: "Do you provide installation?",
    answer:
      "Absolutely. Every machine order includes delivery, on-site installation, integration with your existing line, and Site Acceptance Testing (SAT). Our installation crews operate across all four provinces of Pakistan and most installations are completed within 2–5 working days depending on machine complexity.",
  },
  {
    question: "What is the delivery time?",
    answer:
      "Standard machines typically ship within 4–6 weeks of order confirmation. Custom-engineered machines usually take 8–14 weeks depending on design complexity, fabrication load, and FAT scheduling. We provide a firm delivery date in every quotation and send weekly progress updates so you can plan your line around our delivery.",
  },
  {
    question: "Do you offer maintenance services?",
    answer:
      "Yes. Every machine ships with a 12-month warranty covering parts and labor. Beyond the warranty period we offer Annual Maintenance Contracts (AMC), on-call service visits, remote diagnostics, and lifetime spare-parts support. Most remote issues are resolved within hours; on-site visits are scheduled within 48 hours anywhere in Pakistan.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "The fastest way is to use the Contact form on this page — include your company name, machine requirement, expected budget, and any deadline. Our sales team responds within one business day with a follow-up call and a draft quotation. You can also call or WhatsApp us directly at +92 300 1234567.",
  },
];
