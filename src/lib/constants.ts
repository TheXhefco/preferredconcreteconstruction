export const SITE = {
  name: "Preferred Concrete Construction, Inc.",
  short: "PCC",
  tagline: "Poured to Perfection Since 2000.",
  taglineSub: "Solid Work. Set in Stone.",
  taglineCTA: "Let's Build Something Solid.",
  micro: "Commercial & Residential Concrete.",
  phone: "(763) 263-0472",
  phoneTollFree: "877-594-3512",
  email: "boaz@preferredconcreteconstruction.com",
  address: "16138 149th Street SE, Big Lake, MN 55309",
  hours: "Monday–Friday, 8:00 AM – 5:00 PM",
  facebook: "https://www.facebook.com/p/Preferred-Concrete-Construction-Inc-100063470082706/",
  houzz: "https://www.houzz.com",
  bbb: "https://www.bbb.org",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Reviews", href: "/reviews" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES = [
  {
    id: "residential",
    title: "Residential Concrete",
    slug: "residential",
    icon: "Home",
    tagline: "From driveways to foundations",
    description:
      "Expert concrete services for homeowners — driveways, patios, sidewalks, slabs, steps, and foundations built with the same precision we bring to million-dollar commercial pours.",
    bullets: [
      "Driveways & approaches",
      "Patios & outdoor living slabs",
      "Sidewalks & walkways",
      "Steps & stoops",
      "Garage & basement floors",
      "Exposed aggregate & decorative finishes",
    ],
    image: "/images/462656220_8690448990975841_9087058859952314920_n.jpg",
  },
  {
    id: "commercial",
    title: "Commercial & Industrial",
    slug: "commercial",
    icon: "Building2",
    tagline: "Engineered for performance",
    description:
      "Large-scale flatwork, structural concrete, and industrial-grade floors for warehouses, retail, office parks, and manufacturing facilities across the upper Midwest.",
    bullets: [
      "Structural flatwork & slabs",
      "Warehouse & industrial floors",
      "Parking lots & ramps",
      "Curb, gutter & site concrete",
      "Commercial foundations",
      "Tilt-up & precast support",
    ],
    image: "/images/555578025_24903169539277195_1686668657109984116_n.jpg",
  },
  {
    id: "multifamily",
    title: "Multi-Family Construction",
    slug: "multifamily",
    icon: "Layers",
    tagline: "Built for density, built to last",
    description:
      "Apartment and condominium foundations, slabs, and flatwork completed on schedule for Minnesota's top developers — from 4-plexes to 200-unit communities.",
    bullets: [
      "Apartment & condo foundations",
      "Common-area flatwork",
      "Underground parking decks",
      "Townhome & row-house slabs",
      "Amenity space concrete",
      "Site development concrete",
    ],
    image: "/images/474702224_9308693622484705_363854817281152045_n.jpg",
  },
  {
    id: "masonry",
    title: "Masonry Services",
    slug: "masonry",
    icon: "Layers3",
    tagline: "Block, brick & stone craftsmanship",
    description:
      "Full-service masonry for structural and aesthetic applications — from CMU block foundations to decorative brick facades and natural stone work.",
    bullets: [
      "CMU block foundations & walls",
      "Brick veneer & facades",
      "Natural stone installation",
      "Retaining walls",
      "Repair & tuckpointing",
      "Fireplace & chimney work",
    ],
    image: "/images/305477250_514452024013796_7771359728960625517_n.jpg",
  },
];

export const STATS = [
  { value: 25, suffix: "+", label: "Years in Business" },
  { value: 100, suffix: "+", label: "Years Combined Experience" },
  { value: 5.0, suffix: "★", label: "Customer Rating", decimals: 1 },
  { value: 5, suffix: "", label: "States Served" },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Boaz Erickson",
    badge: "Local Guide",
    reviews: "31 reviews",
    date: "2 years ago",
    rating: 5,
    summary:
      "Outstanding professionalism from start to finish. The crew treated our project with the same care and precision as any major commercial job.",
    highlight: "Professionalism",
    source: "Google",
  },
  {
    id: 2,
    name: "Jeff Falt",
    badge: "",
    reviews: "2 reviews",
    date: "1 year ago",
    rating: 5,
    summary:
      "Great experience from the initial estimate to the finished product. Would highly recommend Preferred Concrete for any project.",
    highlight: "",
    source: "Google",
  },
  {
    id: 3,
    name: "Dustin Poganski",
    badge: "Local Guide",
    reviews: "66 reviews · 98 photos",
    date: "4 years ago",
    rating: 5,
    summary:
      "Quality craftsmanship and a team that clearly takes pride in their work. Delivered exactly what was promised, on time.",
    highlight: "",
    source: "Google",
  },
  {
    id: 4,
    name: "Matthew Montag",
    badge: "",
    reviews: "1 review",
    date: "7 years ago",
    rating: 5,
    summary:
      "Reliable, professional, and fair pricing. PCC has earned every star of their 5-star reputation.",
    highlight: "",
    source: "Google",
  },
];

export const WHY_PCC = [
  {
    icon: "Clock",
    title: "On-Time, On-Budget",
    body: "We respect your schedule and your money, and we deliver on both — every time.",
  },
  {
    icon: "Users",
    title: "Handpicked Skilled Crew",
    body: "Every tradesman is selected for the specific work we do, from finishers to foremen.",
  },
  {
    icon: "ShieldCheck",
    title: "Safety-First Culture",
    body: "Safety, quality, and customer satisfaction are the top priorities on every job site.",
  },
  {
    icon: "TrendingUp",
    title: "Built to Scale",
    body: "From small sidewalks to multi-million-dollar projects for the Midwest's top GCs.",
  },
];

export const MN_COMMUNITIES = [
  "Albertville",
  "Becker",
  "Big Lake",
  "Clear Lake",
  "Dayton",
  "Hanover",
  "Zimmerman",
  "Maple Lake",
  "Rogers",
  "Nowthen",
];

export const STATES_SERVED = [
  { abbr: "MN", name: "Minnesota", primary: true },
  { abbr: "ND", name: "North Dakota", primary: false },
  { abbr: "SD", name: "South Dakota", primary: false },
  { abbr: "IA", name: "Iowa", primary: false },
  { abbr: "WI", name: "Wisconsin", primary: false },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "Commercial Warehouse Slab",
    category: "Commercial",
    location: "Rogers, MN",
    year: 2024,
    image: "/images/556121790_24903169459277203_8477109247406171139_n.jpg",
  },
  {
    id: 2,
    title: "Residential Driveway & Approach",
    category: "Residential",
    location: "Big Lake, MN",
    year: 2024,
    image: "/images/462703572_8690448994309174_3482109317158843357_n.jpg",
  },
  {
    id: 3,
    title: "Multi-Family Foundation",
    category: "Multi-Family",
    location: "Albertville, MN",
    year: 2023,
    image: "/images/474675602_9308693552484712_2635099576026555805_n.jpg",
  },
  {
    id: 4,
    title: "CMU Block Retaining Wall",
    category: "Masonry",
    location: "Becker, MN",
    year: 2023,
    image: "/images/555046003_24874227095504773_2818985537156522067_n.jpg",
  },
  {
    id: 5,
    title: "Industrial Parking & Flatwork",
    category: "Commercial",
    location: "Dayton, MN",
    year: 2023,
    image: "/images/555517580_24903169469277202_222137504625117216_n.jpg",
  },
  {
    id: 6,
    title: "Apartment Community Concrete",
    category: "Multi-Family",
    location: "Maple Lake, MN",
    year: 2022,
    image: "/images/474743544_9308693675818033_3357639124058919332_n.jpg",
  },
  {
    id: 7,
    title: "Stamped Concrete Patio",
    category: "Residential",
    location: "Rogers, MN",
    year: 2022,
    image: "/images/93936792_3029782663709197_2322877124387536896_n.jpg",
  },
  {
    id: 8,
    title: "Brick Facade Restoration",
    category: "Masonry",
    location: "Clear Lake, MN",
    year: 2022,
    image: "/images/312263978_549928220466176_5451132032869288771_n.jpg",
  },
];

export const MARQUEE_TAGS = [
  "Residential Concrete",
  "Commercial Flatwork",
  "Multi-Family Construction",
  "Masonry Services",
  "Structural Concrete",
  "Industrial Floors",
  "CMU Block",
  "Driveways & Patios",
  "Trusted by Midwest GCs",
  "25+ Years Experience",
  "5-State Coverage",
  "A+ BBB Rated",
];
