export const site = {
  name: "Dream Home",
  tagline: "Property Consultants",
  handle: "@dream_home_27",
  instagram: "https://www.instagram.com/dream_home_27/",
  phoneDisplay: "93265 29527",
  phoneRaw: "+919326529527",
  whatsapp: "919326529527",
  email: "hello@dreamhomeproperties.in",
  address: "Karanjade, Panvel, Navi Mumbai – 410206",
  hours: "Mon – Sun · 9:00 AM to 8:00 PM",
  mapQuery: "Karanjade, Panvel, Navi Mumbai",
  people: ["Harsha Harsha", "Dream Home"],
};

export type PropertyStatus = "Ready to Move" | "Under Construction" | "New Launch";

export type Property = {
  id: string;
  title: string;
  location: string;
  bhk: 1 | 2 | 3;
  price: number;
  area: number;
  baths: number;
  status: PropertyStatus;
  image: string;
  tags: string[];
  description: string;
  amenities: string[];
  featured?: boolean;
};

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export const properties: Property[] = [
  {
    id: "shreeji-heights",
    title: "Shreeji Heights",
    location: "Karanjade, Panvel",
    bhk: 1,
    price: 47,
    area: 640,
    baths: 1,
    status: "Ready to Move",
    image: u("1600585154340-be6161a56a0c"),
    tags: ["Corner unit", "Vastu compliant"],
    description:
      "A bright, well-planned 1 BHK in the heart of Karanjade with excellent ventilation, a covered parking slot and easy access to the Panvel highway.",
    amenities: ["Covered parking", "24×7 water", "Lift", "CCTV", "Power backup"],
    featured: true,
  },
  {
    id: "sai-residency",
    title: "Sai Residency",
    location: "Karanjade, Panvel",
    bhk: 2,
    price: 71.5,
    area: 980,
    baths: 2,
    status: "Under Construction",
    image: u("1600596542815-ffad4c1539a9"),
    tags: ["Possession 2027", "Garden facing"],
    description:
      "Spacious 2 BHK homes with a large living room, garden-facing balconies and a rooftop community space. Ideal for young families moving to Panvel.",
    amenities: ["Garden", "Kids' play area", "Gym", "Clubhouse", "Reserved parking"],
    featured: true,
  },
  {
    id: "dream-casa",
    title: "Dream Casa",
    location: "Panvel, Navi Mumbai",
    bhk: 1,
    price: 51.5,
    area: 690,
    baths: 1,
    status: "Ready to Move",
    image: u("1600607687939-ce8a6c25118c"),
    tags: ["Fully furnished", "Near station"],
    description:
      "Move-in ready 1 BHK just minutes from Panvel station. Comes with modular kitchen, wardrobes and a smart layout that makes the most of every square foot.",
    amenities: ["Modular kitchen", "Wardrobes", "Lift", "Security", "Visitor parking"],
    featured: true,
  },
  {
    id: "green-meadows",
    title: "Green Meadows",
    location: "Karanjade, Panvel",
    bhk: 2,
    price: 85,
    area: 1050,
    baths: 2,
    status: "Ready to Move",
    image: u("1600566753086-00f18fb6b3ea"),
    tags: ["Premium tower", "Podium parking"],
    description:
      "Premium 2 BHK with a wide deck, imported fittings and podium parking in one of Karanjade's most sought-after gated communities.",
    amenities: ["Podium parking", "Swimming pool", "Gym", "Intercom", "Power backup"],
    featured: true,
  },
  {
    id: "karanjade-greens",
    title: "Karanjade Greens",
    location: "Karanjade, Panvel",
    bhk: 3,
    price: 115,
    area: 1350,
    baths: 3,
    status: "New Launch",
    image: u("1613490493576-7fde63acd811"),
    tags: ["Launch price", "Limited units"],
    description:
      "A limited collection of 3 BHK residences with double balconies, a private study nook and access to a landscaped central courtyard.",
    amenities: ["Clubhouse", "Pool", "Landscaped garden", "EV charging", "Concierge"],
  },
  {
    id: "panvel-pride",
    title: "Panvel Pride",
    location: "Old Panvel, Panvel",
    bhk: 1,
    price: 44,
    area: 610,
    baths: 1,
    status: "Ready to Move",
    image: u("1600047509807-ba8f99d2cdde"),
    tags: ["Budget friendly", "High rental demand"],
    description:
      "An affordable, well-connected 1 BHK that works beautifully as a first home or a rental investment close to schools and the market.",
    amenities: ["Lift", "Water tank", "Security", "Two-wheeler parking"],
  },
  {
    id: "skyline-residency",
    title: "Skyline Residency",
    location: "Karanjade, Panvel",
    bhk: 2,
    price: 68,
    area: 940,
    baths: 2,
    status: "Under Construction",
    image: u("1600607687920-4e2a09cf159d"),
    tags: ["Early bird offer", "Hill view"],
    description:
      "Thoughtfully designed 2 BHK homes with hill views, cross ventilation and a dedicated work-from-home corner in every unit.",
    amenities: ["Hill view", "Gym", "Amphitheatre", "Kids' zone", "Parking"],
  },
  {
    id: "om-sai-complex",
    title: "Om Sai Complex",
    location: "Karanjade, Panvel",
    bhk: 2,
    price: 62,
    area: 900,
    baths: 2,
    status: "Ready to Move",
    image: u("1560448204-e02f11c3d0e2"),
    tags: ["Well maintained", "Ready possession"],
    description:
      "A calm, well-maintained society with ready-possession 2 BHK flats, walkable to daily-needs shops, schools and the local bus stop.",
    amenities: ["Parking", "Lift", "Society hall", "CCTV", "Water supply"],
  },
];

export const services = [
  {
    title: "Buy your dream home",
    description:
      "Handpicked 1, 2 and 3 BHK homes across Karanjade and Panvel, matched to your budget and lifestyle.",
    icon: "home",
  },
  {
    title: "Sell with confidence",
    description:
      "Fair valuation, professional photos and a ready network of buyers so your property sells at the right price.",
    icon: "tag",
  },
  {
    title: "Rentals & tenants",
    description:
      "Verified tenants and clean rental agreements for owners, plus honest options for families looking to rent.",
    icon: "key",
  },
  {
    title: "Home loan assistance",
    description:
      "Guidance on eligibility and documentation with leading banks, so financing never slows you down.",
    icon: "banknote",
  },
  {
    title: "Legal & paperwork",
    description:
      "Title checks, sale deeds, stamp duty and registration handled carefully from the first visit to handover.",
    icon: "file",
  },
  {
    title: "Guided site visits",
    description:
      "Honest, no-pressure visits to shortlisted projects — including the questions most buyers forget to ask.",
    icon: "map",
  },
];

export const testimonials = [
  {
    quote:
      "We found our first 1 BHK in Karanjade through Dream Home. Harsha sir explained every document patiently and the whole process felt effortless.",
    name: "Rohit & Sneha Patil",
    detail: "Bought a 1 BHK in Karanjade",
  },
  {
    quote:
      "I was relocating from Mumbai and had only a weekend to decide. They lined up five site visits and helped me close a 2 BHK within my budget.",
    name: "Amit Sharma",
    detail: "Bought a 2 BHK in Panvel",
  },
  {
    quote:
      "Honest advice and zero pressure. They told us which projects to avoid, not just what to buy. That's rare and it built real trust.",
    name: "Priya Nair",
    detail: "Bought a 2 BHK in Karanjade",
  },
];

export const faqs = [
  {
    q: "Which areas do you cover?",
    a: "We focus on Karanjade and Panvel in Navi Mumbai, including nearby pockets such as Old Panvel, New Panvel and the Karanjade–Kalundre belt.",
  },
  {
    q: "What is the starting budget for a 1 BHK?",
    a: "Well-maintained 1 BHK homes in Karanjade typically start around ₹44 lakh and go up to ₹52 lakh depending on the building, floor and furnishing.",
  },
  {
    q: "Do you charge buyers a fee?",
    a: "Our consultation and site visits are free for buyers. We are compensated by the developer or seller, and we disclose any brokerage upfront before you commit.",
  },
  {
    q: "Can you help with home loans?",
    a: "Yes. We help you compare offers from leading banks, prepare documents and coordinate sanction so your booking is not delayed.",
  },
  {
    q: "Are the properties verified?",
    a: "Every listing is personally visited. We check title documents, approved plans and dues before recommending a property to you.",
  },
];
