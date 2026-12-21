import classicalDivisionPhoto from "@/assets/v-belts/classical-clean.jpg";
import bandedPhoto from "@/assets/v-belts/banded-clean.jpg";
import narrowPhoto from "@/assets/v-belts/narrow-clean.jpg";
import rbInternationalLogo from "@/assets/rb-logo.jpeg";

const imageDescriptions: Record<string, string> = {
  "/product-images/linear-motion/ball-screws-1280.webp": "Industrial ball screws for precision linear motion",
  "/product-images/linear-motion/linear-guideways-1280.webp": "Linear guideways and carriages for automation equipment",
  "/product-images/robotics/tgp-series-1280.webp": "TGP precision positioning stage for industrial automation",
  "/product-images/motors-and-drives/servo-motors-and-drives-1280.webp": "Industrial servo motors and drives",
  "/product-images/threadlockers/high-strength-threadlockers-1280.webp": "High strength industrial threadlocking adhesive",
  "/product-images/threadlockers/medium-strength-threadlockers-1280.webp": "Medium strength threadlocking adhesive",
  "/product-images/structural/two-part-epoxies-1280.webp": "Two part structural epoxy adhesives",
  "/product-images/sealants/rtv-silicone-sealants-1280.webp": "Industrial RTV silicone sealants",
  [classicalDivisionPhoto]: "Classical wrapped V-belts for industrial drive systems",
  "/product-images/division-cards/cogged-v-belts.png": "Raw-edge cogged V-belts with notched inner profiles",
  [bandedPhoto]: "Banded V-belts with multiple belt sections joined together",
  [narrowPhoto]: "Narrow-profile drive belts for compact industrial drives",
  "/product-images/conveyor-belts/pu-pvc-conveyor-belt.png": "PU and PVC conveyor belting for material handling",
  "/product-images/conveyor-belts/plastic-modular-conveyor-belt.png": "Plastic modular conveyor belt with interlocking segments",
  "/product-images/conveyor-belts/rubber-conveyor-belt.png": "Rubber conveyor belting for industrial material handling",
  "/product-images/conveyor-belts/cleated-conveyor-belt.png": "Conveyor belt with raised cleats for inclined material transport",
};
export const getImageAlt = (src: string, fallback: string) => imageDescriptions[src] ?? fallback;

// Original image URLs remain available; responsive derivatives preserve the photography.
export function responsiveProductImage(src: string) {
  if (src.startsWith("/product-images/") && src.endsWith("-1280.webp")) {
    const stem = src.slice(0, -"-1280.webp".length);
    return {
      src,
      srcSet: `${stem}-640.webp 640w, ${src} 1280w`,
      sizes: "(max-width: 767px) 100vw, 768px",
    };
  }
  if (!src.startsWith("/product-images/conveyor-belts/") || !src.endsWith(".png")) return {};
  const stem = src.slice(0, -4);
  if (!["pu-pvc-conveyor-belt", "plastic-modular-conveyor-belt", "rubber-conveyor-belt", "cleated-conveyor-belt"].some((name) => stem.endsWith(`/${name}`))) return {};
  return {
    src: `${stem}-1280.webp`,
    srcSet: `${stem}-640.webp 640w, ${stem}-1280.webp 1280w`,
    sizes: "(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px",
  };
}

export function pageImage(path: string) {
  if (path === "/") {
    return {
      src: "/rbi-share.jpg",
      alt: "RB International Belting & Automation logo",
      type: "image/jpeg",
      width: 960,
      height: 959,
    };
  }
  const section = path.split("/")[1];
  const src =
    section === "power-transmission"
      ? "/product-images/v-belts/classical-v-belts.jpg"
      : section === "automation"
        ? "/product-images/linear-motion/linear-guideways-1280.webp"
        : section === "adhesives"
          ? "/product-images/threadlockers/high-strength-threadlockers-1280.webp"
          : "/product-images/conveyor-belts/rubber-conveyor-belt-1280.webp";
  return { src, alt: getImageAlt(src, "Industrial product range") };
}

export type PillarKey = "power-transmission" | "automation" | "adhesives";
export type DivisionCardPhoto = { src: string; alt: string; label?: string; fit?: "cover" | "contain" | "product" };
export const divisionCardContent = {
  divisionLabel: "Division",
};
export const divisionCards: Record<PillarKey, { title: string; description: string; linkLabel: string; photos: readonly DivisionCardPhoto[] }> = {
  "power-transmission": {
    title: "Power Transmission",
    description: "V-belts, timing belts, conveyor belts, pulleys and drive accessories. Fenner, Gates, Optibelt, PIX, Continental and more.",
    linkLabel: "Explore Belts & Drives",
    photos: [
      { src: classicalDivisionPhoto, alt: "Classical wrapped V-belts for industrial drives", label: "Classical V-Belts", fit: "contain" },
      { src: "/product-images/division-cards/cogged-v-belts.png", alt: "Raw-edge cogged drive belts", label: "Cogged V-Belts", fit: "contain" },
      { src: "/product-images/conveyor-belts/rubber-conveyor-belt.png", alt: "Rubber conveyor belting", label: "Rubber Conveyor Belts", fit: "contain" },
      { src: "/product-images/conveyor-belts/cleated-conveyor-belt.png", alt: "Cleated conveyor belt profile", label: "Cleated Conveyor Belts", fit: "contain" },
    ],
  },
  automation: {
    title: "Automation & Motion",
    description: "Ball screws, linear guideways, servo motors, CNC controllers and gantry robots for precision automation.",
    linkLabel: "Explore Automation",
    photos: [
      { src: "/product-images/linear-motion/ball-screws-1280.webp", alt: "Industrial ball screws for precision linear motion", label: "Ball Screws" },
      { src: "/product-images/linear-motion/linear-guideways-1280.webp", alt: "Linear guideways and carriages for automation equipment", label: "Linear Guideways" },
      { src: "/product-images/division-cards/tgp-series-home.webp", alt: "TGP precision positioning stage for industrial automation", label: "Precision Positioning Stages" },
      { src: "/product-images/motors-and-drives/servo-motors-and-drives-1280.webp", alt: "Industrial servo motors and drives", label: "Servo Motors & Drives" },
    ],
  },
  adhesives: {
    title: "Adhesives & Chemicals",
    description: "Loctite, Pidilite, 3M, Anabond, WD-40. Threadlockers, sealants, epoxies and MRO chemicals.",
    linkLabel: "Explore Adhesives",
    photos: [
      { src: "/product-images/threadlockers/loctite-243.jpeg", alt: "Red 250 ml bottle of Loctite 243 threadlocker", label: "Loctite 243 Threadlocker", fit: "product" },
      { src: "/product-images/sealants/m-seal-clear-rtv-hd.jpeg", alt: "M-Seal Clear RTV gasket maker tube on its carton", label: "M-Seal Clear RTV Sealant", fit: "product" },
      { src: "/product-images/division-cards/araldite-standard-hd.webp", alt: "Araldite Standard hardener and resin in white and blue jars", label: "Araldite Standard Epoxy", fit: "product" },
      { src: "/product-images/general-purpose/fevicol-wood-range-hd.webp", alt: "Fevicol Hi-Per, SH and Marine adhesive containers side by side", label: "Fevicol Hi-Per, SH & Marine", fit: "product" },
      { src: "/product-images/specialty/wd-40-multi-use-hd.webp", alt: "Four sizes of WD-40 Multi-Use spray cans with red caps", label: "WD-40 Multi-Use Product", fit: "product" },
      { src: "/product-images/tapes/3m-vhb-hd.webp", alt: "Black 3M VHB tape with the red backing partly peeled away", label: "3M VHB Tape", fit: "product" },
    ],
  },
};
export const brandPartnersContent = {
  eyebrow: "Our Brand Partners",
  title: "Authorized Dealers and Stockists for 50+ Industrial Brands",
};
export const homeHeroContent = {
  eyebrow: "Authorized Dealers for Fenner | Gates | PIX | Pidilite | Loctite | Since 2003",
  title: "Industrial Belts, Automation & Adhesives Supplier",
  description: "Supplying 500+ manufacturers across Maharashtra, Gujarat, Tamil Nadu, Karnataka, major SEZs and industrial estates. 50+ brands in stock. Exports to Middle East, Australia and Southeast Asia.",
  productsLabel: "View Products",
  divisionsTitleLines: ["V-Belts, Automation Components &", "Industrial Adhesives: Complete Range"],
};
export const serviceBenefits = [
  { title: "Same-Day Dispatch", description: "Stocked items shipped same day from Pune. Serving Maharashtra, Gujarat, Tamil Nadu, Karnataka and export markets." },
  { title: "2-Hour Response", description: "Submit your requirement. Our team gets back within 2 business hours." },
  { title: "Application Support", description: "Share your machine, size, or part code. We help you find the exact match." },
  { title: "Genuine Products Only", description: "Authorized dealer for Gates, Fenner, PIX, Pidilite. No grey market. No duplicates." },
];
export const footerContact = {
  description: "Authorized dealers for Gates, Fenner, PIX, Pidilite. Supplying V-belts, timing belts, conveyor belts, automation components and industrial adhesives to manufacturers across India since 2003.",
  email: "rbtraders1@yahoo.co.in",
  gst: "27AAHFR3595G1ZU",
  hours: "Mon to Sun: 9:30 AM to 6:30 PM",
  serviceAreas: "Serving manufacturers in Pune, Mumbai, Nashik, Aurangabad, Kolhapur, Ahmedabad, Surat, Rajkot, Chennai, Coimbatore, Bangalore, Indore, Kolkata, Hyderabad, Jaipur and export markets in the Middle East, Europe and Australia.",
  address: "Shop No 5, Kamath Complex, Telco Road, Landewadi, Bhosari Industrial Estate, Pune - 411026",
  mapUrl: "https://maps.app.goo.gl/v51wGZH4o8cT1e3D8",
};
export const footerQuickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Power Transmission", to: "/power-transmission" },
  { label: "Automation", to: "/automation" },
  { label: "Adhesives", to: "/adhesives" },
  { label: "Franchise", to: "/franchise" },
  { label: "Contact", to: "/contact" },
];
export const footerProductLinks = [
  [{ label: "V-Belts", to: "/power-transmission/v-belts" }, { label: "Timing Belts", to: "/power-transmission/timing-belts" }],
  [{ label: "Conveyor Belts", to: "/power-transmission/conveyor-belts" }],
  [{ label: "Pulleys", to: "/power-transmission/pulleys-and-bushes" }],
  [{ label: "Ball Screws & Linear Motion", to: "/automation/linear-motion" }],
  [{ label: "Servo Motors & Drives", to: "/automation/motors-and-drives" }],
  [{ label: "Loctite, Pidilite & 3M Adhesives", to: "/adhesives" }],
];
export const brochureDownloads: Record<string, string> = {
  "Continental ContiTech": "/catalogues/contitech-catalogue.pdf",
  Amico: "/catalogues/amico-catalogue.pdf",
  TOCO: "/catalogues/toco-catalogue.pdf",
  Fenner: "/catalogues/fenner-hpc-v-belts.pdf",
  PIX: "/catalogues/pix-catalogue.pdf",
  "Speb 7": "/catalogues/speb7-catalogue.pdf",
  Mitsuboshi: "/catalogues/mitsuboshi.pdf",
  "Boss Automotive": "/catalogues/boss-automotive-catalogue.pdf",
  "Boss General": "/catalogues/boss-general-catalogue.pdf",
};
export const brochureBrandReplacements: Record<string, string> = { Carlisle: "Mitsuboshi" };
// Verified public company details shared by structured data.
export const websiteIdentity = {
  url: "https://www.rbibelting.com",
  name: "RB International Belting & Automation",
  description: "Industrial power transmission products, automation components and industrial adhesives supplied from Pune across India and export markets.",
  telephone: ["+918788195839", "+919890961752"] as const,
  email: [footerContact.email] as const,
  socialProfiles: ["https://www.instagram.com/rbibelting/", "https://www.linkedin.com/company/rbtraders-pune", "https://www.facebook.com/rbtraderspune"],
  address: {
    streetAddress: "Shop No 5, Kamath Complex, Telco Road, Landewadi, Bhosari Industrial Estate",
    addressLocality: "Pune",
    postalCode: "411026",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 09:30-18:30",
};

export const companyValues = [
  { icon: "trust", title: "Trust", description: "20+ years and no compromise on genuine products." },
  { icon: "speed", title: "Speed", description: "2-hour response target and same-day dispatch on stocked items." },
  { icon: "expertise", title: "Technical expertise", description: "We help solve application problems, not just sell parts." },
  { icon: "stock", title: "Stock availability", description: "If it exists, we have it or we can source it." },
] as const;

export const aboutHeroContent = {
  title: "About RB International Belting & Automation, Pune",
  description: "Founded in 2003. 23+ years of supplying V-belts, timing belts, conveyor belts, automation components and industrial adhesives to 500+ manufacturers across India.",
};

export const companyHistory = {
  eyebrow: "Milestones",
  title: "From a belting shop to three industrial divisions",
  milestones: [
    { year: "2003", description: "Founded in Bhosari, Pune as a belting supply firm." },
    { year: "2006", description: "Built authorized dealer relationships with major belting brands." },
    { year: "2010", description: "Expanded into industrial adhesives by adding a dedicated division at RB International Belting & Automation." },
    { year: "2014", description: "Added automation and motion control products." },
    { year: "2018", description: "Crossed 300 active client accounts across Maharashtra." },
    { year: "2020", description: "Expanded service to PAN India and international markets." },
    { year: "2023", description: "Completed 20 years with 500+ active clients and 50+ brand relationships." },
    { year: "2025", description: "Filed trademark for RB International Belting & Automation." },
    { year: "2026", description: "Launched rbibelting.com. Digital transformation and franchise readiness underway." },
  ],
} as const;
export const companyLeadership = [
  {
    name: "Mr. Vishwanath Baigar",
    role: "Partner",
    description: "Mr. Vishwanath brings over two decades of experience in power transmission and industrial supply. His direct relationships with brand principals at Gates, Fenner, PIX and Pidilite, combined with deep technical knowledge of belting applications across automotive, packaging and manufacturing, drive the company’s sales growth and market reputation.",
    portrait: {
      src: "/team/vishwanath-baigar.jpeg",
      width: 983,
      height: 1280,
    },
    note: "",
  },
  {
    name: "Mr. Omprakash D. Rokhade",
    role: "Partner",
    description: "Mr. Omprakash has led RB International Belting & Automation’s operational expansion and client relationships from the start. His focus on inventory management, supply chain reliability and customer service has enabled the company to serve 500+ active accounts across India.",
    portrait: {
      src: "/team/omprakash-rokhade.jpeg",
      width: 1155,
      height: 1362,
    },
    note: "",
  },
] as const;
export const formContent = {
  categoryPlaceholder: "Select a category",
  contactDisclaimer: "By submitting, you agree to be contacted by RB International Belting & Automation regarding your enquiry.",
  generalTitle: "General enquiry",
  careersCategory: "Careers / Join our team",
  requirementPlaceholder: "Part number, size, brand, application or quantity",
};
export function getEnquiryCategory(value?: string) {
  if (value === "power-transmission") return "Power Transmission";
  if (value === "automation" || value === "Automation & Motion Control") return "Automation";
  if (value === "adhesives" || value === "Industrial Adhesives & Chemicals") return "Adhesives";
  return value;
}
export const productRangeContent = {
  detailsLabel: "Product range details",
  typesTabLabel: "Product types",
  brandsTabLabel: "Brands",
  videosTitle: "Product videos",
  videoFallback: "Download this video to watch it on your device.",
  typesTitle: "Available product types",
  applicationsTitle: "Applications",
  brandsTitle: "Available brands",
  benefits: ["Genuine brands", "Selection support", "PAN India supply"],
  enquiryHint: "For a quote: size/code, brand, quantity & city.",
  enquiryLabel: "Enquire now",
};
export type ProductVideo = {
  src: string;
  poster: string;
  title: string;
  duration: string;
};
export const productVideoShowcases: Record<string, readonly ProductVideo[]> = {
  "automation/linear-motion": [
    {
      src: "/product-videos/conveyor-equipment-demo.mp4",
      poster: "/product-images/conveyor-belts/rubber-conveyor-belt-1280.webp",
      title: "Equipment demonstration",
      duration: "15 sec",
    },
    {
      src: "/product-videos/magnetic-levitation-conveyor.mp4",
      poster: "/product-images/linear-motion/linear-guideways-1280.webp",
      title: "Magnetic levitation conveyor",
      duration: "13 sec",
    },
  ],
};
export type ProductShowcasePhoto = {
  mask?: string;
  /** Product bounds in percent, followed by the source aspect ratio. */
  bounds?: [left: number, top: number, width: number, height: number, ratio: number];
  image: string;
  title: string;
  note: string;
  alt?: string;
};
export const productPhotoShowcases: Record<string, readonly ProductShowcasePhoto[]> = {
  "adhesives/tapes": [
    { image: "/product-images/tapes/industrial-tape-range-hd.webp", title: "Industrial Tape Range", note: "", alt: "Assorted rolls of industrial tape in several colours and widths" },
    { image: "/product-images/tapes/foam-tape-rolls-hd.webp", mask: "/product-images/tapes/foam-tape-rolls-mask.svg", title: "Foam Tapes", note: "", alt: "Two white foam tape rolls with pale yellow liners" },
    { image: "/product-images/tapes/solo-tuffgrip-hd.webp", title: "Solo Tuffgrip Double-Sided Tape", note: "", alt: "Roll of foam tape with a yellow Solo Tuffgrip liner" },
    { image: "/product-images/tapes/3m-double-sided-hd.webp", title: "3M Double-Sided Tape", note: "", alt: "Wide roll of tape with green 3M markings on the liner" },
    { image: "/product-images/tapes/3m-vhb-hd.webp", title: "3M VHB Tape", note: "", alt: "Black 3M VHB tape with the red backing partly peeled away" },
    { image: "/product-images/tapes/masking-tape-rolls-hd.webp", title: "Masking Tapes", note: "", alt: "Cream masking tape rolls stacked on their sides" },
  ],
  "adhesives/specialty": [
    { image: "/product-images/specialty/wd-40-multi-use-hd.webp", title: "WD-40 Multi-Use Product", note: "", alt: "Four sizes of WD-40 Multi-Use spray cans with red caps" },
    { image: "/product-images/specialty/crc-fast-stick.jpeg", title: "CRC Fast Stick Adhesive", note: "", alt: "CRC Fast Stick industrial multipurpose spray adhesive" },
    { image: "/product-images/specialty/crc-belt-grip.jpeg", title: "CRC Belt Grip", note: "", alt: "CRC Belt Grip specialty belt dressing spray" },
    { image: "/product-images/specialty/loctite-lb-8713-hd.webp", title: "Loctite LB 8713 Super Penetrating Oil", note: "", alt: "Silver Loctite LB 8713 aerosol can with a red straw" },
    { image: "/product-images/specialty/wd-40-contact-cleaner-hd.webp", title: "WD-40 Specialist Contact Cleaner", note: "", alt: "WD-40 Specialist Contact Cleaner with a red spray head" },
    { image: "/product-images/specialty/loctite-sf-7039-hd.webp", title: "Loctite SF 7039 Contact Cleaner", note: "", alt: "Green Loctite SF 7039 spray can with a silver cap" },
    { image: "/product-images/specialty/m-seal-steel-putty-hd.webp", title: "M-Seal Steel Putty", note: "", alt: "M-Seal Steel Putty in a 114 g tube" },
    { image: "/product-images/specialty/loctite-fixmaster-hd.webp", title: "Loctite Fixmaster Steel Putty", note: "", alt: "White tub of Loctite Fixmaster Steel Putty" },
    { image: "/product-images/specialty/tekbond-hot-melt-hd.webp", title: "Tekbond Hot Melt Adhesive", note: "", alt: "Saint-Gobain Tekbond 25 kg bag with a close-up of adhesive pellets" },
  ],
  "adhesives/general-purpose": [
    { image: "/product-images/general-purpose/fevicol-wood-range-hd.webp", title: "Fevicol Hi-Per, SH & Marine", note: "", alt: "Fevicol Hi-Per, SH and Marine adhesive containers side by side" },
    { image: "/product-images/general-purpose/fevicol-sh-white.webp", title: "Fevicol SH Synthetic Resin Adhesive", note: "", alt: "Fevicol SH synthetic resin adhesive jar with a blue lid" },
    { image: "/product-images/general-purpose/fevicol-heatx-hd.webp", mask: "/product-images/general-purpose/fevicol-heatx-mask.svg", title: "Fevicol HeatX", note: "", alt: "Can of Fevicol HeatX woodworking adhesive" },
    { image: "/product-images/general-purpose/fevicol-range-hd.webp", mask: "/product-images/general-purpose/fevicol-range-mask.svg", title: "Fevicol & Wood Care Range", note: "", alt: "Nine products including Fevicol SpeedX, Marine, Probond and HeatX" },
    { image: "/product-images/general-purpose/fevikwik-203-lv-hd.webp", title: "Fevikwik 203 LV Extra Strong", note: "", alt: "Fevikwik 203 LV bottle beside its blue and yellow carton" },
    { image: "/product-images/general-purpose/fevikwik-101-hd.webp", title: "Fevikwik 101 Low Viscosity", note: "", alt: "Two Fevikwik 101 bottles with a yellow Extra Fast carton" },
    { image: "/product-images/general-purpose/flex-kwik-hd.webp", title: "Pidilite Flex Kwik Instant Adhesive", note: "", alt: "Flex Kwik applicator bottle and blue and white carton" },
    { image: "/product-images/general-purpose/dr-fixit-raincoat-star-hd.webp", mask: "/product-images/general-purpose/dr-fixit-raincoat-star-mask.svg", title: "Dr. Fixit Raincoat Star", note: "", alt: "Dr. Fixit Raincoat Star pail with green lid" },
    { image: "/product-images/general-purpose/dr-fixit-range-hd.webp", mask: "/product-images/general-purpose/dr-fixit-range-mask.svg", title: "Dr. Fixit Waterproofing Range", note: "", alt: "Dr. Fixit products including Fastflex, Plaster Master, All Seal and Salt Proof" },
    { image: "/product-images/general-purpose/dr-fixit-lw-101-hd.webp", title: "Dr. Fixit Pidiproof LW+ 101", note: "", alt: "Yellow and blue Dr. Fixit LW+ 101 container with handle" },
    { image: "/product-images/general-purpose/dr-fixit-super-latex-hd.webp", title: "Dr. Fixit 302 Super Latex", note: "", alt: "Orange Dr. Fixit 302 Super Latex 20 kg container" },
    { image: "/product-images/general-purpose/m-seal-range-hd.webp", title: "M-Seal Product Range", note: "", alt: "M-Seal epoxy putties, sealants, thread seal tape and solvent cements" },
    { image: "/product-images/general-purpose/fevicol-ezee-spray-hd.webp", mask: "/product-images/general-purpose/fevicol-ezee-spray-mask.svg", title: "Fevicol Ezee Spray", note: "", alt: "White and yellow Fevicol Ezee Spray contact adhesive can" },
    { image: "/product-images/general-purpose/fevicol-sr-998-hd.webp", title: "Fevicol SR 998", note: "", alt: "Silver and blue Fevicol SR 998 synthetic rubber adhesive tin" },
    { image: "/product-images/general-purpose/3m-fastbond-30nf-hd.webp", title: "3M Fastbond 30NF Neutral", note: "", alt: "3M Fastbond 30NF contact adhesive in a 946 ml jug" },
    { image: "/product-images/general-purpose/fevicol-ca-777-hd.webp", title: "Fevicol CA-777", note: "", alt: "White and purple Fevicol CA-777 contact adhesive tin" },
  ],
  "adhesives/structural": [
    { image: "/product-images/structural/araldite-standard-hd.webp", title: "Araldite Standard Epoxy", note: "", alt: "Araldite Standard hardener and resin in white and blue jars" },
    { image: "/product-images/structural/araldite-90g-hd.webp", title: "Araldite Standard Epoxy 90 g", note: "", alt: "Araldite Standard carton with two tubes of epoxy adhesive" },
    { image: "/product-images/structural/permabond-structural-hd.webp", title: "Permabond Structural Adhesives", note: "", alt: "Permabond acrylic adhesives, initiators and dispensing cartridges" },
    { image: "/product-images/structural/loctite-aa-324-hd.webp", title: "Loctite AA 324 Structural Adhesive", note: "", alt: "Yellow Loctite AA 324 bottle with a white nozzle" },
    { image: "/product-images/structural/bondtite-mma-999-hd.webp", title: "Astral Bondtite MMA 999A & 999B", note: "", alt: "Bondtite MMA 999A resin and 999B hardener bottles" },
    { image: "/product-images/structural/loctite-330-hd.webp", title: "Loctite 330 Multi-Bond", note: "", alt: "Yellow Loctite 330 Multi-Bond adhesive tube with a black cap" },
    { image: "/product-images/structural/loctite-ea-1c-hd.webp", title: "Loctite EA 1C Epoxy Adhesive", note: "", alt: "Loctite EA 1C epoxy kit with two yellow tubes and a carton" },
    { image: "/product-images/structural/loctite-quickset-hd.webp", title: "Loctite Quickset Epoxy", note: "", alt: "Loctite Quickset dual syringe in red and blue packaging" },
  ],
  "adhesives/sealants": [
    { image: "/product-images/sealants/m-seal-clear-rtv-hd.jpeg", bounds: [3, 15, 94, 73, 1.5], title: "M-Seal Clear RTV Silicone Sealant", note: "", alt: "M-Seal Clear RTV gasket maker tube on its carton" },
    { image: "/product-images/sealants/anabond-666t-plus-hd.jpeg", bounds: [3, 30, 94, 42, 1.5], title: "Anabond 666T Plus Gasket Maker", note: "", alt: "Red 100 g box of Anabond 666T Plus automotive RTV silicone gasket maker" },
    { image: "/product-images/sealants/aerol-rtv-hd.jpeg", bounds: [11, 1, 78, 97, 1], title: "Aerol RTV Silicone Sealants", note: "", alt: "Aerol GPA, PSA and PSN silicone cartridges with a tube and carton" },
    { image: "/product-images/sealants/boss-396-silicone.jpg", title: "BOSS 396 Silicone", note: "", alt: "BOSS Products 396 Neutral Plus silicone sealant cartridge" },
    { image: "/product-images/sealants/boss-813-firestop.jpg", title: "BOSS 813+ Firestop", note: "", alt: "BOSS Products 813+ polyurethane firestop foam can" },
    { image: "/product-images/sealants/boss-acry-seal.jpg", title: "BOSS Acry Seal", note: "", alt: "BOSS Products Acry Seal mould-resistant acrylic sealant cartridge" },
    { image: "/product-images/sealants/boss-flexsil.png", title: "BOSS Flexsil Silicone", note: "", alt: "BOSS Products Flexsil silicone sealant cartridge" },
    { image: "/product-images/sealants/boss-rapid-fix.png", title: "BOSS Rapid Fix", note: "", alt: "BOSS Products Rapid Fix permanently elastic sealant cartridge" },
  ],
  "adhesives/threadlockers": [
    { image: "/product-images/threadlockers/loctite-243.jpeg", bounds: [32, 7, 36, 86, 1], title: "Loctite 243 Medium Strength Threadlocker", note: "", alt: "Red 250 ml bottle of Loctite 243 threadlocker" },
    { image: "/product-images/threadlockers/loctite-242.jpeg", bounds: [10, 6, 80, 88, 513 / 800], title: "Loctite 242 Blue Threadlocker", note: "", alt: "Loctite 242 removable threadlocker in a blister pack" },
    { image: "/product-images/threadlockers/fevicol-anr-638.jpeg", bounds: [26, 5, 48, 87, 375 / 500], title: "Fevicol ANR 638 Bearing Retainer", note: "", alt: "Blue Fevicol ANR 638 bottle with a white nozzle" },
    { image: "/product-images/threadlockers/anabond-50ml.jpeg", bounds: [0, 0, 100, 95, 650 / 1000], title: "Anabond Bearing Retainer 50 ml", note: "", alt: "Anabond 50 ml bearing retainer bottle and red carton" },
    { image: "/product-images/threadlockers/anabond-retainer.jpeg", bounds: [2, 10, 94, 85, 334 / 500], title: "Anabond Bearing Retainer", note: "", alt: "Anabond bearing retainer with its nozzle cap removed beside the carton" },
    { image: "/product-images/threadlockers/loctite-518.jpeg", bounds: [5, 37, 93, 17, 1], title: "Loctite 518 Flange Sealant", note: "", alt: "Red Loctite 518 flange sealant tube with a white applicator" },
  ],
  "automation/linear-motion": [
    { image: "/product-images/linear-motion/ball-screws-1280.webp", title: "Ball Screws", note: "", alt: "Threaded ball screw shaft with a flanged ball nut." },
    { image: "/product-images/linear-motion/ball-screw-support-units-1280.webp", title: "Ball Screw Support Units", note: "", alt: "Two ball screw bearing supports with rectangular and rounded housings." },
    { image: "/product-images/linear-motion/linear-guideways-1280.webp", title: "Linear Guideways", note: "", alt: "Steel guide rail with a green and black sliding carriage." },
    { image: "/product-images/linear-motion/linear-shafts-1280.webp", title: "Linear Shafts", note: "", alt: "Smooth steel linear shaft beside a pillow block bearing." },
    { image: "/product-images/linear-motion/racks-and-pinions-1280.webp", title: "Racks & Pinions", note: "", alt: "Steel pinion gear meshed with a straight toothed rack." },
  ],
  "automation/controllers": [
    { image: "/product-images/controllers/cnc-controllers-1280.webp", title: "CNC Controllers", note: "", alt: "CNC control panel with a display, keypad, two dials, and a red emergency stop button." },
    { image: "/product-images/controllers/dsp-controllers-1280.webp", title: "DSP Controllers", note: "", alt: "Handheld DSP controller with a coiled cable beside a green interface board." },
  ],
  "automation/motors-and-drives": [
    { image: "/product-images/motors-and-drives/servo-motors-and-drives-1280.webp", title: "Servo Motors & Drives", note: "", alt: "Servo motor beside a drive with a red display and green terminals." },
    { image: "/product-images/motors-and-drives/stepper-motors-1280.webp", title: "Stepper Motors", note: "", alt: "Stepper motor beside a driver with a bundle of colored wires." },
    { image: "/product-images/motors-and-drives/gearbox-pab-ppg-ppga-1280.webp", title: "Gearbox PAB/PPG/PPGA Series", note: "", alt: "Silver gearbox with a projecting shaft and a flanged opening." },
    { image: "/product-images/motors-and-drives/bg-201s.png", title: "BG-201S", note: "", alt: "BG-201S motor driven roller controller with terminal connections and configuration switches." },
    { image: "/product-images/motors-and-drives/conveyor-accessories.png", title: "Conveyor Accessories", note: "", alt: "Conveyor accessories including cylindrical motorized rollers with cables." },
    { image: "/product-images/motors-and-drives/ds-400.png", title: "DS-400", note: "", alt: "DS-400 motor driven roller controller with labeled terminals and switches." },
    { image: "/product-images/motors-and-drives/gwt-a01-ba-201s.png", title: "GWT-A01 (BA-201S)", note: "", alt: "GWT-A01 BA-201S controller with speed dial, terminals and configuration switches." },
    { image: "/product-images/motors-and-drives/gwt-s400-high-voltage-type.png", title: "GWT-S400 (High-Voltage Type)", note: "", alt: "GWT-S400 high-voltage controller shown from the front and rear." },
  ],
  "automation/robotics": [
    { image: "/product-images/robotics/tgp-series-1280.webp", title: "TGP Series", note: "", alt: "Linear stage with an exposed screw and a central carriage." },
    { image: "/product-images/robotics/xyth-series-1280.webp", title: "XYTH Series", note: "", alt: "Gantry assembly with a vertical screw axis and a horizontal crossbeam." },
    { image: "/product-images/robotics/tgh-series-1280.webp", title: "TGH Series", note: "", alt: "Horizontal actuator with visible belts and a motor mounted at one end." },
    { image: "/product-images/robotics/tgps-series-1280.webp", title: "TGPS Series", note: "", alt: "Positioning assembly with a perforated work platform and cable carrier." },
    { image: "/product-images/robotics/tgb-series-1280.webp", title: "TGB Series", note: "", alt: "Front view of a linear stage with a central carriage and black bellows." },
    { image: "/product-images/robotics/mono-stage-systems-1280.webp", title: "Mono Stage Systems", note: "", alt: "Compact motor-driven linear stage with a sliding carriage." },
  ],
  "automation/couplings": [
    { image: "/product-images/couplings/bellows-coupling-steel-body.jpg", title: "Bellows Coupling Steel Body", note: "", alt: "Bellows coupling with a steel body and flexible metal bellows." },
    { image: "/product-images/couplings/bellows-coupling.jpg", title: "Bellows Coupling", note: "", alt: "Blue and silver bellows couplings with flexible slotted bodies." },
    { image: "/product-images/couplings/clamping-type-diaphragm-coupling.jpg", title: "Clamping Type Diaphragm Coupling", note: "", alt: "Black clamping type diaphragm coupling with layered metal diaphragms." },
    { image: "/product-images/couplings/expansion-sleeve-bellows-coupling.jpg", title: "Expansion Sleeve Bellows Coupling", note: "", alt: "Silver expansion sleeve bellows coupling with a long flexible bellows section." },
    { image: "/product-images/couplings/expansion-sleeve-diaphragm-coupling.jpg", title: "Expansion Sleeve Diaphragm Coupling", note: "", alt: "Expansion sleeve diaphragm coupling with silver hubs and a black center element." },
    { image: "/product-images/couplings/expansion-sleeve-plum-blossom-coupling.jpg", title: "Expansion Sleeve Plum Blossom Coupling", note: "", alt: "Expansion sleeve plum blossom coupling with silver hubs and diaphragm plates." },
    { image: "/product-images/couplings/fonts-coupling.jpg", title: "Fonts Coupling", note: "", alt: "Blue flexible coupling with a central metal insert." },
    { image: "/product-images/couplings/keyway-top-screw-diaphragm-coupling.jpg", title: "Keyway Top Screw Diaphragm Coupling", note: "", alt: "Black diaphragm coupling with a keyway top screw and metal plates." },
    { image: "/product-images/couplings/parallel-cutting-coupling.jpg", title: "Parallel Cutting Coupling", note: "", alt: "Silver parallel cutting couplings with slotted cylindrical bodies." },
    { image: "/product-images/couplings/plum-blossom-coupling.jpg", title: "Plum Blossom Coupling", note: "", alt: "Silver plum blossom coupling with a red elastomer insert." },
    { image: "/product-images/couplings/plum-blossom-pad.jpg", title: "Plum Blossom Pad", note: "", alt: "Red six-lobed plum blossom coupling pad." },
    { image: "/product-images/couplings/spring-coupling.jpg", title: "Spring Coupling", note: "", alt: "Silver spring coupling with flexible metal plates between its hubs." },
    { image: "/product-images/couplings/universal-joint-coupling.jpg", title: "Universal Joint Coupling", note: "", alt: "Silver universal joint coupling with a cross-style joint and clamping hubs." },
  ],
  "power-transmission/pulleys-and-bushes": [
    { image: "/product-images/pulleys-and-bushes/timing-pulley.jpg", title: "Timing Pulleys", note: "", alt: "Machined silver timing pulley with a toothed rim, flanges and central keyed bore." },
    { image: "/product-images/pulleys-and-bushes/ci-timing-pulley.jpg", title: "CI Timing Pulleys", note: "", alt: "Dark cast-finish timing pulley with a toothed rim and central keyed bore." },
    { image: "/product-images/pulleys-and-bushes/v-pulley.jpg", title: "V-Pulleys", note: "", alt: "Metal pulley with two V-belt grooves and a central keyed bore." },
    { image: "/product-images/pulleys-and-bushes/taper-lock-bush.jpg", title: "Taper Lock Bushes", note: "", alt: "Split tapered bushing flange with a central bore and multiple mounting holes." },
    { image: "/product-images/pulleys-and-bushes/keyless-bush.jpg", title: "Keyless Bushes", note: "", alt: "Cylindrical keyless locking bushing with evenly spaced clamping bolts around its flange." },
  ],
  "power-transmission/flat-belts": [
    { image: "/product-images/flat-belts/flat-transmission-belt.jpg", title: "Flat Transmission Belts", note: "", alt: "Green flat transmission belt loop with a smooth wide surface and layered belt edges." },
    { image: "/product-images/flat-belts/steel-cord-flat-belt.jpg", title: "Steel Cord Flat Belts", note: "", alt: "Translucent flat belt loop with several parallel reinforcement cords visible through the material." },
    { image: "/product-images/flat-belts/round-pu-cord-belt.jpg", title: "Round PU Cords/Belts", note: "", alt: "Orange polyurethane round cord arranged in a loop." },
    { image: "/product-images/flat-belts/woven-belt.jpg", title: "Woven Belts", note: "", alt: "Light-colored woven belt loop with a clearly textured textile surface." },
  ],
  "power-transmission/caterpillar-belts": [
    { image: "/product-images/caterpillar-belts/red-smooth-caterpillar-belt.jpg", title: "Flat Caterpillar / Feeder Belts", note: "", alt: "Red caterpillar belt with a smooth outer surface and dark inner lining." },
    { image: "/product-images/caterpillar-belts/green-grooved-caterpillar-belt.jpg", title: "Grooved / Dual-Sided Grooved Belts", note: "", alt: "Green caterpillar belt with multiple longitudinal outer grooves and a smooth inner surface." },
    { image: "/product-images/caterpillar-belts/red-cleated-caterpillar-belt.jpg", title: "Ribbed Caterpillar Belts", note: "", alt: "Red caterpillar belt with repeated raised transverse ribs on the outer surface." },
    { image: "/product-images/caterpillar-belts/black-cleated-caterpillar-belt.jpg", title: "Chain Conveyor / Ribbed Caterpillar Belts", note: "", alt: "Black caterpillar belt with raised rectangular outer cleats and a molded inner profile." },
  ],  "power-transmission/timing-belts": [
    { image: "/product-images/timing-belts/rubber-timing-belts.jpg", title: "Rubber Timing Belts", note: "", alt: "Black rubber timing belt loop with straight inner teeth." },
    { image: "/product-images/timing-belts/pu-timing-belts.jpg", title: "PU Timing Belts", note: "", alt: "Translucent polyurethane timing belt with molded cleats and visible reinforcement cords." },
    { image: "/product-images/timing-belts/pu-coated-timing-belts.jpg", title: "PU Coated Timing Belts", note: "", alt: "Red coated timing belt with a smooth outer surface and translucent toothed inner face." },
    { image: "/product-images/timing-belts/eagle-pd-timing-belts.jpg", title: "Eagle PD Timing Belts", note: "", alt: "Blue timing belt with straight inner teeth and a smooth outer surface." },
    { image: "/product-images/timing-belts/gates-polychain-gt-carbon.jpg", title: "Gates Polychain GT Carbon", note: "", alt: "Black timing belt with chevron-shaped inner teeth." },
    { image: "/product-images/timing-belts/gates-polyflex-jb.jpg", title: "Gates Polyflex JB", note: "", alt: "Translucent polyurethane belt with multiple parallel ribs and visible cords." },
    { image: "/product-images/timing-belts/htd-timing-belts.jpg", title: "HTD Belts", note: "", alt: "Black timing belt with a textured back and molded inner teeth." },
    { image: "/product-images/timing-belts/special-timing-belts.jpg", title: "Special Timing Belts", note: "", alt: "Translucent multi-rib belt shown in a loop." },
  ],
  "power-transmission/accessories": [
    { image: "/product-images/accessories/01-belt-tension-testers.jpg", title: "Belt Tension Testers", note: "", alt: "Belt tension measuring device with a sensor probe and coiled cable." },
    { image: "/product-images/accessories/02-maintenance-tools.jpg", title: "Maintenance Tools", note: "", alt: "Open maintenance tool kit with wrenches and service tools." },
    { image: "/product-images/accessories/03-rust-preventives-cleaners.jpg", title: "Rust Preventives & Cleaners", note: "", alt: "PIX rust preventive and cleaner spray cans with a small bottle." },
    { image: "/product-images/accessories/04-digital-tension-meter.jpg", title: "Digital Tension Meter", note: "", alt: "Handheld digital tension meter connected to a sensor probe." },
    { image: "/product-images/accessories/05-xalign-laser-alignment-tool.jpg", title: "X’Align Laser-guided Pulley Alignment Tool", note: "", alt: "Red and black laser guided pulley alignment instruments." },
    { image: "/product-images/accessories/06-pix-service-kit.jpg", title: "PIX Service Kit", note: "", alt: "Open red PIX service case with maintenance tools arranged inside." },
    { image: "/product-images/accessories/07-analog-tension-tester.jpg", title: "Analog Tension Tester", note: "", alt: "Spring-loaded analog belt tension tester with a metal measuring scale." },
    { image: "/product-images/accessories/08-belt-profile-gauge.jpg", title: "Belt Profile Gauge", note: "", alt: "Metal belt profile gauge with rollers and two dial indicators." },
    { image: "/product-images/accessories/09-pulley-gauges.jpg", title: "Pulley Gauges", note: "", alt: "Vernier caliper style metal gauge for measuring pulley dimensions." },
  ],
  "power-transmission/v-belts": [
    { image: "/product-images/v-belts/banded-v-belts.png", title: "Banded V-Belts", note: "", alt: "Three joined black V-belts shown from the inner cogged side, with reinforcing cords visible at the cut ends." },
    { image: "/product-images/v-belts/classical-v-belts.jpg", title: "Classical V-Belts", note: "", alt: "Looped black classical V-belts arranged in nested circles, with a trapezoidal cross-section visible at the cut end." },
    { image: "/product-images/v-belts/cogged-v-belts.png", title: "Cogged V-Belts", note: "", alt: "Black cogged V-belt curved into a loop, showing transverse notches along its inner surface." },
    { image: "/product-images/v-belts/link-nutlink-v-belts.jpg", title: "Link/Nutlink V-Belts", note: "", alt: "Orange interlocking link belt arranged in a loop, with metal connector pins visible between links." },
    { image: "/product-images/v-belts/micro-v-belts.jpg", title: "Micro V-Belts", note: "", alt: "Black multi-rib micro V-belts shown with the narrow longitudinal ribs visible in cross-section." },
    { image: "/product-images/v-belts/narrow-v-belts.png", title: "Narrow V-Belts", note: "", alt: "Long black narrow-section V-belt arranged in an oval loop, with printed belt markings." },
    { image: "/product-images/v-belts/variable-speed-belts.png", title: "Variable Speed Belts", note: "", alt: "Black variable-speed belt loop showing its toothed inner face and printed belt markings." },
  ],
  "power-transmission/conveyor-belts": [
    { image: "/product-images/conveyor-belts/general-purpose-conveyor-belt.jpg", title: "General Purpose Conveyor Belts", note: "", alt: "Roll of black multi-ply general purpose conveyor belting with a cut end showing its layered construction." },
    { image: "/product-images/conveyor-belts/pvc-conveyor-belts.jpg", title: "PVC Conveyor Belts", note: "", alt: "Roll of green PVC conveyor belting with a smooth top cover and visible fabric reinforcement underneath." },
    { image: "/product-images/conveyor-belts/pu-conveyor-belts.jpg", title: "PU Conveyor Belts", note: "", alt: "Roll of white polyurethane conveyor belting with a pale smooth top surface and fabric backing." },
    { image: "/product-images/conveyor-belts/both-side-fabric-conveyor-belt.jpg", title: "Both Side Fabric Conveyor Belts", note: "", alt: "Gray woven conveyor belt roll with fabric texture visible on both belt surfaces." },
    { image: "/product-images/conveyor-belts/cleated-sidewall-conveyor-belt.jpg", title: "Cleated & Sidewall Conveyor Belts", note: "", alt: "Black conveyor belt with raised transverse cleats and a raised sidewall profile, shown rolled out." },
    { image: "/product-images/conveyor-belts/diamond-pvc-conveyor-belt.jpg", title: "Diamond PVC Conveyor Belts", note: "", alt: "Green PVC conveyor belt roll with a raised diamond-pattern surface and fabric backing." },
    { image: "/product-images/conveyor-belts/ruff-tuff-conveyor-belt.jpg", title: "Ruff-Tuff Conveyor Belts", note: "", alt: "Black rough-top conveyor belt roll with a coarse textured carrying surface and fabric backing." },
    { image: "/product-images/conveyor-belts/cotton-conveyor-belts.jpg", title: "Cotton Conveyor Belts", note: "", alt: "Roll of light-colored woven cotton conveyor belting with its textile surface visible." },
    { image: "/product-images/conveyor-belts/teflon-conveyor-belts.png", title: "Teflon Conveyor Belts", note: "", alt: "Tan PTFE-coated fabric conveyor belts shown as several rolled and folded lengths." },
    { image: "/product-images/conveyor-belts/rubber-conveyor-belt.jpg", title: "Rubber Conveyor Belts", note: "", alt: "Roll of black rubber conveyor belting with a cut end showing multiple reinforcement layers." },
    { image: "/product-images/conveyor-belts/alligator-joint-conveyor-belt.jpg", title: "Alligator Joint Belts", note: "", alt: "Black conveyor belt roll with a metal alligator-laced mechanical fastener across the cut end." },
    { image: "/product-images/conveyor-belts/bucket-elevator-belts.jpg", title: "Bucket Elevator Belts", note: "", alt: "Bucket elevator belt system showing attached elevator buckets traveling around a pulley." },
  ],
};
export const upcomingRange = {
  eyebrow: "In-House Range",
  title: "RB International Belting & Automation: Our Own Product Line",
  description: "Select automation components and industrial belts designed, tested and supplied directly by RB International Belting & Automation.",
  linkLabel: "Enquire About Our Range",
  href: "/contact",
  detailsTitle: "Our Product Range",
  focusAreas: [
    {
      title: "Automation Components",
      description: "Servo drives, controllers and motion components for CNC machines and industrial automation applications.",
    },
    {
      title: "Industrial Belts",
      description: "Select belt profiles manufactured to our specifications for OEM and replacement requirements.",
    },
  ],
  interestTitle: "Interested in distributing RB International Belting & Automation products in your city?",
  franchiseLabel: "Explore Franchise",
  franchiseHref: "/franchise",
};

type BrandLogo = { src: string; fit?: "contain" | "cover"; position?: string; scale?: number; background?: string; stripFrame?: { width: number; height: number; viewBox: string } };
export const brandLogos: Record<string, BrandLogo> = {
  "Gates": { src: "/brand-logos/gates.svg" },
  "Fenner": { src: "/brand-logos/fenner.png" },
  "PIX": { src: "/brand-logos/pix.png", fit: "cover", position: "center 55%", stripFrame: { width: 447, height: 447, viewBox: "36 126 375 196" } },
  "Pidilite": { src: "/brand-logos/pidilite.avif" },
  "Optibelt": { src: "/brand-logos/optibelt.jpeg" },
  "Goodyear": { src: "/brand-logos/goodyear.png", background: "#101d44" },
  "Continental ContiTech": { src: "/brand-logos/continental-contitech.png" },
  "Megadyne": { src: "/brand-logos/megadyne.png", fit: "cover" },
  "Carlisle": { src: "/brand-logos/carlisle.jpg" },
  "Hutchinson": { src: "/brand-logos/hutchinson.jpg", fit: "cover" },
  "Mitsuboshi": { src: "/brand-logos/mitsuboshi.png" },
  "Polymaxx": { src: "/brand-logos/polymaxx.png" },
  "Loctite": { src: "/brand-logos/loctite.png", fit: "cover" },
  "3M": { src: "/brand-logos/3m.png", fit: "cover" },
  "Anabond": { src: "/brand-logos/anabond.png", fit: "cover", position: "center 40%" },
  "Araldite": { src: "/brand-logos/araldite.jpeg", fit: "cover" },
  "Amico": { src: "/brand-logos/amico.jpg" },
  "Speb 7": { src: "/brand-logos/speb7.png", fit: "cover" },
  "WD-40": { src: "/brand-logos/wd40.avif" },
  "CRC": { src: "/brand-logos/crc.jpg", fit: "contain" },
  "BOSS Products": { src: "/brand-logos/boss-products.svg", fit: "contain" },
  "Arofine Polymers": { src: "/brand-logos/arofine-polymers.png", fit: "cover" },
  "SAV Chemicals": { src: "/brand-logos/sav-chemicals.png", fit: "cover" },
  "Atul": { src: "/brand-logos/atul.svg" },
  "Metlok": { src: "/brand-logos/metlok.jpeg", fit: "cover", position: "center 45%" },
  "Bondtite": { src: "/brand-logos/bondtite.webp", fit: "cover" },
  "Dr. Fixit": { src: "/brand-logos/dr-fixit.png" },
  "Fevicol": { src: "/brand-logos/fevicol.jpg", fit: "cover" },
  "Ecodrive": { src: "/brand-logos/ecodrive.png" },
  "Lapox": { src: "/brand-logos/lapox.png", fit: "cover" },
  "Lord Adhesive": { src: "/brand-logos/lord.webp", fit: "cover" },
  "M-Seal": { src: "/brand-logos/m-seal.jpg" },
  "MxBon": { src: "/brand-logos/mxbon.png" },
  "Polygrip": { src: "/brand-logos/polygrip.webp", fit: "cover" },
  "Bando": { src: "/brand-logos/bando.png", fit: "cover" },
  "Nitta": { src: "/brand-logos/nitta.png" },
  "Habasit": { src: "/brand-logos/habasit.png", scale: 1.65 },
  "TOCO": { src: "/brand-logos/toco-transparent.png" },
  "THK": { src: "/brand-logos/thk.png", fit: "cover" },
  "HIWIN": { src: "/brand-logos/hiwin.png" },
  "Rexroth": { src: "/brand-logos/rexroth.png" },
  "ROBOT": { src: "/brand-logos/robot.jpeg", scale: 1.65 },
  "SZ-ROLLER": { src: "/brand-logos/sz-roller.svg", fit: "contain" },
  "RB International Belting & Automation": { src: rbInternationalLogo },
};
const brandLogoAliases: Record<string, string> = {
  "Goodyear Eagle NRG": "Goodyear",
  "Pidilite IBS": "Pidilite",
  "Bond Tide": "Bondtite",
};
// Describe the logo and its catalogue context without implying unverified authorization.
export const brandLogoAltText: Record<string, string> = {
  "Gates": "Gates logo — industrial drive belts",
  "Fenner": "Fenner logo — V-belts and power transmission products",
  "PIX": "PIX logo — industrial belts and belt maintenance tools",
  "Pidilite": "Pidilite logo — adhesives and bonding products",
  "Optibelt": "Optibelt logo — industrial power transmission belts",
  "Goodyear": "Goodyear logo — industrial drive belts",
  "Continental ContiTech": "Continental ContiTech logo — drive belts and conveyor belting",
  "Megadyne": "Megadyne logo — timing belts and power transmission products",
  "Carlisle": "Carlisle logo — industrial drive belts",
  "Hutchinson": "Hutchinson logo — power transmission belts",
  "Mitsuboshi": "Mitsuboshi logo — industrial belting",
  "Polymaxx": "Polymaxx logo — industrial belts, motion components and adhesives",
  "Loctite": "Loctite logo — threadlockers and industrial adhesives",
  "3M": "3M logo — industrial adhesives and tapes",
  "Anabond": "Anabond logo — threadlockers and silicone sealants",
  "Araldite": "Araldite logo — structural and epoxy adhesives",
  "Amico": "Amico logo — industrial adhesives",
  "Speb 7": "Speb 7 logo — adhesives and maintenance chemicals",
  "WD-40": "WD-40 logo — lubricants and maintenance products",
  "CRC": "CRC Industries logo — specialty maintenance chemicals",
  "BOSS Products": "BOSS Products logo — industrial adhesive and maintenance products",
  "Arofine Polymers": "Arofine Polymers logo — adhesives and maintenance chemicals",
  "SAV Chemicals": "SAV Chemicals logo — industrial adhesives and chemicals",
  "Atul": "Atul logo — industrial bonding products",
  "Metlok": "Metlok logo — structural and epoxy adhesives",
  "Bondtite": "Bondtite logo — structural bonding adhesives",
  "Dr. Fixit": "Dr. Fixit logo — waterproofing and construction chemicals",
  "Fevicol": "Fevicol logo — wood and general-purpose adhesives",
  "Ecodrive": "Ecodrive logo — industrial products",
  "Lapox": "Lapox logo — epoxy adhesives",
  "Lord Adhesive": "Lord Adhesive logo — structural bonding adhesives",
  "M-Seal": "M-Seal logo — repair putty and sealing compounds",
  "MxBon": "MxBon logo — industrial bonding adhesives",
  "Polygrip": "Polygrip logo — contact adhesives",
  "Bando": "Bando logo — industrial belts",
  "Nitta": "Nitta logo — industrial belting",
  "Habasit": "Habasit logo — conveyor belting",
  "TOCO": "TOCO logo — linear motion products",
  "THK": "THK logo — linear motion products",
  "HIWIN": "HIWIN logo — linear motion products",
  "Rexroth": "Rexroth logo — industrial automation products",
  "ROBOT": "ROBOT logo — linear motion technology",
  "SZ-ROLLER": "SZ-ROLLER logo — automation and roller systems",
  "RB International Belting & Automation": "RB International Belting & Automation logo",
};
export const getBrandLogoAlt = (brand: string) =>
  brandLogoAltText[brandLogoAliases[brand] ?? brand] ?? `${brand} logo`;

export const logoBrands = Object.keys(brandLogos);
export type CertificateFrame = {
  width: number;
  height: number;
  sourceCorners: readonly [
    readonly [number, number],
    readonly [number, number],
    readonly [number, number],
    readonly [number, number],
  ];
};
export type DealerCertificate = {
  id: string;
  alt: string;
  brand: string;
  title: string;
  detail: string;
  group: "authorizations" | "recognition";
  image: string;
  width: number;
  height: number;
  rotation?: -90 | 90;
  straighten?: boolean;
  frame?: CertificateFrame;
  previewCropPosition?: string;
};
export const dealerRelationships = {
  eyebrow: "Dealer relationships",
  title: "Authorized dealers and distributors",
  description: "Our dealer authorizations, partner certificates and recognition. Select an image to view it in detail.",
  viewLabel: "View image",
  enlargeLabel: "View full certificate",
  viewerLabel: "Certificate document",
  previousLabel: "Previous image",
  nextLabel: "Next image",
};
export const dealerCertificates: readonly DealerCertificate[] = [
  {
    id: "sav-chemicals-mxbon-distributor",
    alt: "SAV Chemicals certificate appointing RB Traders as an authorized MXBON distributor for Pune and PCMC",
    brand: "SAV Chemicals / MXBON",
    title: "Authorized distributor",
    detail: "RB Traders · MXBON products and services for Pune / PCMC",
    group: "authorizations",
    image: "/certificates/sav-chemicals-mxbon-distributor.jpeg",
    width: 1213,
    height: 864,
  },
  {
    id: "gates-2026",
    alt: "Gates authorized distributor certificate for R.B. Traders, Pune, covering industrial power transmission products in 2026",
    straighten: true,
    brand: "Gates",
    title: "Authorized distributor",
    detail: "January–December 2026 · Industrial power transmission products",
    group: "authorizations",
    image: "/certificates/gates-distributor-2026.jpeg",
    width: 1280,
    height: 976,
    frame: {
      width: 1280,
      height: 916,
      sourceCorners: [[60, 40], [1277, 40], [1277, 928], [15, 930]],
    },
  },
  {
    id: "pix-2026-27",
    alt: "PIX authorized business partner certificate for R B Traders, Chakan, for power transmission products, FY 2026–27",
    straighten: true,
    brand: "PIX",
    title: "Authorised business partner",
    detail: "FY 2026–27 · Power transmission products",
    group: "authorizations",
    image: "/certificates/pix-business-partner-2026-27.jpeg",
    width: 1280,
    height: 954,
    frame: {
      width: 1280,
      height: 916,
      sourceCorners: [[5, 40], [1272, 24], [1272, 943], [5, 944]],
    },
  },
  {
    id: "pidilite-2027",
    alt: "Pidilite channel partner certificate for R.B. Traders covering Pune, Chakan and Talegaon, valid to 31 March 2027",
    brand: "Pidilite / WD-40",
    title: "Authorized channel partner",
    detail: "Valid to 31 March 2027 · Pune, Chakan & Talegaon",
    group: "authorizations",
    image: "/certificates/pidilite-channel-partner-2027.jpeg",
    width: 992,
    height: 1280,
  },
  {
    id: "jk-fenner-2025-26",
    alt: "JK Fenner V-belt dealer certificate for R.B. Traders, Chakan, for April 2025–March 2026",
    brand: "JK Fenner",
    title: "Authorised dealer",
    detail: "April 2025–March 2026 · V-belt range",
    group: "authorizations",
    image: "/certificates/jk-fenner-dealer-2025-26.jpeg",
    width: 988,
    height: 1280,
  },
  {
    id: "pidilite-ibs-2014-15",
    alt: "Pidilite IBS authorized reseller certificate for R B Traders, Chakan, Pune, for April 2014–March 2015",
    brand: "Pidilite IBS",
    title: "Authorised reseller",
    detail: "April 2014–March 2015 · Chakan, Pune",
    group: "authorizations",
    image: "/certificates/pidilite-ibs-reseller-2014-15.jpeg",
    rotation: -90,
    width: 719,
    height: 1280,
    frame: {
      width: 1280,
      height: 916,
      sourceCorners: [[714.03, 158.09], [668.26, 986.24], [64.68, 1036.5], [62.99, 104.99]],
    },
  },
  {
    id: "wd40-platinum-2022-23",
    alt: "WD-40 and Pidilite Platinum Club certificate recognizing R.B. Traders for qualification in FY 2022–23",
    straighten: true,
    brand: "WD-40 / Pidilite",
    title: "Platinum Club certificate",
    detail: "FY 2022–23 · Platinum program qualification",
    group: "recognition",
    image: "/certificates/wd40-platinum-club-2022-23.jpeg",
    width: 1280,
    height: 895,
    frame: {
      width: 1180,
      height: 790,
      sourceCorners: [[97, 98], [1181, 84], [1251, 830], [73, 856]],
    },
  },
  {
    id: "3m-appreciation",
    alt: "3M certificate of appreciation awarded to R B Traders for promoting safety culture in India",
    straighten: true,
    brand: "3M",
    title: "Certificate of appreciation",
    detail: "Recognition for driving the safety culture in India",
    group: "recognition",
    image: "/certificates/3m-appreciation.jpeg",
    width: 1280,
    height: 1067,
    frame: {
      width: 1280,
      height: 916,
      sourceCorners: [[44, 162], [1273, 135], [1274, 1014], [16, 1017]],
    },
  },
  {
    id: "indiamart-trust-seal",
    alt: "IndiaMART Trust Seal certificate for R B Traders, Maharashtra, issued January 2026 and valid through August 2027",
    brand: "IndiaMART",
    title: "Trust Seal certificate",
    detail: "January 2026–August 2027 · Certificate ID 68585",
    group: "recognition",
    image: "/certificates/indiamart-trust-seal-2027.jpeg",
    width: 1209,
    height: 1600,
  },
  {
    id: "wd40-platinum-recognition",
    alt: "Award recipient holding a WD-40 Platinum Club certificate and trophy at a recognition event",
    brand: "WD-40",
    title: "Platinum Club recognition",
    detail: "Award presentation photograph",
    group: "recognition",
    image: "/certificates/wd40-platinum-club-recognition.jpeg",
    width: 600,
    height: 800,
    previewCropPosition: "center 45%",
  },
];
export const appreciationCertificates = dealerCertificates.filter((certificate) =>
  ["wd40-platinum-2022-23", "3m-appreciation", "indiamart-trust-seal", "wd40-platinum-recognition"].includes(certificate.id),
);
export const authorizationCertificates = dealerCertificates.filter(
  (certificate) => !appreciationCertificates.includes(certificate),
);
export const appreciationContent = {
  eyebrow: "Awards & recognition",
  title: "Appreciation certificates",
  description: "Certificates of appreciation, recognition and trust from our industry partners.",
};

// Visible artwork in source pixels for brand grids and carousels.
export const productBrandFrames: Record<string, { width: number; height: number; viewBox: string; src?: string }> = {
  "Optibelt": { width: 200, height: 200, viewBox: "-3 43 206 113" },
  "Megadyne": { width: 599, height: 333, viewBox: "5 95 588 142" },
  "Hutchinson": { width: 1200, height: 630, viewBox: "-5 231 1209 167" },
  "Mitsuboshi": { width: 600, height: 600, viewBox: "34 23 531 554" },
  "3M": { width: 320, height: 320, viewBox: "12 82 296 156" },
  Polymaxx: { width: 500, height: 250, viewBox: "-7 -10.5 514 271" },
  "Anabond": { width: 225, height: 225, viewBox: "29 44 174 116" },
  "Araldite": { width: 408, height: 408, viewBox: "11 159 386 90" },
  "Metlok": { width: 447, height: 447, viewBox: "14 87 428 217" },
  "Bondtite": { width: 225, height: 225, viewBox: "11 79 203 68" },
  "Lapox": { width: 412, height: 354, viewBox: "11 110 389 134" },
  "Lord Adhesive": { width: 600, height: 600, viewBox: "42 225 516 152" },
  "Bando": { width: 2048, height: 2048, viewBox: "65 172 1918 1302" },
  "Habasit": { width: 2848, height: 1492, viewBox: "619 339 1613 819" },
  "TOCO": { width: 1942, height: 809, viewBox: "130 231 1690 381" },
  "THK": { width: 2440, height: 1728, viewBox: "103 413 2246 913" },
  "HIWIN": { width: 3552, height: 1184, viewBox: "27 113 3524 1025" },
  "ROBOT": { width: 739, height: 415, viewBox: "146 136 440 109" },
  "WD-40": { width: 1280, height: 703, viewBox: "312 129 640 464" },
  "Speb 7": { width: 512, height: 512, viewBox: "0 184 512 144" },
  "M-Seal": { width: 400, height: 126, viewBox: "16 22 368 82" },
  "Arofine Polymers": { width: 520, height: 520, viewBox: "25 202 462 103" },
  "SAV Chemicals": { width: 491, height: 407, viewBox: "78 132 305 112" },
  Fevicol: { width: 736, height: 736, viewBox: "43 204 650 329" },
  Pidilite: { width: 1052, height: 582, viewBox: "89 55 884 453" },
  Polygrip: { width: 242, height: 208, viewBox: "23 54 195 87" },
  "Fevi Kwik": {
    src: "/product-images/general-purpose/fevikwik-101.jpeg",
    width: 1000,
    height: 1000,
    viewBox: "145 339 513 135",
  },
};
export const getBrandLogo = (brand: string) => brandLogos[brandLogoAliases[brand] ?? brand];
export const getBrandFrame = (brand: string) =>
  productBrandFrames[brandLogoAliases[brand] ?? brand] ?? getBrandLogo(brand)?.stripFrame;
export const getBrandArtworkSrc = (brand: string) =>
  productBrandFrames[brand]?.src ?? getBrandLogo(brand)?.src;
export const justdialReviews = {
  title: "Customer reviews",
  description: "Customer feedback on our products and service.",
  invitationTitle: "Share your experience",
  source: "Justdial",
  scriptSrc: "https://www.justdial.com/Jd-Widget",
  badgeStyle: "b1",
  badgeCode: "Y3RyY3QlNDAlNDAlNDAwMjBQWFgyMCUyQlhYMjAlMkIxNzAxMDcxNjQ1NTUlMkJUNUQ0",
  listingUrl: "https://www.justdial.com/Pune/R-B-International-Belting-Nr-Hotel-Sai-Palace-Bhosari-Industrial-Estate/020PXX20-XX20-170107164555-T5D4_BZDET",
  linkLabel: "Read reviews",
  linkAccessibleLabel: "Read reviews on Justdial",
  rating: 5.0,
  reviewCount: 973,
  reviewCountLabel: "ratings",
  ratingsCheckedOn: "2026-10-19",
  loadingText: "Loading Justdial reviews...",
  unavailableText: "Read our customer reviews directly on Justdial.",
};
export const reviewPlatforms = [
  {
    id: "justdial",
    source: justdialReviews.source,
    title: justdialReviews.title,
    description: justdialReviews.description,
    listingUrl: justdialReviews.listingUrl,
    linkLabel: justdialReviews.linkLabel,
    linkAccessibleLabel: justdialReviews.linkAccessibleLabel,
    rating: justdialReviews.rating,
    reviewCount: justdialReviews.reviewCount,
    reviewCountLabel: justdialReviews.reviewCountLabel,
    ratingsCheckedOn: justdialReviews.ratingsCheckedOn,
  },
  {
    id: "google",
    source: "Google",
    title: "Customer reviews",
    description: "Read customer feedback and share your experience on Google.",
    listingUrl: "https://www.google.com/maps/place/R+B+International+Belting/@18.6224152,73.8385942,17z/data=!4m8!3m7!1s0x3bc2b87e4ebf7891:0x9d55af8e16815d4c!8m2!3d18.6224152!4d73.8385942!9m1!1b1!16s%2Fg%2F11f52g4513",
    linkLabel: "Read reviews",
    linkAccessibleLabel: "View RB International Belting & Automation on Google Maps",
    rating: 4.9,
    reviewCount: 1031,
    reviewCountLabel: "reviews",
    ratingsCheckedOn: "2026-10-27",
  },
  {
    id: "indiamart",
    source: "IndiaMART",
    title: "Products & enquiries",
    description: "Explore our industrial products and connect with us on IndiaMART.",
    listingUrl: "https://m.indiamart.com/r-btraders-pune/profile.html",
    linkLabel: "View profile",
    linkAccessibleLabel: "View our business profile on IndiaMART",
    rating: 4.3,
    reviewCount: 25,
    reviewCountLabel: "ratings",
    ratingsCheckedOn: "2026-10-19",
  },
] as const;
export type SubCategory = { slug: string; name: string; short: string; types: string[]; brands: string[]; applications: string };
export type Pillar = { key: PillarKey; name: string; kicker: string; description: string; image: "power" | "automation" | "adhesives"; subcategories: SubCategory[]; brands: string[] };
const typeDescriptions: Record<string,string> = {
  "Classical V-Belts":"A, B, C, D, E section for standard industrial drives",
  "Narrow V-Belts":"SPA, SPB, SPC, SPZ for high-power compact drives",
  "Micro V-Belts":"PJ, PK, PL, PM multi-rib for precision equipment",
  "Cogged V-Belts":"Notched profile for better flexibility and heat dissipation",
  "Variable Speed Belts":"Wide-angle belts for adjustable speed drives",
  "Link/Nutlink V-Belts":"Adjustable length, cut to size on site",
  "Banded V-Belts":"Multiple belts joined for heavy-duty shock loads",
  "Gates Polyflex JB":"Polyurethane belts in 3M, 5M, 7M and 11M pitches, designed for fatigue, wear, heat, oil and chemical resistance",
  "Gates Polyflex JB Belts":"Polyurethane belts in 3M, 5M, 7M and 11M pitches, designed for fatigue, wear, heat, oil and chemical resistance",
  "Rubber Timing Belts":"CTB trapezoidal and HTD/STD profiles, from MXL and XL through XXH and pitches from 3M to 20M",
  "PU Timing Belts":"Polyurethane synchronous belts in T, AT, HTD and CTB profiles, including T2.5, T5, T10, T20, AT5 and AT10 pitches",
  "Eagle PD Timing Belts":"Helical offset tooth timing belts available in 8M and 14M pitches",
  "Gates Polychain GT Carbon":"High-torque Gates Poly Chain GT belts for compact drives; available in 8MGT and 14MGT pitches",
  "Gates Polychain Belts":"High-torque synchronous belts for compact drives, available in 8MGT and 14MGT pitches",
  "Round PU Cords/Belts":"Weldable extruded polyurethane round profiles for power transmission and conveying, in diameters from 3 to 25 mm",
  "Steel Cord Flat Belts":"Flat power transmission belts for high-rpm applications, available in nylon, leather, PVC, PU, rubber and canvas",
};
export const describeType=(name:string)=>typeDescriptions[name] ?? `${name} for industrial equipment, replacement, maintenance and new machine builds. Ask our team for brand, size and application guidance.`;
const sub=(slug:string,name:string,short:string,types:string[],brands:string[],applications:string):SubCategory=>({slug,name,short,types,brands,applications});
const beltBrands=["Gates","Megadyne","Optibelt","Continental ContiTech","Goodyear","Bando"];
export const pillars: Record<PillarKey,Pillar> = {
 "power-transmission": { key:"power-transmission",name:"Power Transmission",kicker:"Belts & Drives",image:"power",description:"Belts, pulleys and tools that keep production lines moving, from one-off replacements to complete drive packages.",brands:["Fenner","Gates","Optibelt","Goodyear Eagle NRG","Continental ContiTech","Megadyne","Carlisle","PIX","Hutchinson","Mitsuboshi","Bando","Nitta","Habasit"],subcategories:[
  sub("v-belts","V-Belts","Classical, narrow, cogged, banded and variable speed V-belts for industrial drives.",["Classical V-Belts","Narrow V-Belts","Micro V-Belts","Banded V-Belts","Variable Speed Belts","Link/Nutlink V-Belts","Cogged V-Belts"],beltBrands,"Air Compressors | Centrifugal Pumps | Submersible Pumps | Blowers & Exhaust Fans | Lathe Machines | Milling Machines | Grinding Machines | Textile Looms | Packaging Machines | Conveyor Drives | Crushers & Mixers | HVAC Units | Diesel Generators | Printing Machines | Rice Mill Equipment | Sugar Cane Crushers | Flour Mill Machines | CNC/VMC/SPM Machines"),
  sub("timing-belts","Timing Belts","Rubber and PU synchronous belts in CTB, HTD, STD and PowerGrip GT profiles, including Poly Chain GT and Eagle PD options for compact, high-torque drives. PU profiles include T and AT pitches.",["Rubber Timing Belts","PU Timing Belts","PU Coated Timing Belts","Eagle PD Timing Belts","Gates Polychain GT Carbon","Gates Polyflex JB","HTD Belts","Special Timing Belts"],beltBrands,"CNC Routers & Machines | Pick-and-Place Systems | Packaging Lines | Labelling Machines | Printing Presses | Bottling & Filling Lines | Paper Converting Machines | Textile Spinning Frames | Injection Moulding Machines | Medical Diagnostic Equipment | 3D Printers | Laser Cutting Machines | Automatic Doors & Gates | Vending Machines | CNC/VMC/SPM Machines"),
  sub("conveyor-belts","Conveyor Belts","PU, PVC, modular, rubber and food-grade belts for material movement.",["General Purpose Conveyor Belts","PVC Conveyor Belts","PU Conveyor Belts","Both Side Fabric Conveyor Belts","Cleated & Sidewall Conveyor Belts","Diamond PVC Conveyor Belts","Ruff-Tuff Conveyor Belts","PVC V-Guide Center Profile","Cotton Conveyor Belts","Teflon Conveyor Belts","Rubber Conveyor Belts","Sugar Boiler Belts","Stone Crusher Belts","Bucket Elevator Belts","Alligator Joint Belts"],["Megadyne","Habasit","Polymaxx","Continental ContiTech"],"Food Processing Lines | Pharmaceutical Conveyance | Airport Baggage Handling | Warehouse Sorting | Bottling Plants | Cement & Mining Transport | Packaging End-of-Line | Logistics & Distribution | Grain & Agro Processing | Solar Panel Manufacturing | Automotive Assembly Lines | Electronics & PCB Assembly | Beverage & Dairy Canning | Bakery & Confectionery Lines | Seafood & Meat Processing | Corrugated Box & Paper | Textile & Garment Handling | E-Commerce Parcel Sorting | Tyre & Rubber Plants"),
  sub("caterpillar-belts","Caterpillar Belts","Caterpillar haul-off belts for gripping and pulling extruded products through production lines.",["Flat Caterpillar / Feeder Belts","Grooved / Dual-Sided Grooved Belts","Ribbed Caterpillar Belts","Chain Conveyor / Ribbed Caterpillar Belts"],[],"Plastic Pipe & Tube Extrusion | Internet Optic Fibre | Drip Irrigation Systems | Wire & Cable Manufacturing | Aluminium & Steel Profile Extrusion | Rubber Hose & Profile Lines | Wood-Plastic Composite & PVC Profiles | Packaging & Sheet Extrusion Lines"),
  sub("flat-belts","Flat Belts","High-efficiency flat transmission, steel cord, round PU and woven belts.",["Flat Transmission Belts","Steel Cord Flat Belts","Round PU Cords/Belts","Woven Belts"],["Megadyne","Hutchinson","Polymaxx"],"High-Speed Spindle Drives | Woodworking Planers & Saws | Textile Ring Frames | Paper Mill Rollers | Polishing & Buffing Machines | Leather Processing Equipment | Card Clothing Machines | Light-Duty Conveying | Envelope & Stationery Machines | Tobacco Processing Equipment"),
  sub("pulleys-and-bushes","Timing Pulleys, V-Pulleys & Bushes","Precision timing and V-pulleys with taper lock and keyless bushes.",["Timing Pulleys","CI Timing Pulleys","V-Pulleys","Taper Lock Bushes","Keyless Bushes"],["Fenner","Gates","PIX"],"HVAC Blowers & Exhaust Fans | Industrial Air Compressors | Centrifugal & Process Pumps | Conveyor Head & Tail Drives | CNC & Machine Tool Spindles | Packaging & Indexing Machinery | Crushers & Vibrating Screens | Textile Spinning & Weaving Looms | High-Torque Gearbox Reducers | Automated Robotics & Linear Actuators"),
  sub("accessories","Accessories & Tools","Tension testers, maintenance tools, cleaners and rust preventives.",["Belt Tension Testers","Maintenance Tools","Rust Preventives & Cleaners","Digital Tension Meter","X’Align Laser-guided Pulley Alignment Tool","PIX Service Kit","Collapsible Belt Length Measure","Belt Length Measurer","Analog Tension Tester","Belt Profile Gauge","PIX Belt Kit","Pulley Gauges","PIX Pentagon (Poly-V Belt Gauge)","PIX Pentagon (Timing Belt Gauges)","Banded Pulley Gauges"],["Gates","Fenner","WD-40","CRC"],"Belt Tension Measurement (all belt types) | Preventive Maintenance Checks | Belt Installation & Alignment | Rust Prevention on Shafts, Pulleys & Machine Surfaces | Bearing & Coupling Cleanup | Drive System Inspection") ]},
 automation:{key:"automation",name:"Automation & Motion Control",kicker:"Precision components",image:"automation",description:"Linear motion, robotics, motors, couplings and controllers for machine builders and production teams upgrading speed, accuracy and repeatability.",brands:["TOCO","THK","HIWIN","ROBOT","SZ-ROLLER","RB International Belting & Automation"],subcategories:[
  sub("linear-motion","Linear Motion Systems","Ball screws, guideways, shafts and rack systems for accurate movement.",["Ball Screws","Ball Screw Support Units","Linear Guideways","Linear Shafts","Racks & Pinions"],["Mitsubishi","RB International Belting & Automation"],"CNC Milling Machines | CNC Routers (Wood, Stone, Metal) | Laser Cutting Machines | Plasma Cutting Tables | 3D Printers (Industrial) | Pick-and-Place Gantries | Wafer Handling (Electronics) | PCB Drilling Machines | Coordinate Measuring Machines (CMM) | Engraving Machines | Glass Cutting Tables | Die Cutting Machines"),
  sub("robotics","Gantry Robots & Actuators","Gantry robot systems and linear actuators for automated handling.",["TGP Series","XYTH Series","TGH Series","TGPS Series","TGB Series","Mono Stage Systems"],["Mitsubishi","RB International Belting & Automation"],"Automated Assembly Lines | Material Handling Gantries | Palletizing Systems | Cartesian Pick-and-Place | Dispensing & Gluing Systems | Welding Automation | Sorting & Grading Lines | Vision-Guided Inspection Stations | Loading/Unloading Automation | Multi-Axis Positioning Systems"),
  sub("motors-and-drives","Motors & Drives","Servo, stepper and precision gearbox solutions for controlled motion.",["Servo Motors & Drives","Stepper Motors","Gearbox PAB/PPG/PPGA Series","Motor Driven Roller","Drum Motor","Drive Card for MDR"],["Mitsubishi","SZ-ROLLER","RB International Belting & Automation"],"CNC Machine Spindles | Robotic Arm Joints | Conveyor Speed Control | Packaging Machine Indexing | Textile Winding Machines | Label Applicators | Rotary Tables | Automatic Sliding Doors | Semiconductor Equipment | Pump & Fan Variable Speed Control | Elevator & Lift Systems"),
  sub("couplings","Couplings","Flexible, servo and encoder couplings for reliable shaft connection.",["Eurogrip Flexible Couplings","Servo Couplings","Encoder Couplings","Star Couplings","S-P Wrap Flex / Spider Couplings","Cushion Star Couplings","HRC Couplings","Pin-bush Couplings","Tyre Couplings","Gear Couplings","Resilient Grid Couplings"],["Gates","Fenner","PIX"],"Motor-to-Gearbox Connections | Servo Motor Shaft Linkage | Encoder Feedback Systems | CNC Spindle Drives | Pump-to-Motor Coupling | Conveyor Drive Units | Stepper Motor Assemblies | Precision Positioning Systems"),
  sub("controllers","Controllers","CNC and DSP controllers for coordinated industrial machine control.",["CNC Controllers","DSP Controllers"],["Mitsubishi","RB International Belting & Automation"],"CNC Router Control (3-axis, 4-axis) | CNC Engraving Machines | Woodworking CNC Centres | Stone Cutting CNC | Mould Processing CNC | Manual Pulse Generator (MPG) Handwheels for CNC | DSP Offline Control Units | Motion Control Interface Boards") ]},
 adhesives:{key:"adhesives",name:"Industrial Adhesives & Chemicals",kicker:"RB International Belting & Automation",image:"adhesives",description:"A complete MRO range covering threadlocking, sealing, structural bonding, tapes, cleaners and specialty maintenance chemicals.",brands:["Pidilite","Loctite","3M","Anabond","Araldite","Amico","Polymaxx","Speb 7","WD-40","CRC","BOSS Products","MxBon","Arofine Polymers","SAV Chemicals","Atul","Metlok"],subcategories:[
  sub("threadlockers","Threadlockers & Retaining Compounds","Lock fasteners and secure cylindrical assemblies against vibration.",["Medium Strength Threadlockers","High Strength Threadlockers","Bearing Retainers","Flange Sealants"],["Loctite","Anabond","3M"],"Bolt & Nut Assemblies (all machinery) | Stud Locking on Engines & Pumps | Bearing Retaining on Shafts | Cylindrical Part Fixing | Set Screw Locking | Hydraulic Fitting Sealing | Electrical Panel Fastener Locking"),
  sub("sealants","Silicone Sealants & Gasket Makers","Flexible sealing and formed-in-place gasketing for industrial assemblies.",["RTV Silicone Sealants","Gasket Makers","High Temperature Sealants"],["Boss Silicone","BOSS Products","Anabond","Polymaxx"],"Flange Sealing on Pumps & Compressors | Gearbox Gasket Replacement | Engine Covers & Oil Pans | HVAC Duct Sealing | Electrical Enclosure Sealing | Pipe Joint Sealing | Windshield & Glass Bonding | Cold Room & Clean Room Sealing"),
  sub("structural","Structural & Epoxy Adhesives","High-strength bonding for metal, composite, plastic and repair work.",["Two-Part Epoxies","Structural Acrylics","Metal Repair Compounds","Industrial Bonding Adhesives"],["Araldite","Lapox","Loctite","Lord Adhesive","Bond Tide","Metlok","MxBon","BOSS Products"],"Metal-to-Metal Bonding | Broken Part Repair | Fixture & Jig Assembly | Machine Base Grouting & Levelling | Crack Filling in Castings | Composite Material Bonding | Tool & Die Repair | Pipe & Tank Leak Repair"),
  sub("general-purpose","General Purpose & Wood Adhesives","Reliable bonding products for wood, maintenance and rapid repairs.",["Wood Adhesives","Instant Adhesives","Construction Chemicals","Contact Adhesives"],["Fevicol","Pidilite IBS","Dr. Fixit","Polygrip","BOSS Products"],"Furniture Assembly | Plywood & Laminate Bonding | Packaging Box Making | POP & Interior Work | Tile & Flooring Fixing | Waterproofing Applications | Shoe & Leather Bonding | Paper & Carton Sealing"),
  sub("specialty","Specialty Chemicals & MRO","Cleaners, lubricants, rust preventives, putties and maintenance products.",["Penetrating Lubricants","Electrical Cleaners","Steel Putty","Hot Melt Adhesives","Rust Preventives"],["WD-40","CRC","Speb 7","M-Seal","Arofine Polymers","SAV Chemicals"],"Rust Removal from Machine Surfaces | Bolt & Nut Loosening (Seized Parts) | Contact Cleaning on Electrical Panels | Mould Release Applications | General Lubrication & Penetration | Quick Metal Repair (M-Seal) | Moisture Displacement on Electrical Components | Preventive Spray Coating on Exposed Metal"),
  sub("tapes","Industrial Tapes & Compounds","Industrial tapes and compounds for fixing, masking, sealing and protection.",["Double-Sided Tapes","Foam Tapes","Masking Tapes","Specialty Compounds"],["3M","Polymaxx"],"Surface Mounting & Bonding (replacing screws) | Electrical Insulation & Wrapping | Masking during Paint & Coating | Packaging & Carton Sealing | Floor Marking in Factories | Nameplate & Label Mounting | Heat Shielding & Insulation Wrapping") ]}
};
export const pillarList=Object.values(pillars);
export const allBrands=Array.from(new Set(pillarList.flatMap(p=>p.brands)));
export const industryCoverage = {
  eyebrow: "Industry coverage",
  title: "Industrial Belts, Adhesives & Automation for Every Sector",
  instruction: "Select an industry to explore how we support your production.",
};
export const industries = [
  { name: "Automotive & Auto Components", image: "/product-images/timing-belts/eagle-pd-timing-belts.jpg", imageAlt: "Eagle PD timing belts for automotive and component drives", imageWidth: 1200, imageHeight: 896, description: "High-torque drive belts, precision linear motion, and structural adhesives for automotive assembly lines." },
  { name: "Food & Beverage Processing", image: "/product-images/conveyor-belts/pu-pvc-conveyor-belt-1280.webp", imageAlt: "PU and PVC conveyor belt range for food and beverage processing", imageWidth: 1200, imageHeight: 896, description: "Washdown-ready PU/PVC conveyor belts, timing drives, and food-safe sealants for hygienic processing lines." },
  { name: "Packaging & Printing", image: "/product-images/timing-belts/black-toothed-belts.jpg", imageAlt: "Toothed timing belts for packaging and printing machinery", imageWidth: 1200, imageHeight: 896, description: "Precision timing belts, servo motion systems, and fast-curing adhesives for continuous packaging and print runs." },
  { name: "Pharmaceuticals", image: "/product-images/conveyor-belts/plastic-modular-conveyor-belt-1280.webp", imageAlt: "Plastic modular conveyor belt for pharmaceutical production lines", imageWidth: 1200, imageHeight: 896, description: "Contamination-free conveyor belts, compact linear actuators, and cleanroom MRO solutions for pharma plants." },
  { name: "Textiles & Garments", image: "/product-images/flat-belts/flat-transmission-belt.jpg", imageAlt: "Flat transmission belt range for textile machinery", imageWidth: 1200, imageHeight: 896, description: "High-grip flat belts, multi-ribbed V-belts, and drive pulleys built for continuous 24/7 textile mill operation." },
  { name: "Cement, Mining & Heavy Industries", image: "/product-images/conveyor-belts/rubber-conveyor-belt-1280.webp", imageAlt: "Heavy-duty rubber conveyor belt range for bulk material handling", imageWidth: 1200, imageHeight: 896, description: "Abrasion-resistant rubber conveyor belts, heavy V-drives, and high-load couplings for bulk material handling." },
  { name: "Logistics, Warehousing & Material Handling", image: "/product-images/conveyor-belts/cleated-conveyor-belt-1280.webp", imageAlt: "Cleated conveyor belt range for material handling", imageWidth: 1200, imageHeight: 896, description: "High-friction incline conveyor belts, geared motors, and roller-drive components for automated sorting hubs." },
  { name: "OEM & Machine Building", image: "/product-images/linear-motion/linear-guideways-1280.webp", imageAlt: "Linear guideways for OEM machinery and automation", imageWidth: 1200, imageHeight: 896, description: "Complete motion control packages, synchronous drives, and threadlockers for custom machine builders." },
  { name: "General Manufacturing & Job Shops", image: "/product-images/v-belts/classical-v-belts.jpg", imageAlt: "Classical V-belts for manufacturing and job shop machinery", imageWidth: 1200, imageHeight: 896, description: "Everyday replacement V-belts, taper-lock pulleys, and industrial MRO adhesives for rapid plant maintenance." },
] as const;
export const navItems=[{label:"Home",to:"/"},{label:"About",to:"/about"},{label:"Power Transmission",to:"/power-transmission"},{label:"Automation",to:"/automation"},{label:"Adhesives",to:"/adhesives"},{label:"Contact",to:"/contact"},{label:"Franchise",to:"/franchise"}] as const;
export const productTypeAnchor = (name: string) => `type-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
export const searchItems = pillarList.flatMap(pillar => [
  { name: pillar.name, to: `/${pillar.key}`, context: "Product division", keywords: `${pillar.name} ${pillar.kicker}` },
  ...pillar.subcategories.flatMap(sub => [
    { name: sub.name, to: `/${pillar.key}?product=${encodeURIComponent(sub.slug)}`, context: pillar.name, keywords: [sub.name, ...sub.types, ...sub.brands, sub.applications].join(" ") },
    ...sub.types.map(type => ({ name: type, to: `/${pillar.key}?product=${encodeURIComponent(sub.slug)}`, context: `${pillar.name} · ${sub.name}`, keywords: `${type} ${sub.name} ${sub.brands.join(" ")}` })),
    ...sub.brands.map(brand => ({ name: `${brand} — ${sub.name}`, to: `/${pillar.key}?product=${encodeURIComponent(sub.slug)}`, context: pillar.name, keywords: `${brand} ${sub.name} ${sub.types.join(" ")}` })),
  ]),
]).concat(logoBrands.map(brand => ({ name: brand, to: "/#brand-partners", context: "Brand partner", keywords: brand })));

const normalizeSearch = (value: string) => value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
export function searchProducts(query: string) {
  const normalized = normalizeSearch(query);
  if (!normalized) return [];
  const exactMatches = searchItems.filter(item => normalizeSearch(item.name) === normalized);
  if (exactMatches.length) return exactMatches;
  const tokens = normalized.split(/\s+/);
  return searchItems
    .filter(item => {
      const words = normalizeSearch(item.name).split(/\s+/);
      return tokens.every(token => words.some(word => token.length === 1 ? word === token : word.startsWith(token)));
    })
    .map(item => {
      const name = normalizeSearch(item.name);
      const score = name === normalized ? 0 : name.startsWith(normalized) ? 1 : name.includes(normalized) ? 2 : tokens.every(token => name.includes(token)) ? 3 : 4;
      return { item, score };
    })
    .sort((a, b) => a.score - b.score)
    .map(({ item }) => item);
}


export type RangeGuidance = {
  explanation: string;
  selection: readonly string[];
  question: string;
  answer: string;
  related: readonly string[];
};
export const rangeGuidance: Record<string, RangeGuidance> = {
  "v-belts": {
    explanation: "V-belts transmit power through friction between the belt and pulley grooves. Match the belt section and length reference to the pulley and drive before choosing a replacement.",
    selection: ["Existing belt marking, section and length reference", "Pulley groove profile, drive speed, power and number of belts", "Temperature, contamination and whether a matched set is required"],
    question: "Is a V-belt interchangeable with a timing belt?",
    answer: "No. A timing belt uses teeth engaging with a matching pulley, while a V-belt runs in grooves. The pulley and drive design determine which belt is suitable.",
    related: ["timing-belts", "pulleys-and-bushes", "accessories"],
  },
  "timing-belts": {
    explanation: "Synchronous timing belts use teeth and a matching pulley profile to coordinate shaft movement. The tooth profile, pitch and width must suit the drive; the existing part code is the best starting point.",
    selection: ["Belt code, tooth profile, pitch, tooth count or specified length, and width", "Pulley details, drive power, speed and positioning requirement", "Existing construction and environmental conditions"],
    question: "What does timing belt pitch mean?",
    answer: "Pitch is the spacing between adjacent belt teeth. Matching pitch alone is insufficient: tooth shape, width and pulley compatibility must also be checked against the manufacturer specification.",
    related: ["pulleys-and-bushes", "linear-motion", "motors-and-drives"],
  },
  "conveyor-belts": {
    explanation: "Conveyor belts carry materials between process stages. Select the surface, construction and joint for the conveyed product, loading, cleaning method and conveyor geometry.",
    selection: ["Belt width, length, thickness and existing material or code", "Conveyed material, load, speed, incline and roller diameter", "Joint, cleats, sidewalls, cleaning chemicals and any required food-contact documentation"],
    question: "Can any PU or PVC belt be used for food contact?",
    answer: "Do not assume suitability from the material name. Request the selected manufacturer's documentation for the exact belt and intended contact, cleaning and temperature conditions.",
    related: ["flat-belts", "caterpillar-belts", "accessories"],
  },
  "caterpillar-belts": {
    explanation: "Caterpillar haul-off belts grip and pull extruded pipe, cable or profiles along a production line. Contact surface and geometry need to match the haul-off machine and the product being pulled.",
    selection: ["Machine model, existing belt reference, dimensions and drawing", "Extruded product, line speed and pulling load", "Contact-surface requirements and operating temperature"],
    question: "What information identifies a replacement haul-off belt?",
    answer: "Provide the existing code or drawing, belt dimensions, machine details and photographs of the contact surface and drive side. Confirm construction and fit before ordering.",
    related: ["conveyor-belts", "timing-belts"],
  },
  "flat-belts": {
    explanation: "Flat transmission belts transfer motion between compatible pulley surfaces. Choose the construction and dimensions for the drive; a conveyor belt and a transmission belt are not automatically interchangeable.",
    selection: ["Existing belt code, width, thickness and length", "Pulley dimensions, drive speed, power and joint arrangement", "Contact surface, tensioning method and operating environment"],
    question: "How do flat transmission belts differ from conveyor belts?",
    answer: "Transmission belts primarily transfer power, while conveyor belts primarily carry materials. Suitability depends on the machine, construction and manufacturer specification rather than appearance alone.",
    related: ["conveyor-belts", "v-belts", "accessories"],
  },
  "pulleys-and-bushes": {
    explanation: "Pulleys engage the belt and set the drive ratio. Bushes connect compatible hubs to shafts. Belt profile, pulley geometry and shaft fit must be checked together.",
    selection: ["V-groove section or timing tooth profile and pitch", "Pulley diameter, grooves or tooth count, and belt width", "Shaft diameter, keyway, hub dimensions and bush reference"],
    question: "Is the shaft diameter enough to choose a taper lock bush?",
    answer: "No. The bush series, matching hub, bore, keyway and application loads must also suit the assembly. Share the existing bush reference or a dimensioned drawing.",
    related: ["v-belts", "timing-belts", "couplings"],
  },
  "couplings": {
    explanation: "Shaft couplings connect rotating components. Coupling selection depends on torque, speed, shaft geometry and the permitted misalignment or positioning behaviour of the application.",
    selection: ["Both shaft diameters, keyways and space between shaft ends", "Torque or motor power, operating speed and load changes", "Alignment, backlash requirement, environment and existing coupling code"],
    question: "Can a flexible coupling replace correct shaft alignment?",
    answer: "No. Flexible elements accommodate only the limits specified by their manufacturer. Confirm alignment and installation requirements for the selected coupling.",
    related: ["motors-and-drives", "linear-motion", "pulleys-and-bushes"],
  },
  "accessories": {
    explanation: "Belt measuring, tension and pulley-alignment tools help identify replacement parts and maintain belt drives. Choose the instrument and procedure for the belt and machine involved.",
    selection: ["Belt type, drive layout and measurement task", "Required measurement range and manufacturer tensioning instructions", "Instrument reference and any calibration or service requirements"],
    question: "Is there one correct tension for every industrial belt?",
    answer: "No. Tension depends on the belt, span and drive design. Use the belt or machine manufacturer's specified method and values for the exact installation.",
    related: ["v-belts", "timing-belts", "pulleys-and-bushes"],
  },
  "linear-motion": {
    explanation: "Linear motion systems guide or drive movement along a straight path. Guideways support and constrain motion; ball screws convert rotary movement into linear travel.",
    selection: ["Existing guideway or screw code and a dimensioned drawing", "Load, travel, mounting orientation and required positioning behaviour", "Screw lead, drive speed, end supports, lubrication and environmental conditions"],
    question: "What is the lead of a ball screw?",
    answer: "Lead is the linear travel produced by one screw revolution. It affects the relationship between motor speed and travel speed; load, accuracy and support details still need to be checked.",
    related: ["motors-and-drives", "couplings", "robotics"],
  },
  "robotics": {
    explanation: "Gantry robots and actuators move loads between defined positions in automated processes. The axis arrangement and controls must be matched to the task and machine integration.",
    selection: ["Payload including tooling, travel on each axis and cycle requirement", "Mounting orientation, available space and working environment", "Controller, feedback, safety and integration requirements"],
    question: "What should a gantry enquiry include?",
    answer: "Share the task, payload, travel, required cycle, machine drawing and existing control system. Final configuration requires a review of the mechanical and control requirements.",
    related: ["linear-motion", "motors-and-drives", "controllers"],
  },
  "motors-and-drives": {
    explanation: "Motors and drives provide controlled rotary motion. The motor, drive, feedback and any gearbox must work together with the load and control system.",
    selection: ["Existing motor and drive codes, supply and controller interface", "Load torque, speed range, acceleration and operating cycle", "Mounting, shaft, feedback, brake and gearbox details where applicable"],
    question: "Can a servo drive be selected only from motor power?",
    answer: "No. Electrical ratings, feedback, control interface, duty and manufacturer compatibility also matter. Share both motor and drive references when replacing an installed system.",
    related: ["controllers", "couplings", "linear-motion"],
  },
  "controllers": {
    explanation: "Machine controllers coordinate motion and process signals. Replacement or integration requires matching the axis functions, drive interface, feedback and machine software requirements.",
    selection: ["Machine type, controller code, axis count and existing software", "Drive interfaces, feedback and input/output requirements", "Program format, operator interface and integration documentation"],
    question: "What is needed to check controller compatibility?",
    answer: "Provide the machine and controller references, wiring/interface documents and the required process functions. A similar enclosure or connector does not establish compatibility.",
    related: ["motors-and-drives", "robotics", "linear-motion"],
  },
  "threadlockers": {
    explanation: "Threadlockers help secure threaded fasteners against loosening. Select the grade for the fastener material, size, required removal method and service conditions.",
    selection: ["Fastener material, diameter and existing grade", "Required strength, disassembly method and service temperature", "Surface cleanliness, coatings and curing requirements"],
    question: "Is the strongest threadlocker always the best choice?",
    answer: "No. Strength and removal method must suit the joint and maintenance plan. Check the manufacturer's technical data sheet for the actual fastener and service conditions.",
    related: ["sealants", "general-purpose", "specialty"],
  },
  "sealants": {
    explanation: "Industrial sealants help prevent leakage through specified joints. The joint design, gap, fluids and temperature determine which sealing chemistry is suitable.",
    selection: ["Joint type, substrate materials and gap", "Fluid or gas exposure, pressure and temperature conditions", "Required cure time, disassembly and existing product grade"],
    question: "Can one sealant be used on every threaded or flange joint?",
    answer: "No. Joint geometry, materials and exposure conditions differ. Select against the manufacturer's data sheet and the requirements of the actual assembly.",
    related: ["threadlockers", "general-purpose", "structural"],
  },
  "general-purpose": {
    explanation: "Wood, contact and instant adhesives serve different bonding tasks. Select a product for the actual substrates, joint design and service conditions rather than treating all general-purpose adhesives as equivalent.",
    selection: ["Substrate materials, porosity, coatings and joint gap", "Indoor or outdoor exposure, moisture and expected load", "Assembly time, clamping, curing conditions and existing product reference"],
    question: "Can wood adhesive and instant adhesive be used interchangeably?",
    answer: "No. Their application and curing requirements differ. Confirm the chosen grade for the actual substrates, bond area and service conditions using the manufacturer's technical data sheet.",
    related: ["structural", "tapes", "specialty"],
  },
  "structural": {
    explanation: "Structural adhesives bond components through a prepared joint. Substrates, joint design, load and curing conditions must be considered together rather than selecting by brand alone.",
    selection: ["Both substrates, coatings, bond area and joint gap", "Load type, vibration, fluids and service temperature", "Surface preparation, working time and cure process"],
    question: "Can an adhesive bond any two materials without preparation?",
    answer: "No. Surface condition and material compatibility affect bonding. Use the chosen manufacturer's technical data sheet and validate the proposed joint in the intended application.",
    related: ["sealants", "tapes", "specialty"],
  },
  "specialty": {
    explanation: "Maintenance chemicals include cleaners, lubricants and repair products with different functions. Choose the product for the substrate, contamination and operating conditions, with its safety data sheet available.",
    selection: ["Maintenance task, substrate and contamination", "Temperature, electrical isolation and material-compatibility requirements", "Existing grade, application method and technical/safety data sheets"],
    question: "Can any electrical cleaner be used on an energized panel?",
    answer: "Do not assume this is safe. Follow the equipment isolation procedure and the exact cleaner's safety and technical instructions before use.",
    related: ["threadlockers", "structural", "accessories"],
  },
  "tapes": {
    explanation: "Industrial tapes join, mask or protect surfaces depending on their backing and adhesive. Surface energy, contact pressure, load and exposure conditions affect selection.",
    selection: ["Substrates, surface finish and tape width", "Load direction, temperature, moisture and chemical exposure", "Required thickness, removability and surface preparation"],
    question: "Does tape width alone determine bond suitability?",
    answer: "No. Adhesive compatibility, surface preparation, bond area and service conditions also matter. Confirm the exact tape grade against the manufacturer's technical guidance.",
    related: ["structural", "sealants", "specialty"],
  },
};
export function relatedRanges(sub: SubCategory) {
  return (rangeGuidance[sub.slug]?.related ?? []).flatMap(slug =>
    pillarList.flatMap(pillar => pillar.subcategories.filter(item => item.slug === slug).map(item => ({
      name: item.name, to: `/${pillar.key}/${item.slug}`,
    }))),
  );
}
export const rangeGuidanceContent = {
  title: "Selection and application guidance",
  inputsTitle: "Details to include in your enquiry",
  relatedTitle: "Related components",
  disclaimer: "Exact size, material, compatibility and availability are confirmed against the selected manufacturer's documentation. No model-specific specification is implied by this range page.",
};

const productRangePopup = (pillar: PillarKey, slug: string) => `/${pillar}?product=${encodeURIComponent(slug)}`;
export const industryProductLinks = {
  "Automotive & Auto Components": [
    { name: "V-Belts", to: productRangePopup("power-transmission", "v-belts") },
    { name: "Robotics & Actuators", to: productRangePopup("automation", "robotics") },
    { name: "Structural & Epoxy Adhesives", to: productRangePopup("adhesives", "structural") },
  ],
  "Food & Beverage Processing": [
    { name: "Conveyor Belts", to: productRangePopup("power-transmission", "conveyor-belts") },
    { name: "Timing Belts", to: productRangePopup("power-transmission", "timing-belts") },
    { name: "Silicone Sealants & Gasket Makers", to: productRangePopup("adhesives", "sealants") },
  ],
  "Packaging & Printing": [
    { name: "Timing Belts", to: productRangePopup("power-transmission", "timing-belts") },
    { name: "Linear Motion Systems", to: productRangePopup("automation", "linear-motion") },
    { name: "Industrial Tapes & Compounds", to: productRangePopup("adhesives", "tapes") },
  ],
  Pharmaceuticals: [
    { name: "Conveyor Belts", to: productRangePopup("power-transmission", "conveyor-belts") },
    { name: "Linear Motion Systems", to: productRangePopup("automation", "linear-motion") },
    { name: "Specialty Chemicals & MRO", to: productRangePopup("adhesives", "specialty") },
  ],
  "Textiles & Garments": [
    { name: "Flat Belts", to: productRangePopup("power-transmission", "flat-belts") },
    { name: "V-Belts", to: productRangePopup("power-transmission", "v-belts") },
    { name: "V-Pulleys & Bushes", to: productRangePopup("power-transmission", "pulleys-and-bushes") },
  ],
  "Cement, Mining & Heavy Industries": [
    { name: "Conveyor Belts", to: productRangePopup("power-transmission", "conveyor-belts") },
    { name: "V-Belts", to: productRangePopup("power-transmission", "v-belts") },
    { name: "Couplings", to: productRangePopup("automation", "couplings") },
  ],
  "Logistics, Warehousing & Material Handling": [
    { name: "Conveyor Belts", to: productRangePopup("power-transmission", "conveyor-belts") },
    { name: "Motors & Drives", to: productRangePopup("automation", "motors-and-drives") },
    { name: "V-Pulleys & Bushes", to: productRangePopup("power-transmission", "pulleys-and-bushes") },
  ],
  "OEM & Machine Building": [
    { name: "Linear Motion Systems", to: productRangePopup("automation", "linear-motion") },
    { name: "Controllers", to: productRangePopup("automation", "controllers") },
    { name: "Threadlockers & Retaining Compounds", to: productRangePopup("adhesives", "threadlockers") },
  ],
  "General Manufacturing & Job Shops": [
    { name: "V-Belts", to: productRangePopup("power-transmission", "v-belts") },
    { name: "V-Pulleys & Bushes", to: productRangePopup("power-transmission", "pulleys-and-bushes") },
    { name: "Specialty Chemicals & MRO", to: productRangePopup("adhesives", "specialty") },
  ],
} as const;

export const contactFaqs = [
  {
    question: "What details should I share for a fast quotation?",
    answer:
      "Share the product type, brand preference, size or part number, quantity, machine application and delivery location. Photos of existing markings or drawings help our team identify the correct option faster.",
  },
  {
    question: "Do you supply outside Pune?",
    answer:
      "Yes. We supply PAN India with same-day dispatch from Pune. We also export to Middle East, Europe, Australia and Southeast Asia.",
  },
  {
    question: "Can you help if I do not know the exact product code?",
    answer:
      "Yes. Send the application, current product photo, size, pulley or machine details, and our team will help shortlist suitable belting, automation or adhesive options.",
  },
  {
    question: "Are you authorized dealers for Gates and Fenner belts?",
    answer:
      "Yes. We are authorized dealers for Gates, Fenner, PIX, Optibelt, Loctite, Pidilite, 3M, WD-40 and other leading industrial brands. All products are genuine with manufacturer warranty.",
  },
  {
    question: "How quickly will your team respond?",
    answer:
      "Enquiries received during working hours typically get a response within 2-4 hours via phone, email or WhatsApp.",
  },
  {
    question: "What is the minimum order quantity?",
    answer: "No fixed MOQ for most stocked products. For custom or bulk orders, quantities may vary by product and brand. Contact us with your requirement for exact details.",
  },
];

export const mainPageSeo = {
  "/": {
    title: "RB International Belting & Automation | Industrial Belts, Automation & Exports India",
    description: "Leading supplier & exporter of industrial belts, automation components, and adhesives serving Pan-India industrial zones, SEZs, and global markets.",
  },
  "/about": {
    title: "About RB International Belting & Automation | Pan-India Industrial Supplier & Exporter",
    description: "Discover RB International Belting & Automation. We deliver reliable power transmission, automation, and chemical solutions to Indian SEZs, OEMs, and export clients worldwide.",
  },
  "/power-transmission": {
    title: "Power Transmission, V-Belts & Conveyor Belts Exporter India",
    description: "Source high-performance V-belts, timing belts, and conveyor belts in bulk from RB International Belting & Automation. Trusted supplier for Indian industrial hubs, SEZs & exports.",
  },
  "/automation": {
    title: "Industrial Automation & Motion Control Supplier India & SEZ",
    description: "Upgrade factory efficiency with precision automation and motion control components. Fast Pan-India delivery across industrial corridors, SEZs and exports.",
  },
  "/adhesives": {
    title: "Industrial Adhesives & Specialty Chemicals Supplier India",
    description: "High-strength industrial adhesives, sealants, and specialty chemicals for manufacturing units, SEZs, and bulk export orders across India and overseas.",
  },
  "/contact": {
    title: "Contact RB International Belting & Automation | Pan-India & Export Inquiries",
    description: "Connect with RB International Belting & Automation for bulk quotes, technical support, and export logistics across Pan-India industrial zones, SEZs, and global destinations.",
  },
  "/franchise": {
    title: "Industrial Supply & Automation Franchise Opportunities India",
    description: "Partner with RB International Belting & Automation to distribute industrial belts, automation, and adhesives in fast-growing Indian industrial corridors and upcoming SEZs.",
  },
} as const;

// Only named catalogue items opt into Product markup; family pages stay collections.
export const catalogueProductModels = [
  { path: "/power-transmission/timing-belts", name: "Gates Polychain GT Carbon", brand: "Gates" },
  { path: "/power-transmission/accessories", name: "PIX Service Kit", brand: "PIX" },
  { path: "/power-transmission/accessories", name: "PIX Belt Kit", brand: "PIX" },
] as const;

// Public-site crawl policy includes AI search, user retrieval and model-training bots.
export const aiCrawlerUserAgents = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
] as const;
