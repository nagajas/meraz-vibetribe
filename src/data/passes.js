export const passes = [
  {
    id: 1,
    name: "EXPLORER",
    subtitle: "Day Pass",
    price: 499,
    originalPrice: 699,
    color: "#00F0FF",
    features: [
      "Access to all events (1 day)",
      "Entry to workshops",
      "Fest merchandise discount",
      "Food court vouchers (₹200)",
      "Certificate of participation"
    ],
    notIncluded: [
      "Pro Night access",
      "Accommodation",
      "Priority seating"
    ],
    popular: false,
    icon: "🌟"
  },
  {
    id: 2,
    name: "VOYAGER",
    subtitle: "Full Access",
    price: 999,
    originalPrice: 1499,
    color: "#FFD700",
    features: [
      "Access to all events (3 days)",
      "Entry to all workshops",
      "Pro Night access",
      "Fest merchandise kit",
      "Food court vouchers (₹500)",
      "Certificate + Letter of Recommendation",
      "Priority seating"
    ],
    notIncluded: [
      "Accommodation"
    ],
    popular: true,
    icon: "🚀"
  },
  {
    id: 3,
    name: "COMMANDER",
    subtitle: "VIP Experience",
    price: 2499,
    originalPrice: 3499,
    color: "#FF00FF",
    features: [
      "Everything in Voyager",
      "VIP lounge access",
      "Meet & greet with artists",
      "Exclusive afterparty",
      "Premium accommodation (2 nights)",
      "Airport/Station pickup",
      "Personalized fest jersey",
      "Priority registration for events"
    ],
    notIncluded: [],
    popular: false,
    icon: "👑"
  }
];

export const addOns = [
  {
    id: 1,
    name: "Workshop Bundle",
    description: "Access to 5 premium workshops",
    price: 299
  },
  {
    id: 2,
    name: "Merch Pack",
    description: "T-shirt + Cap + Stickers",
    price: 449
  },
  {
    id: 3,
    name: "Food Upgrade",
    description: "Unlimited food court access",
    price: 599
  },
  {
    id: 4,
    name: "Photo Package",
    description: "Professional photoshoot + Digital album",
    price: 199
  }
];
