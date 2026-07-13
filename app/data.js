/* =========================================================
   Yarl Beach Hotel — central content & image config
   Nelliady, Karaveddy, Jaffna, Sri Lanka
   ---------------------------------------------------------
   TO USE THE HOTEL'S REAL PHOTOS:
   1. Drop the photos into /public/images (or /public/gallery)
   2. Replace the matching URL below with e.g. "/images/exterior.jpg"
   The rest of the site updates automatically.
   ========================================================= */

export const hotel = {
  name: "Yarl Beach Hotel",
  tagline: "Hotel · Restaurant · Wedding & Function Halls",
  locationShort: "Nelliady · Karaveddy",
  address: "Main Street, Nelliady, Karaveddy, Jaffna, Sri Lanka",
  phones: ["+94 77 172 7744", "+94 21 226 2512"],
  emails: ["stay@yarlbeachhotel.lk", "events@yarlbeachhotel.lk"],
  facebook: "https://www.facebook.com/p/Yarl-Beach-100063545526188/",
  hours: "Reception 24 hours · Restaurant 7:00 AM – 11:00 PM",
  mapQuery: "Yarl Beach Hotel, Nelliady, Karaveddy, Jaffna, Sri Lanka",
};

/* Swap these to "/images/..." once the real photos are added to /public */
export const img = {
  heroExterior:
    "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1920&q=80",
  exterior:
    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
  courtyard:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
  mandap:
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
  banquet:
    "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
  lobby:
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80",
  restaurant:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
  food:
    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1000&q=80",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/dining", label: "Dining" },
  { href: "/events", label: "Weddings & Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const rooms = [
  {
    name: "Deluxe Room",
    tag: "Most Popular",
    desc: "Our signature room with a king bed, modern bath and a bright, airy feel.",
    price: "9,500",
    amenities: ["King Bed", "AC", "Hot Water", "Free Wi-Fi", "Breakfast"],
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Superior Room",
    tag: null,
    desc: "A comfortable retreat with a queen bed and all the essentials for a restful stay.",
    price: "7,500",
    amenities: ["Queen Bed", "AC", "Hot Water", "Wi-Fi", "Breakfast"],
    img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Family Room",
    tag: "Family",
    desc: "Spacious room for the whole family with extra beds and a private sitting area.",
    price: "13,500",
    amenities: ["Sleeps 4", "AC", "Hot Water", "Wi-Fi", "Breakfast"],
    img: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Honeymoon Suite",
    tag: "Romantic",
    desc: "An intimate suite with a decorated bed and a private balcony — perfect after the wedding.",
    price: "16,500",
    amenities: ["King Bed", "AC", "Balcony", "Hot Water", "Wi-Fi"],
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Twin Room",
    tag: null,
    desc: "Two comfortable single beds — ideal for friends or colleagues travelling together.",
    price: "7,000",
    amenities: ["Twin Beds", "AC", "Hot Water", "Wi-Fi", "Breakfast"],
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Standard Room",
    tag: "Value",
    desc: "A cosy, well-kept room with everything you need for a pleasant overnight stay.",
    price: "5,500",
    amenities: ["Double Bed", "AC", "Hot Water", "Wi-Fi", "Breakfast"],
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
  },
];

export const menu = [
  {
    icon: "🦀",
    title: "Non-Veg Specials",
    items: [
      { name: "Jaffna Crab Curry", desc: "Lagoon crab in roasted Jaffna spice gravy", price: "2,400" },
      { name: "Chicken Biriyani", desc: "Fragrant basmati, raita & brinjal moju", price: "1,200" },
      { name: "Mutton Kothu Roti", desc: "Chopped roti, egg & spices on the griddle", price: "1,100" },
      { name: "Devilled Prawns", desc: "Wok-tossed with onion, capsicum & chilli", price: "1,650" },
      { name: "Fish Ambul Thiyal", desc: "Sour, spiced dry fish curry", price: "1,300" },
    ],
  },
  {
    icon: "🌿",
    title: "Vegetarian",
    items: [
      { name: "Jaffna Vegetable Meal", desc: "Rice with dhal, greens, sambols & moju", price: "850" },
      { name: "Ghee Dosai", desc: "Crisp dosai with sambar & chutneys", price: "500" },
      { name: "Vegetable Kothu", desc: "Roti tossed with seasonal vegetables", price: "750" },
      { name: "Idiyappam & Sothi", desc: "String hoppers with coconut milk gravy", price: "650" },
      { name: "Paneer Butter Masala", desc: "Creamy tomato gravy, naan or rice", price: "950" },
    ],
  },
  {
    icon: "☕",
    title: "Breakfast",
    items: [
      { name: "Traditional Breakfast", desc: "Hoppers, dhal, sambol & tea", price: "650" },
      { name: "Pittu & Kadala", desc: "Steamed pittu with chickpea curry", price: "700" },
      { name: "Dosai Set", desc: "Plain / masala dosai with chutney & sambar", price: "550" },
      { name: "Continental Plate", desc: "Eggs, toast, fruit & fresh juice", price: "900" },
    ],
  },
  {
    icon: "🍹",
    title: "Drinks & Desserts",
    items: [
      { name: "Fresh Lime / Mint Cooler", desc: "Freshly squeezed, lightly sweetened", price: "400" },
      { name: "Faluda", desc: "Rose, basil seed, jelly & ice cream", price: "550" },
      { name: "Watalappan", desc: "Jaggery & coconut custard, cardamom", price: "500" },
      { name: "Fruit & Ice Cream", desc: "Seasonal tropical fruit & vanilla", price: "550" },
    ],
  },
];

export const venues = [
  {
    name: "The Grand Hall",
    capacity: "UP TO 600 GUESTS",
    desc: "Our largest air-conditioned banquet hall with a grand decorated stage — the setting for weddings & receptions.",
    img: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "The Function Hall",
    capacity: "UP TO 200 GUESTS",
    desc: "An elegant hall ideal for birthdays, engagements, pujas and private parties.",
    img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Courtyard & Garden",
    capacity: "UP TO 250 GUESTS",
    desc: "An open-air courtyard with tiled pavilions for ceremonies, cocktail evenings and outdoor dining.",
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
  },
];

export const packages = [
  {
    name: "Birthday & Function",
    price: "2,200",
    unit: "/plate",
    note: "Minimum 50 guests",
    featured: false,
    features: [
      "The Function Hall",
      "Themed décor & stage setup",
      "Buffet dinner & cake table",
      "Sound system & lighting",
      "Dedicated event host",
    ],
  },
  {
    name: "Wedding",
    price: "4,200",
    unit: "/plate",
    note: "Minimum 200 guests",
    featured: true,
    features: [
      "The Grand Hall or Courtyard",
      "Decorated mandap & bridal stage",
      "Bridal room for the couple",
      "Multi-course buffet & live stations",
      "Poruwa / temple-style setup",
      "Full event coordination team",
    ],
  },
  {
    name: "Corporate",
    price: "2,800",
    unit: "/plate",
    note: "Minimum 40 guests",
    featured: false,
    features: [
      "Conference / banquet setup",
      "Projector, screen & PA system",
      "Tea breaks & working lunch",
      "High-speed Wi-Fi",
      "On-site parking & support",
    ],
  },
];

export const testimonials = [
  {
    initials: "ST",
    name: "Sujitha Thangaraj",
    place: "Nelliady",
    stars: 5,
    text: "We held our daughter's wedding in the Grand Hall. The mandap, the food and the service were flawless — guests are still talking about it.",
  },
  {
    initials: "RK",
    name: "Ravi Kumaran",
    place: "Colombo",
    stars: 5,
    text: "Clean, comfortable rooms and the best Jaffna crab curry we've had. A perfect base for a trip to the North.",
  },
  {
    initials: "AM",
    name: "Anusha Mahenthiran",
    place: "Point Pedro",
    stars: 5,
    text: "Beautiful function hall with lovely lighting, and the staff took care of every detail for our engagement.",
  },
];

export const galleryImages = [
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80", alt: "Decorated wedding mandap", span: "wide" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80", alt: "Banquet hall set for a function", span: "tall" },
  { src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80", alt: "LED-lit lobby", span: "" },
  { src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80", alt: "Deluxe room", span: "" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80", alt: "Restaurant dining", span: "" },
  { src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=80", alt: "Hotel exterior", span: "wide" },
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80", alt: "Function celebration", span: "tall" },
  { src: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1000&q=80", alt: "Signature dish", span: "" },
  { src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80", alt: "Honeymoon suite", span: "" },
  { src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80", alt: "Superior room", span: "" },
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80", alt: "Courtyard event", span: "wide" },
];
