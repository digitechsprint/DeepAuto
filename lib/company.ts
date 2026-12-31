/**
 * Deep Auto Electricals Pvt. Ltd. — website content.
 * Source: approved document "DAEPL Website Content".
 * Items marked CONFIRM need sign-off from DAEPL before launch.
 */

export const company = {
  name: "Deep Auto Electricals Pvt. Ltd.",
  short: "DAEPL",
  tagline: "Trust On Quality",
  founded: "November 1998",
  since: 1998,
  certifications: "IATF 16949:2016, ISO 9001:2015 & ISO 14001:2015 Certified",
  address: ["Khasra No. 23/8, 23/9, Samaypur Ext. Industrial Area,", "Badli Station Road, Opp. Yadav Nagar,", "Delhi – 110042, India"],
  addressLine: "Khasra No. 23/8, 23/9, Samaypur Ext. Industrial Area, Badli Station Road, Opp. Yadav Nagar, Delhi – 110042",
  phone: "+91 93124 30747",
  phoneHref: "tel:+919312430747",
  // CONFIRM: WhatsApp Business number (MD's mobile used until confirmed).
  whatsappHref: "https://wa.me/919312430747?text=Hello%20DAEPL%2C%20I%20would%20like%20to%20know%20more%20about%20your%20products.",
  email: "md@deepautoelectricals.com",
  website: "www.deepautoelectricals.com",
  hours: "Monday–Saturday | 9:00 AM–5:30 PM",
};

/** Contact for new business, quotations and partnerships. */
export const salesContact = {
  name: "Mr. Deepak Aggarwal", role: "Managing Director · Sales & Marketing",
  phone: "+91 93124 30747", alt: "+91 93101 92290", email: "md@deepautoelectricals.com",
};

/** Managing Director, as signed in the About page message. */
export const managingDirector = { name: "Mr. Deepak Aggarwal", role: "Managing Director & Marketing Head" };

export const img = {
  autoCrimping: "/images/site/auto-crimping.webp",
  crimpDie: "/images/site/crimp-die.webp",
  wireStripping: "/images/site/wire-stripping.webp",
  wireStrippingTall: "/images/site/wire-stripping-tall.webp",
  harnessTaping: "/images/site/harness-taping.webp",
  pressDie: "/images/site/press-die.webp",
  toolRoomMilling: "/images/site/tool-room-milling.webp",
  meetingRoom: "/images/site/meeting-room.webp",
  assemblyHall: "/images/site/assembly-hall.webp",
  womenLine: "/images/site/women-line.webp",
  womenTall: "/images/site/women-assembly-tall.webp",
  harnessOperator: "/images/site/harness-operator.webp",
  microscope: "/images/site/microscope.webp",
  wireSectionTester: "/images/site/wire-section-tester.webp",
  wireCutting: "/images/site/wire-feed-2.webp",
  crimping: "/images/site/crimping-operators.webp",
  powerPress: "/images/site/power-press-hall-2.webp",
  welding: "/images/site/spot-welding-2.webp",
  moulding: "/images/facility/moulding.jpg",
  mouldingGroup: "/images/site/cable-cutting-machine.webp",
  toolRoom: "/images/site/tool-room-edm-2.webp",
  office: "/images/site/office-desks.webp",
  shopFloor: "/images/site/assembly-line-2.webp",
  harnessFloor: "/images/site/assembly-line-2.webp",
  storage: "/images/site/material-store-aisle.webp",
  lab: "/images/site/profile-projector.webp",
  labInstruments: "/images/site/projector-terminal-2.webp",
  labTesting: "/images/site/caliper-check.webp",
  women: "/images/site/women-assembly.webp",
  certIatf: "/images/certificates/iatf.jpg",
  certIso: "/images/certificates/iso.jpg",
  certIso14001: "/images/certificates/iso-14001.jpg",
};

export type Product = { slug: string; name: string; image: string };

export type Category = {
  slug: string; number: string; name: string; tagline: string; summary: string;
  image: string; photo: string; products: Product[];
};

export const categories: Category[] = [
  { slug: "wire-harnesses", number: "01", name: "Wire Harnesses", tagline: "Lighting, instrumentation & ADAS", summary: "We manufacture assembly wire harnesses for head lamps, tail lamps, winkers, meters and ADAS modules. Our manufacturing processes encompass wire cutting, stripping, crimping, sealing and in-house testing to ensure that each assembly meets the specified application requirements and customer specifications.", image: "/images/products/headlamp-harness.jpg", photo: "/images/site/wire-stripping.webp", products: [{ slug: "head-lamp-harness", name: "Head lamp assembly", image: "/images/products/headlamp-harness.jpg" },{ slug: "tail-lamp-harness", name: "Tail lamp assembly", image: "/images/products/taillamp-harness.jpg" },{ slug: "winker-harness", name: "Winker assembly", image: "/images/products/winker-harness.jpg" },{ slug: "meter-harness", name: "Meter assembly", image: "/images/products/meter-harness.jpg" },{ slug: "adas-harness", name: "ADAS assembly", image: "/images/products/adas-harness.jpg" }]},
  { slug: "terminals", number: "02", name: "Electrical Terminals", tagline: "In chain and loose", summary: "Our electrical terminal range includes female, flag and male terminals, manufactured using progressive tools designed and developed in our own tool room. This in-house tooling capability builds on the terminal manufacturing expertise with which Deep Auto Electricals began its journey in 1998.", image: "/images/products/male-female-terminals.jpg", photo: "/images/site/press-die.webp", products: [{ slug: "female-flag-terminals", name: "Flag & Contact Terminal", image: "/images/products/female-flag-terminals.jpg" },{ slug: "male-female-terminals", name: "Male & female", image: "/images/products/male-female-terminals.jpg" }]},
  { slug: "sheet-metal", number: "03", name: "Sheet Metal Components", tagline: "Pressed, formed & welded", summary: "We manufacture CRCA, chamber and compounding sheet metal components through a combination of pressing, forming and spot or projection welding operations. These processes are supported by in-house tooling capabilities, enabling greater control over manufacturing requirements.", image: "/images/products/crca-sheet-metal.jpg", photo: "/images/site/spot-welding-2.webp", products: [{ slug: "crca-chamber-parts", name: "CRCA & chamber", image: "/images/products/crca-sheet-metal.jpg" },{ slug: "compounding-parts", name: "Compounding parts", image: "/images/products/compounding-sheet-metal.jpg" }]},
  { slug: "plastic-moulding", number: "04", name: "Plastic Moulded Parts", tagline: "35–180 ton injection moulding", summary: "Our plastic moulding capabilities include the manufacture of injection-moulded housings, holders and other components using machines ranging from 35 to 180 tonnes. Moulds are developed and maintained in our in-house tool room to support production requirements.", image: "/images/products/moulded-parts.jpg", photo: "/images/facility/moulding.jpg", products: [{ slug: "moulded-parts", name: "Moulded parts", image: "/images/products/moulded-parts.jpg" }]},
];

export const allProducts = categories.flatMap((category) => category.products.map((product) => ({ ...product, category })));

export const stats = [
  { value: 100, suffix: "+", label: "Machines", text: "Across six manufacturing processes" },
  { value: 44, suffix: "", label: "Crimping machines", text: "Semi-automatic · Regenato & Sai Paradise" },
  { value: 15, suffix: "", label: "Power presses", text: "Auto & semi-auto · 5 to 30 ton" },
  { value: 6, suffix: "", label: "Moulding machines", text: "Injection moulding · 35 to 180 ton" },
];

export const machineGroups = [
  {
    title: "Fully Automatic Wire cutting, stripping & terminal crimping", image: img.wireCutting, total: 14,
    rows: [
      ["Wire cutting & stripping","07","Machine Maker"],
      ["Wire cutting, stripping & terminal crimping","05","Machine Maker"],
      ["Wire cutting, stripping & terminal crimping","02","Crimpton"],
    ],
  },
  {
    title: "Terminal & joint crimping", image: img.crimping, total: 60,
    rows: [
      ["Semi-automatic crimping","60","Regenato"],
    ],
  },
  {
    title: "Auto & semi-auto power presses", image: img.powerPress, total: 15,
    rows: [
      ["Power press 25 / 30 ton","02 / 02","Devson / Micron"],
      ["Power press 5 / 10 ton","03 / 08","Dadiala / Devson"],
    ],
  },
  {
    title: "Spot, projection welding & heat sealing", image: img.welding, total: 23,
    rows: [
      ["Spot / projection welding","03 / 01","Amit Co."],
      ["Heat sealing","19","Bittu Trading"],
    ],
  },
  {
    title: "Plastic injection moulding", image: img.mouldingGroup, total: 6,
    rows: [
      ["Moulding machine 90 / 150 / 180 ton","01 / 01 / 01","Nippo, SH, L&T"],
      ["Moulding machine 35 / 50 ton","02 / 01","Romax, Nippo"],
    ],
  },
  {
    title: "In-house tool room", image: img.toolRoom, total: 5,
    rows: [
      ["Electrical discharge machine (EDM)","01","Press Match"],
      ["Milling / surface grinder","01 / 03","PMT / Guru Arjun"],
    ],
  },
];

export const labEquipment = [
  { name: "Profile projector", use: "Dimensional inspection of terminals, parts and dies." },
  { name: "Crimp cross-section analysis", use: "Verification of crimp height and cross-section ratio." },
  { name: "Push-pull tester", use: "Portable testing of crimp pull force." },
  { name: "Harness tester", use: "Electrical testing of wire harnesses." },
  { name: "Coating / plating thickness tester", use: "Measurement of plating thickness on terminals." },
  { name: "Rockwell hardness tester", use: "Hardness testing of raw material and die plates." },
  { name: "Salt spray chamber", use: "Corrosion resistance testing." },
  { name: "Lux meter", use: "Illumination checks for lighting assemblies." },
  { name: "Magnification inspection", use: "Visual inspection of crimps and surface finish." },
];

export const qualityLab = [
  { name: "Profile projector", use: "Dimensional inspection of terminals, parts and dies." },
  { name: "Crimp cross-section analysis", use: "Crimp height and cross-section ratio verification." },
  { name: "Push-pull tester", use: "Portable crimp pull-force testing." },
  { name: "Harness tester", use: "Electrical testing of wire harnesses." },
  { name: "Coating / plating thickness tester", use: "Plating thickness checks on terminals." },
  { name: "Rockwell hardness tester", use: "Hardness checks for raw material and die plates." },
  { name: "Lux meter", use: "Illumination checks for lighting assemblies." },
  { name: "Magnification inspection", use: "Visual inspection of crimps and finish." },
];

export const milestones = [
  { year: "1998", title: "Founded", text: "Deep Auto Electricals was established in November 1998, marking the beginning of its manufacturing journey with a dedicated focus on electrical terminal production." },
  { year: "2003", title: "Progressive tooling", text: "Introduced progressive tooling for terminal manufacturing, with tool designs developed in-house using internal CAD drawings, strengthening design and manufacturing capabilities." },
  { year: "2008", title: "Wire harness & sheet metal", text: "Expanded its manufacturing portfolio to include wire harnesses and sheet metal components, extending its capabilities to serve both existing customers and new business requirements." },
  { year: "2012", title: "New customers", text: "Continued business expansion by developing new customer relationships and extending the reach of its established manufacturing capabilities across the industry." },
  { year: "2016", title: "Automation & laboratory", text: "Introduced automation into wire harness and terminal manufacturing processes to enhance production capabilities. Established an in-house laboratory and achieved ISO 9001 certification for the first time, marking an important step in its quality management journey." },
  { year: "2019", title: "Certified growth", text: "Successfully renewed its ISO 9001, IATF 16949 and ISO 14001 certifications, reinforcing its commitment to quality standards during a period of significant business growth." },
  { year: "2021", title: "ADAS & two-wheeler", text: "Expanded its business development initiatives by approaching new customers for ADAS applications and two-wheeler wire harness requirements, exploring opportunities in these automotive segments." },
  { year: "2023", title: "New harness plant", text: "Established a new manufacturing facility dedicated to wire harness production, further strengthening its manufacturing infrastructure and expanding its operational capabilities." },
  { year: "2024", title: "Certificates renewed", text: "Successfully renewed its IATF 16949:2016, ISO 9001:2015 and ISO 14001:2015 certifications through Quality Austria, with all certifications valid through 2027." },
];

export const roadmap = [
  { year: "2022–23", title: "ERP Data System", text: "Introduce a service-based Enterprise Resource Planning (ERP) system across operations to streamline processes, strengthen data management and improve operational coordination." },
  { year: "2023–24", title: "New Unit & EMS", text: "Establish an additional manufacturing unit and introduce an Environmental Management System (EMS) to support infrastructure development and strengthen environmental management practices." },
  { year: "2024–25", title: "5S & Safety", text: "Focus on reducing inventory levels, strengthening 5S practices and improving workplace safety to promote greater operational efficiency and a well-organised working environment." },
  { year: "2025–26", title: "Plant Resources", text: "Augment existing resources to better support plant operations, strengthen manufacturing capabilities and ensure effective utilisation of available infrastructure." },
  { year: "2026–27", title: "Plant Expansion", text: "Expand the production capacity of existing manufacturing plants to accommodate increasing operational requirements and support the company's growth objectives." },
  { year: "2027–28", title: "Domestic & Export", text: "Strengthen the company's domestic market presence by developing new customer relationships across India, while exploring opportunities to establish and expand its presence in export markets." },
];

export const vision = [
  { title: "Globally recognised", text: "To become one of the leading, globally recognised organisations in the automotive sector through effective leadership, continuous technical upgradation and close alignment with customer requirements in wiring harness and sheet metal products." },
  { title: "First choice", text: "To consistently be the first choice of our customers by establishing and strengthening a robust quality system—creating pride among our employees and suppliers." },
  { title: "Responsible", text: "To fulfil our social and civil responsibilities while creating and maintaining a safe and healthy working environment." },
];

export const qualityPolicy = "Deep Auto Electricals is committed to enhance customer satisfaction through continual improvement in all its products and services.";

export const qualityAspects = [
  { number: "01", title: "Product launch", text: "Standards, specifications and standard operating procedures are established for products. Process FMEA (PFMEA) is prepared for every product to identify and address potential process risks." },
  { number: "02", title: "Quality assets", text: "Process controls, inspection methods and testing methods support manufacturing quality. Standardisation and horizontal deployment help share relevant practices across processes." },
  { number: "03", title: "Part inspection", text: "Eye-sequence inspection. Visualisation and clear communication on the shop floor are also highlighted as part of the quality approach." },
];

export const certificates = [
  { code: "IATF 16949:2016", title: "Automotive Quality Management System", image: img.certIatf, details: [["Registration No.","T-08040/0"],["IATF Registration No.","0543561"],["Issued","09 September 2024"],["Valid until","08 September 2027"]] },
  { code: "ISO 9001:2015", title: "Quality Management System", image: img.certIso, details: [["Registration No.","Q-20826/0"],["First issued","29 June 2016"],["Issued","09 September 2024"],["Valid until","08 September 2027"]] },
  { code: "ISO 14001:2015", title: "Environmental Management System", image: img.certIso14001, details: [["Certificate No.", "1895/DEE14A"], ["First issued", "24 July 2026"], ["Issued","24 July 2026"],["Valid until","23 July 2029"]] },
];

export const strengths = [
  { title: "In-house Development", text: "Terminals, stamping, moulding and harness assembly capabilities are part of our manufacturing set-up, helping us coordinate key processes and maintain control over quality, cost and delivery." },
  { title: "In-house Tool Room", text: "Our tool room supports mould and die making, backed by in-house design capability and the ability to maintain tooling for production requirements." },
  { title: "Fast Development", text: "We focus on moving new product requirements efficiently from customer drawing to sample, supporting product development and validation timelines." },
  { title: "Flexible To You", text: "We remain responsive to customer-specific requirements and changes in production schedules, wherever operationally feasible." },
  { title: "Poka-Yoke", text: "Error-proofing practices are incorporated into manufacturing processes to help prevent mistakes and support consistent output." },
  { title: "Immediate Response", text: "Our teams aim to provide quick, direct communication, including access to decision makers when a requirement needs attention." },
  { title: "Committed delivery", text: "We place strong emphasis on meeting agreed commitments for quality, cost and delivery." },
  { title: "Skilled team", text: "Our experienced team members receive structured training to strengthen process knowledge, practical skills and quality awareness." },
  { title: "Talented, Innovative Team", text: "A talented and forward-looking team brings fresh ideas and an improvement-oriented approach to day-to-day work." },
  { title: "Reasonable Cost", text: "We work towards competitive pricing while maintaining the quality standards required for each product." },
];

export const directCustomers = [
  "FIEM",
  "NOVUS HI-TECH",
  "NAPINO",
  "NEOLITE",
  "JNS",
  "JAY",
  "NEOKRAFT GLOBAL",
  "INDIGRID TECHNOLOGY",
  "UM AUTO",
  "BEAM INFOTECH",
  "LUMAX",
];

export const oemBrands = [
  "Suzuki",
  "Honda",
  "Hero",
  "TVS",
  "Royal Enfield",
  "Mahindra",
  "Tata",
  "Eicher",
  "JCB",
  "Nissan",
  "Mercedes-Benz",
  "Volvo",
  "MAN",
  "Piaggio",
  "General Motors",
];

/** `point` is the office's exact spot. The branch has no Google listing, so its `query` is the same spot. */
export type Plant = { slug: string; name: string; city: string; address: string; lines?: string[]; query: string; point?: string };

export const plants: Plant[] = [
  {
    slug: "samaypur", name: "Head office", city: "Samaypur",
    address: "Khasra No. 23/8, 23/9, Samaypur Ext. Industrial Area, Badli Station Road, Opp. Yadav Nagar, Delhi – 110042", query: "Deep Auto Electricals Pvt Ltd, Samaypur, Delhi 110042", point: "28.7472613,77.1413641",
  },
  {
    slug: "kharkhoda", name: "Branch Office – Unit-II", city: "Kharkhoda",
    address: "Building No./Flat No. Khewat No. 385, Khata No. 433, Firozpur Bhangar, Industrial Model Township, Kharkhoda, District Sonipat, Haryana – 131402",
    lines: ["Building No./Flat No. Khewat No. 385", "Khata No. 433, Firozpur Bhangar", "Industrial Model Township", "Kharkhoda, District Sonipat, Haryana – 131402"],
    query: "28.829808,76.9762219", point: "28.829808,76.9762219",
  },
];

export const facilities = [
  { title: "Shop floor", image: img.shopFloor, points: ["Maintaining good 5S practices and a clean shop-floor environment.","Displaying work instructions and standard operating procedures (SOPs) in the local language to support clear understanding.","Managing material flow through identification systems and job cards."] },
  { title: "Material storage", image: img.storage, points: ["Following FIFO practices for material identification and traceability.","Using colour-coded material identification to support clear segregation.","Following material-handling SOPs."] },
  { title: "Office", image: img.office, points: ["Maintaining good 5S practices and a clean office environment.","Experienced staff focused on customer satisfaction.","A flexible team that works to respond to customer requirements."] },
];

export type Job = {
  slug: string; title: string; department: string; plant: string;
  experience: string; openings: number; summary: string;
};

export const jobs: Job[] = [
  { slug: "crimping-machine-operator", title: "Crimping Machine Operator", department: "Production", plant: "Samaypur", experience: "0–3 years", openings: 6, summary: "Operate semi-automatic crimping machines on wire harness production lines. Follow work instructions and carry out the required quality checks during production." },
  { slug: "quality-inspector", title: "Quality Inspector", department: "Quality", plant: "Samaypur", experience: "2–4 years", openings: 2, summary: "Carry out incoming, in-process and final inspections. Support IATF 16949 documentation and customer audits as required." },
  { slug: "tool-room-engineer", title: "Tool Room Engineer", department: "Tool Room", plant: "Samaypur", experience: "3–6 years", openings: 1, summary: "Design, build and maintain progressive tools, dies and moulds using EDM, milling and surface-grinding equipment." },
  { slug: "moulding-machine-operator", title: "Moulding Machine Operator", department: "Production", plant: "Kharkhoda", experience: "1–3 years", openings: 3, summary: "Operate injection moulding machines ranging from 35 to 180 ton and ensure that components meet dimensional and visual standards." },
];
