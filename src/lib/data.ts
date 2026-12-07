export type Property = {
  id: string;
  title: string;
  bhk: string;
  price: string;
  priceValue: number;
  area: string;
  locality: string;
  city: string;
  status: "Ready to Move" | "Under Construction";
  image: string;
  verified: boolean;
  owner: boolean;
  postedBy: string;
  postedDays: number;
  type: "Flat" | "House" | "Villa" | "Plot" | "Shop" | "Office";
  furnishing: string;
  bathrooms: number;
};

export type Project = {
  id: string;
  name: string;
  builder: string;
  location: string;
  price: string;
  config: string;
  image: string;
  tag?: string;
};

export type City = {
  name: string;
  image: string;
  properties: string;
};

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

export const cities: City[] = [
  { name: "Bangalore", image: img("photo-1596176530529-78163a4f7af2"), properties: "79,126+" },
  { name: "Mumbai", image: img("photo-1570168007204-dfb528c6958f"), properties: "1,24,880+" },
  { name: "Hyderabad", image: img("photo-1572445271230-a78b5944a659"), properties: "65,430+" },
  { name: "Pune", image: img("photo-1553413077-190dd305871c"), properties: "48,210+" },
  { name: "New Delhi", image: img("photo-1587474260584-136574528ed5"), properties: "92,540+" },
  { name: "Chennai", image: img("photo-1582510003544-4d00b7f74220"), properties: "37,860+" },
  { name: "Gurgaon", image: img("photo-1600585154340-be6161a56a0c"), properties: "44,120+" },
  { name: "Noida", image: img("photo-1600607687939-ce8a6c25118c"), properties: "31,775+" },
];

export const properties: Property[] = [
  {
    id: "p1",
    title: "3 BHK Flat",
    bhk: "3 BHK",
    price: "₹3.85 Cr",
    priceValue: 38500000,
    area: "2050 sqft",
    locality: "Indiranagar",
    city: "Bangalore",
    status: "Under Construction",
    image: img("photo-1600585154340-be6161a56a0c"),
    verified: true,
    owner: true,
    postedBy: "Owner",
    postedDays: 3,
    type: "Flat",
    furnishing: "Semi-furnished",
    bathrooms: 3,
  },
  {
    id: "p2",
    title: "3 BHK Flat",
    bhk: "3 BHK",
    price: "₹1.95 Cr",
    priceValue: 19500000,
    area: "1812 sqft",
    locality: "Kaikondrahalli",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1600607687939-ce8a6c25118c"),
    verified: true,
    owner: false,
    postedBy: "Agent",
    postedDays: 5,
    type: "Flat",
    furnishing: "Furnished",
    bathrooms: 3,
  },
  {
    id: "p3",
    title: "3 BHK Flat",
    bhk: "3 BHK",
    price: "₹2.05 Cr",
    priceValue: 20500000,
    area: "1626 sqft",
    locality: "Gunjur",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1600566753086-00f18fb6b3ea"),
    verified: true,
    owner: true,
    postedBy: "Owner",
    postedDays: 2,
    type: "Flat",
    furnishing: "Unfurnished",
    bathrooms: 3,
  },
  {
    id: "p4",
    title: "3 BHK Flat",
    bhk: "3 BHK",
    price: "₹1.55 Cr",
    priceValue: 15500000,
    area: "1560 sqft",
    locality: "Thanisandra",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1600047509807-ba8f99d2cdde"),
    verified: false,
    owner: true,
    postedBy: "Owner",
    postedDays: 8,
    type: "Flat",
    furnishing: "Semi-furnished",
    bathrooms: 2,
  },
  {
    id: "p5",
    title: "4 BHK Villa",
    bhk: "4 BHK",
    price: "₹5.50 Cr",
    priceValue: 55000000,
    area: "3200 sqft",
    locality: "Cooke Town",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1613490493576-7fde63acd811"),
    verified: true,
    owner: false,
    postedBy: "Agent",
    postedDays: 1,
    type: "Villa",
    furnishing: "Furnished",
    bathrooms: 4,
  },
  {
    id: "p6",
    title: "3 BHK Flat",
    bhk: "3 BHK",
    price: "₹3.20 Cr",
    priceValue: 32000000,
    area: "2809 sqft",
    locality: "Yelahanka",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1600573472550-8090b5e0745e"),
    verified: true,
    owner: true,
    postedBy: "Owner",
    postedDays: 6,
    type: "Flat",
    furnishing: "Semi-furnished",
    bathrooms: 3,
  },
  {
    id: "p7",
    title: "2 BHK Flat",
    bhk: "2 BHK",
    price: "₹86.7 Lac",
    priceValue: 8670000,
    area: "1275 sqft",
    locality: "Gottigere",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1600210492486-724fe5c67fb0"),
    verified: false,
    owner: true,
    postedBy: "Owner",
    postedDays: 4,
    type: "Flat",
    furnishing: "Unfurnished",
    bathrooms: 2,
  },
  {
    id: "p8",
    title: "3 BHK Flat",
    bhk: "3 BHK",
    price: "₹1.32 Cr",
    priceValue: 13200000,
    area: "1766 sqft",
    locality: "Chokkanahalli",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1522708323590-d24dbb6b0267"),
    verified: true,
    owner: false,
    postedBy: "Agent",
    postedDays: 9,
    type: "Flat",
    furnishing: "Furnished",
    bathrooms: 3,
  },
  {
    id: "p9",
    title: "4 BHK Flat",
    bhk: "4 BHK",
    price: "₹17 Cr",
    priceValue: 170000000,
    area: "6651 sqft",
    locality: "Mysore Road",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1512917774080-9991f1c4c750"),
    verified: true,
    owner: true,
    postedBy: "Owner",
    postedDays: 12,
    type: "Flat",
    furnishing: "Furnished",
    bathrooms: 4,
  },
  {
    id: "p10",
    title: "3 BHK Flat",
    bhk: "3 BHK",
    price: "₹3.64 Cr",
    priceValue: 36400000,
    area: "2627 sqft",
    locality: "Sultanpalya",
    city: "Bangalore",
    status: "Under Construction",
    image: img("photo-1560448204-e02f11c3d0e2"),
    verified: true,
    owner: false,
    postedBy: "Agent",
    postedDays: 7,
    type: "Flat",
    furnishing: "Semi-furnished",
    bathrooms: 3,
  },
  {
    id: "p11",
    title: "3 BHK Flat",
    bhk: "3 BHK",
    price: "₹2.45 Cr",
    priceValue: 24500000,
    area: "1940 sqft",
    locality: "Koramangala",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1493809842364-78817add7ffb"),
    verified: true,
    owner: true,
    postedBy: "Owner",
    postedDays: 3,
    type: "Flat",
    furnishing: "Semi-furnished",
    bathrooms: 3,
  },
  {
    id: "p12",
    title: "2 BHK Flat",
    bhk: "2 BHK",
    price: "₹1.12 Cr",
    priceValue: 11200000,
    area: "1180 sqft",
    locality: "HSR Layout",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1502672260266-1c1ef2d93688"),
    verified: false,
    owner: false,
    postedBy: "Agent",
    postedDays: 11,
    type: "Flat",
    furnishing: "Unfurnished",
    bathrooms: 2,
  },
  {
    id: "p13",
    title: "3 BHK Flat",
    bhk: "3 BHK",
    price: "₹1.65 Cr",
    priceValue: 16500000,
    area: "1680 sqft",
    locality: "Whitefield",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1512918728675-ed5a9ecdebfd"),
    verified: true,
    owner: true,
    postedBy: "Owner",
    postedDays: 2,
    type: "Flat",
    furnishing: "Semi-furnished",
    bathrooms: 3,
  },
  {
    id: "p14",
    title: "2 BHK Flat",
    bhk: "2 BHK",
    price: "₹95 Lac",
    priceValue: 9500000,
    area: "1240 sqft",
    locality: "Sarjapur Road",
    city: "Bangalore",
    status: "Under Construction",
    image: img("photo-1502005229762-cf1b2da7c5d6"),
    verified: true,
    owner: false,
    postedBy: "Agent",
    postedDays: 4,
    type: "Flat",
    furnishing: "Unfurnished",
    bathrooms: 2,
  },
  {
    id: "p15",
    title: "3 BHK Flat",
    bhk: "3 BHK",
    price: "₹1.28 Cr",
    priceValue: 12800000,
    area: "1580 sqft",
    locality: "Electronic City",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1497366754035-f200968a6e72"),
    verified: true,
    owner: true,
    postedBy: "Owner",
    postedDays: 6,
    type: "Flat",
    furnishing: "Furnished",
    bathrooms: 3,
  },
  {
    id: "p16",
    title: "4 BHK Villa",
    bhk: "4 BHK",
    price: "₹4.20 Cr",
    priceValue: 42000000,
    area: "3400 sqft",
    locality: "Jayanagar",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1564013799919-ab600027ffc6"),
    verified: true,
    owner: true,
    postedBy: "Owner",
    postedDays: 5,
    type: "Villa",
    furnishing: "Semi-furnished",
    bathrooms: 4,
  },
  {
    id: "p17",
    title: "Office Space",
    bhk: "—",
    price: "₹2.75 Cr",
    priceValue: 27500000,
    area: "2200 sqft",
    locality: "MG Road",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1524758631624-e2822e304c36"),
    verified: true,
    owner: false,
    postedBy: "Agent",
    postedDays: 8,
    type: "Office",
    furnishing: "Furnished",
    bathrooms: 2,
  },
  {
    id: "p18",
    title: "Shop / Showroom",
    bhk: "—",
    price: "₹88 Lac",
    priceValue: 8800000,
    area: "720 sqft",
    locality: "Jayanagar",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1441986300917-64674bd600d8"),
    verified: true,
    owner: true,
    postedBy: "Owner",
    postedDays: 10,
    type: "Shop",
    furnishing: "Unfurnished",
    bathrooms: 1,
  },
  {
    id: "p19",
    title: "1 BHK Flat",
    bhk: "1 BHK",
    price: "₹58 Lac",
    priceValue: 5800000,
    area: "720 sqft",
    locality: "Koramangala",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1560185007-cde436f6a4d0"),
    verified: false,
    owner: true,
    postedBy: "Owner",
    postedDays: 1,
    type: "Flat",
    furnishing: "Furnished",
    bathrooms: 1,
  },
  {
    id: "p20",
    title: "Residential Plot",
    bhk: "—",
    price: "₹72 Lac",
    priceValue: 7200000,
    area: "1500 sqft",
    locality: "Yelahanka",
    city: "Bangalore",
    status: "Ready to Move",
    image: img("photo-1500382017468-9049fed747ef"),
    verified: true,
    owner: true,
    postedBy: "Owner",
    postedDays: 3,
    type: "Plot",
    furnishing: "Unfurnished",
    bathrooms: 0,
  },
];

export const projects: Project[] = [
  {
    id: "pr1",
    name: "Prestige Lakeside Habitat",
    builder: "Prestige Group",
    location: "Whitefield, Bangalore",
    price: "₹1.45 Cr onwards",
    config: "2, 3, 4 BHK",
    image: img("photo-1545324418-cc1a3fa10c00"),
    tag: "Featured",
  },
  {
    id: "pr2",
    name: "Brigade Utopia",
    builder: "Brigade Enterprises",
    location: "Varthur, Bangalore",
    price: "₹1.10 Cr onwards",
    config: "2, 3 BHK",
    image: img("photo-1486406146926-c627a92ad1ab"),
    tag: "New Launch",
  },
  {
    id: "pr3",
    name: "Godrej Splendour",
    builder: "Godrej Properties",
    location: "Hoodi, Bangalore",
    price: "₹98 Lac onwards",
    config: "1, 2, 3 BHK",
    image: img("photo-1460317442991-0ec209397118"),
    tag: "Ready to Move",
  },
  {
    id: "pr4",
    name: "Sobha Dream Acres",
    builder: "Sobha Limited",
    location: "Panathur Road, Bangalore",
    price: "₹1.05 Cr onwards",
    config: "2, 3 BHK",
    image: img("photo-1515263487990-61b07816b324"),
  },
  {
    id: "pr5",
    name: "Assetz Marq",
    builder: "Assetz Property Group",
    location: "Whitefield, Bangalore",
    price: "₹1.35 Cr onwards",
    config: "3, 4 BHK",
    image: img("photo-1449844908441-8829872d2607"),
    tag: "Premium",
  },
  {
    id: "pr6",
    name: "Total Environment Pursuit of a Radical Rhapsody",
    builder: "Total Environment",
    location: "Bannerghatta Road, Bangalore",
    price: "₹2.10 Cr onwards",
    config: "3, 4 BHK",
    image: img("photo-1523217582562-09d0def993a6"),
  },
];

export const collections = [
  {
    title: "Verified Properties",
    subtitle: "Zero-brokerage, quality-checked homes",
    image: img("photo-1568605114967-8130f3a36994"),
    count: "12,400+ homes",
  },
  {
    title: "Upcoming Projects",
    subtitle: "Invest early in tomorrow's hotspots",
    image: img("photo-1486406146926-c627a92ad1ab"),
    count: "2,100+ projects",
  },
  {
    title: "Individual Houses & Villas",
    subtitle: "Independent living, your own address",
    image: img("photo-1613490493576-7fde63acd811"),
    count: "8,900+ villas",
  },
  {
    title: "Luxury Properties",
    subtitle: "Signature homes above ₹1.5 Cr",
    image: img("photo-1512917774080-9991f1c4c750"),
    count: "5,300+ listings",
  },
];

export const budgetOptions = [
  "Under ₹50 Lac",
  "₹50 Lac - ₹1 Cr",
  "₹1 Cr - ₹1.5 Cr",
  "₹1.5 Cr - ₹2 Cr",
  "₹2 Cr - ₹3 Cr",
  "Above ₹3 Cr",
];

export const popularSearches = [
  "Flats in Whitefield",
  "Flats in Sarjapur Road",
  "House in HSR Layout",
  "Villas in Electronic City",
  "Plots in Yelahanka",
  "PG in Koramangala",
  "Office in MG Road",
  "Shops in Jayanagar",
];

export const loanOffers = [
  { bank: "SBI", rate: "7.25%", badge: "Lowest EMI" },
  { bank: "HDFC", rate: "7.15%", badge: "Popular" },
  { bank: "Axis", rate: "7.20%", badge: "" },
  { bank: "ICICI", rate: "7.10%", badge: "Best Rate" },
  { bank: "Kotak", rate: "7.35%", badge: "" },
  { bank: "Bajaj", rate: "7.25%", badge: "" },
];

export const articles = [
  {
    tag: "Buying Guide",
    title: "Real Estate Investment in India – A Beneficial Option",
    image: img("photo-1450101499163-c8848c66ca85"),
    read: "6 min read",
  },
  {
    tag: "Legal",
    title: "Occupancy Certificate (OC): Meaning, Documents & Importance",
    image: img("photo-1454165804606-c3d57bc86b40"),
    read: "5 min read",
  },
  {
    tag: "Finance",
    title: "Ready Reckoner Rate – What It Means and How to Calculate It",
    image: img("photo-1554224155-6726b3ff858f"),
    read: "4 min read",
  },
  {
    tag: "Locality",
    title: "15 Best Posh Societies in Bangalore You Should Know",
    image: img("photo-1560518883-ce09059eeffa"),
    read: "7 min read",
  },
];

export const navMenus: Record<
  string,
  { heading: string; items: string[] }[]
> = {
  Buy: [
    { heading: "Popular Choices", items: ["Ready to Move", "Owner Properties", "Budget Homes", "New Projects"] },
    { heading: "Property Types", items: ["Flats", "Independent House", "Villa", "Plot / Land", "Commercial Shop"] },
    { heading: "Budget", items: ["Under ₹50 Lac", "₹50 Lac - ₹1 Cr", "₹1 Cr - ₹1.5 Cr", "Above ₹1.5 Cr"] },
    { heading: "Explore", items: ["Localities", "Projects", "Find an Agent", "Home Interiors"] },
  ],
  Rent: [
    { heading: "Popular Choices", items: ["Owner Properties", "Verified Properties", "Furnished Homes", "Bachelor Friendly"] },
    { heading: "Property Types", items: ["Flats", "Independent House", "Villa", "Hostels", "PG"] },
    { heading: "Budget", items: ["Under ₹10,000", "₹10,000 - ₹15,000", "₹15,000 - ₹25,000", "Above ₹25,000"] },
    { heading: "Explore", items: ["Localities", "Buy vs Rent", "Find an Agent", "Share Requirement"] },
  ],
  Sell: [
    { heading: "For Owner", items: ["Post Property Free", "My Dashboard", "Ad Packages", "Property Valuation"] },
    { heading: "For Agent & Builder", items: ["My Dashboard", "Developer Lounge", "Sales Enquiry", "Ad Packages"] },
    { heading: "Selling Tools", items: ["Property Valuation", "Find an Agent", "Rates & Trends", "PropWorth"] },
  ],
  "Home Loans": [
    { heading: "Apply Now", items: ["Home Loans", "Balance Transfer", "Loan Against Property", "Check Eligibility"] },
    { heading: "Partners", items: ["SBI Home Loan", "HDFC Home Loan", "Axis Home Loan", "ICICI Home Loan"] },
    { heading: "Explore", items: ["EMI Calculator", "Interest Rates", "Credit Score", "Prepayment"] },
  ],
  Interiors: [
    { heading: "Services", items: ["Full Home Interiors", "Modular Kitchen", "Wardrobes", "Design Your Home"] },
    { heading: "Designers Near You", items: ["Delhi", "Gurgaon", "Bangalore", "Mumbai"] },
    { heading: "Tools", items: ["Interior Cost Estimator", "Get Instant Quote", "Top Brands"] },
  ],
  "Home Interiors": [
    { heading: "Services", items: ["Full Home Interiors", "Modular Kitchen", "Wardrobes", "Design Your Home"] },
    { heading: "Designers Near You", items: ["Delhi", "Gurgaon", "Bangalore", "Mumbai"] },
    { heading: "Tools", items: ["Interior Cost Estimator", "Get Instant Quote", "Top Brands"] },
  ],
  Advice: [
    { heading: "Research", items: ["Research & Insights", "Prop Index", "Rates & Trends", "Area Converter"] },
    { heading: "Guides", items: ["Buying Guide", "Selling Guide", "Renting Guide", "Legal Updates"] },
    { heading: "News & Blogs", items: ["Latest Blogs", "Property News", "City News", "Web Stories"] },
  ],
};

export const formatINR = (n: number) => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2).replace(/\.00$/, "")} Lac`;
  return `₹${n.toLocaleString("en-IN")}`;
};

export const banks = [
  { name: "SBI", rate: "7.25%" },
  { name: "HDFC Bank", rate: "7.15%" },
  { name: "Axis Bank", rate: "7.20%" },
  { name: "ICICI Bank", rate: "7.10%" },
  { name: "Kotak Bank", rate: "7.35%" },
  { name: "Bajaj Housing", rate: "7.25%" },
  { name: "LIC Housing", rate: "7.15%" },
  { name: "Bank of Baroda", rate: "7.80%" },
];

export const localityVideos = [
  { title: "Locality Review - BTM Layout, Bengaluru", thumb: "photo-1596176530529-78163a4f7af2" },
  { title: "Locality Review - Vijayanagar, Bengaluru", thumb: "photo-1486406146926-c627a92ad1ab" },
  { title: "Locality Review - Yeshwanthpur, Bengaluru", thumb: "photo-1449844908441-8829872d2607" },
  { title: "Locality Review - Jayanagar, Bengaluru", thumb: "photo-1512917774080-9991f1c4c750" },
];

export const industryInsights = [
  "Why real estate remains a reliable long-term investment in India",
  "Occupancy Certificate: meaning, documents and why it matters",
  "Ready Reckoner rate explained — and how it is calculated",
  "Ready Reckoner rates across Bangalore localities",
  "15 premium residential societies worth considering in Bangalore",
];

export const legalUpdates = [
  { title: "Format of a Will and how to write one", image: "photo-1450101499163-c8848c66ca85", kind: "Watch video" },
  { title: "A Khata and B Khata in Bangalore: types and differences", image: "photo-1454165804606-c3d57bc86b40", kind: "Read article" },
];

export const tools = [
  { title: "EMI Calculator", desc: "Know how much you'll pay every month on your loan" },
  { title: "Best Home Loan Offers", desc: "Get the best bank offers curated for your profile" },
  { title: "Interiors Budget Estimator", desc: "Know the cost of full or partial home interiors" },
  { title: "Rates & Trends", desc: "Know all about property rates and trends in your city" },
  { title: "Research Insights", desc: "Expert insights and research reports on real estate" },
];

export const cityLinkGroups = [
  {
    title: "Flats in Bangalore",
    links: ["Whitefield", "Sarjapur Road", "Electronic City", "Koramangala", "HSR Layout", "Marathahalli", "Hebbal", "Bellandur"],
  },
  {
    title: "House for Sale in Bangalore",
    links: ["Whitefield", "HSR Layout", "JP Nagar", "Koramangala", "Sarjapur Road", "Hebbal", "Yelahanka", "Electronic City"],
  },
  {
    title: "Property in Bangalore",
    links: ["Whitefield", "Sarjapur Road", "Electronic City", "Yelahanka", "HSR Layout", "Koramangala", "Marathahalli", "JP Nagar"],
  },
  {
    title: "Plots in Bangalore",
    links: ["Whitefield", "Sarjapur Road", "Yelahanka", "Electronic City", "HSR Layout", "Kanakapura Road", "Marathahalli", "JP Nagar"],
  },
  {
    title: "Villas in Bangalore",
    links: ["Whitefield", "Sarjapur Road", "Electronic City", "Yelahanka", "Kanakapura Road", "HSR Layout", "Koramangala", "Bellandur"],
  },
];

export const footerCityLinks = ["Bangalore", "Mumbai", "Hyderabad", "Thane", "Pune", "New Delhi", "Chennai", "Ahmedabad", "Kolkata", "Gurgaon", "Noida", "Navi Mumbai"];

export const footerOtherCities = ["Agra", "Amritsar", "Bhopal", "Bhubaneswar", "Chandigarh", "Coimbatore", "Dehradun", "Faridabad", "Ghaziabad", "Goa", "Guwahati", "Indore", "Jaipur", "Kanpur", "Kochi", "Lucknow", "Ludhiana", "Mysore", "Nagpur", "Nashik", "Patna", "Raipur", "Ranchi", "Surat", "Trivandrum", "Vadodara", "Varanasi", "Visakhapatnam"];

export const homeLoanBanner = {
  headline: "Need assistance with your Home Loan?",
  sub: "Get all your queries answered by our loan expert",
  phone: "+91 93111 43859",
};
