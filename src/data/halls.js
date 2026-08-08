// Curated Unsplash photography for banquet / wedding / event venues.
const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

export const PHOTOS = {
  heroHome: img("photo-1519167758481-83f550bb49b3"),
  heroSearch: img("photo-1519741497674-611481863552"),
  ballroom1: img("photo-1519225421980-715cb0215aed"),
  ballroom2: img("photo-1522673607200-164d1b6ce486"),
  tables: img("photo-1478146059778-26028b07395a"),
  chandelier: img("photo-1550005809-91ad75fb315f"),
  venue1: img("photo-1544161515-4ab6ce6db874"),
  decor: img("photo-1517457373958-b7bdd4587205"),
  garden: img("photo-1465495976277-4387d4b0b4c6"),
  stage: img("photo-1519167758481-83f550bb49b3"),
  dining: img("photo-1533174072545-7a4b6ad7a6c3"),
  exterior: img("photo-1571003123894-1f0594d2b5d9"),
  poolside: img("photo-1520854221256-17451cc331bf"),
  rooftop: img("photo-1487700160041-babef9c3cb55"),
  catering: img("photo-1607330289024-1535c6b4e1c1"),
  dj: img("photo-1493225457124-a3eb161ffa5f"),
  photography: img("photo-1516035069371-29a1b244cc32"),
  parking: img("photo-1506521781263-d8422e82f27a"),
  avatar1: img("photo-1544005313-94ddf0286df2"),
  avatar2: img("photo-1500648767791-00dcc994a43e"),
  avatar3: img("photo-1502685104226-ee32379fefbe"),
};

export const CATEGORIES = [
  { name: "Weddings", icon: "Gem" },
  { name: "Receptions", icon: "GlassWater" },
  { name: "Engagements", icon: "HeartHandshake" },
  { name: "Birthdays", icon: "Cake" },
  { name: "Anniversaries", icon: "Heart" },
  { name: "Corporate", icon: "Briefcase" },
];

export const HALLS = [
  {
    id: "the-verdant-manor",
    name: "The Verdant Manor",
    location: "Bandra West, Mumbai",
    rating: 4.9,
    reviews: 214,
    capacity: "300 – 800 guests",
    price: 185000,
    priceUnit: "per event",
    tags: ["Indoor", "AC", "Valet Parking"],
    cover: PHOTOS.ballroom1,
    gallery: [PHOTOS.ballroom1, PHOTOS.tables, PHOTOS.chandelier, PHOTOS.stage, PHOTOS.dining, PHOTOS.exterior],
    description:
      "A grand ballroom with 24-foot vaulted ceilings, hand-blown chandeliers and a private bridal suite. The Verdant Manor pairs old-world elegance with modern amenities for weddings and large receptions.",
    facilities: ["Valet parking", "Central AC", "Bridal suite", "In-house catering", "Green rooms", "Power backup"],
  },
  {
    id: "cedar-court-gardens",
    name: "Cedar Court Gardens",
    location: "Whitefield, Bengaluru",
    rating: 4.8,
    reviews: 168,
    capacity: "150 – 400 guests",
    price: 120000,
    priceUnit: "per event",
    tags: ["Outdoor", "Garden", "Poolside"],
    cover: PHOTOS.garden,
    gallery: [PHOTOS.garden, PHOTOS.poolside, PHOTOS.exterior, PHOTOS.dining, PHOTOS.tables, PHOTOS.stage],
    description:
      "An open-air garden venue framed by cedar trees and a reflecting pool — ideal for intimate daytime ceremonies and starlit receptions alike.",
    facilities: ["Poolside deck", "Covered pergola", "Garden lighting", "Guest cottages", "Ample parking"],
  },
  {
    id: "the-gilded-hall",
    name: "The Gilded Hall",
    location: "Connaught Place, Delhi",
    rating: 4.7,
    reviews: 302,
    capacity: "500 – 1200 guests",
    price: 260000,
    priceUnit: "per event",
    tags: ["Indoor", "Rooftop", "AC"],
    cover: PHOTOS.venue1,
    gallery: [PHOTOS.venue1, PHOTOS.rooftop, PHOTOS.chandelier, PHOTOS.ballroom2, PHOTOS.tables, PHOTOS.dining],
    description:
      "The city's most requested banquet address — a column-free grand hall with a retractable rooftop for celebrations that carry into the night sky.",
    facilities: ["Retractable roof", "Dual staging", "Central AC", "Elevator access", "24/7 security"],
  },
  {
    id: "riverside-pavilion",
    name: "Riverside Pavilion",
    location: "Alibaug Coast Road, Raigad",
    rating: 4.9,
    reviews: 96,
    capacity: "100 – 300 guests",
    price: 145000,
    priceUnit: "per event",
    tags: ["Outdoor", "Waterfront"],
    cover: PHOTOS.poolside,
    gallery: [PHOTOS.poolside, PHOTOS.garden, PHOTOS.exterior, PHOTOS.stage, PHOTOS.dining],
    description:
      "A riverside pavilion with teak decking and uninterrupted water views, built for destination weddings and boutique receptions.",
    facilities: ["Private jetty", "Guest villas", "Outdoor bar", "Bonfire deck", "Golf-cart transfers"],
  },
  {
    id: "the-orchid-ballroom",
    name: "The Orchid Ballroom",
    location: "Banjara Hills, Hyderabad",
    rating: 4.6,
    reviews: 141,
    capacity: "200 – 600 guests",
    price: 155000,
    priceUnit: "per event",
    tags: ["Indoor", "AC", "Stage"],
    cover: PHOTOS.ballroom2,
    gallery: [PHOTOS.ballroom2, PHOTOS.chandelier, PHOTOS.stage, PHOTOS.tables, PHOTOS.dining],
    description:
      "Soft ivory drapes, an orchid-lined entrance and a sprung dance floor make this ballroom a favourite for receptions and anniversary galas.",
    facilities: ["Sprung dance floor", "LED stage", "Central AC", "Bridal lounge", "In-house DJ booth"],
  },
  {
    id: "heritage-lawns",
    name: "Heritage Lawns & Courtyard",
    location: "Civil Lines, Jaipur",
    rating: 4.8,
    reviews: 187,
    capacity: "250 – 700 guests",
    price: 175000,
    priceUnit: "per event",
    tags: ["Outdoor", "Heritage", "Courtyard"],
    cover: PHOTOS.exterior,
    gallery: [PHOTOS.exterior, PHOTOS.garden, PHOTOS.tables, PHOTOS.stage, PHOTOS.dining],
    description:
      "A restored haveli courtyard with sandstone jaalis and a sprawling lawn — a storybook setting for traditional ceremonies.",
    facilities: ["Heritage courtyard", "Traditional shamiana", "On-site generators", "Horse & buggy entry"],
  },
];

export const SERVICES = [
  {
    category: "Catering",
    icon: "UtensilsCrossed",
    items: [
      { id: "svc-catering-silver", name: "Silver Menu — 25 dishes", price: 950, unit: "per guest", image: PHOTOS.dining },
      { id: "svc-catering-gold", name: "Gold Menu — 40 dishes + live counters", price: 1450, unit: "per guest", image: PHOTOS.catering },
      { id: "svc-catering-platinum", name: "Platinum Menu — chef's tasting", price: 2100, unit: "per guest", image: PHOTOS.dining },
    ],
  },
  {
    category: "Decoration",
    icon: "Flower2",
    items: [
      { id: "svc-decor-classic", name: "Classic floral & drapery", price: 45000, unit: "flat", image: PHOTOS.decor },
      { id: "svc-decor-royal", name: "Royal theme with mandap", price: 95000, unit: "flat", image: PHOTOS.tables },
      { id: "svc-decor-minimal", name: "Minimalist pastel setup", price: 32000, unit: "flat", image: PHOTOS.decor },
    ],
  },
  {
    category: "Music & DJ",
    icon: "Music",
    items: [
      { id: "svc-dj-standard", name: "DJ with sound system", price: 28000, unit: "flat", image: PHOTOS.dj },
      { id: "svc-dj-live", name: "Live band + DJ combo", price: 65000, unit: "flat", image: PHOTOS.dj },
    ],
  },
  {
    category: "Photography",
    icon: "Camera",
    items: [
      { id: "svc-photo-basic", name: "Photo coverage — 1 photographer", price: 35000, unit: "flat", image: PHOTOS.photography },
      { id: "svc-photo-cine", name: "Cinematic photo + video team", price: 85000, unit: "flat", image: PHOTOS.photography },
    ],
  },
  {
    category: "Facilities",
    icon: "ParkingCircle",
    items: [
      { id: "svc-parking", name: "Valet parking (up to 150 cars)", price: 18000, unit: "flat", image: PHOTOS.parking },
      { id: "svc-ac", name: "Additional AC / cooling units", price: 12000, unit: "flat", image: PHOTOS.ballroom1 },
      { id: "svc-stage", name: "Premium stage with LED backdrop", price: 40000, unit: "flat", image: PHOTOS.stage },
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Ananya & Rohit",
    event: "Wedding · The Verdant Manor",
    quote:
      "HallBook made choosing our venue effortless — we compared five halls, checked live dates and paid the advance in one evening.",
    avatar: PHOTOS.avatar1,
  },
  {
    name: "Meera Kulkarni",
    event: "50th Anniversary · Cedar Court Gardens",
    quote:
      "The quotation was transparent down to the last chair cover. Our planner said it was the smoothest booking they'd seen.",
    avatar: PHOTOS.avatar2,
  },
  {
    name: "Farhan Sheikh",
    event: "Corporate Gala · The Gilded Hall",
    quote:
      "Booked a 500-guest gala in three days flat. The availability calendar and instant quotation saved us weeks of back and forth.",
    avatar: PHOTOS.avatar3,
  },
];

export function currency(n) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}
