export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  material: string;
  badge: string;
  icon: string;
  tone: "sand" | "ocean" | "coral" | "forest" | "sun" | "stone" | "sky" | "plum";
  highlights: string[];
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 189,
    category: "Water",
    description: "A lightweight, quick-drying board built for long days chasing the coast.",
    material: "Recycled marine-grade foam",
    badge: "Bestseller",
    icon: "🌊",
    tone: "ocean",
    highlights: ["Stable 8 ft shape", "Reinforced fin box", "Includes carry strap"],
  },
  {
    id: "summit-trail-pack",
    name: "Summit Trail Pack",
    price: 124,
    category: "Trail",
    description: "A weather-ready daypack with room for the essentials and nothing extra.",
    material: "Recycled ripstop nylon",
    badge: "Trail tested",
    icon: "🎒",
    tone: "forest",
    highlights: ["24 L capacity", "Water-resistant shell", "Padded breathable back"],
  },
  {
    id: "coastal-shell",
    name: "Coastal Shell",
    price: 158,
    category: "Apparel",
    description: "A packable outer layer for salt spray, sudden showers, and cool mornings.",
    material: "Recycled 3-layer shell",
    badge: "New arrival",
    icon: "🧥",
    tone: "coral",
    highlights: ["Windproof construction", "Adjustable hood", "Packs into its own pocket"],
  },
  {
    id: "harbor-bottle",
    name: "Harbor Bottle",
    price: 36,
    category: "Everyday",
    description: "Cold water stays cold from the trailhead to the last light on the water.",
    material: "Double-wall stainless steel",
    badge: "Everyday essential",
    icon: "🧴",
    tone: "sky",
    highlights: ["750 ml capacity", "Keeps drinks cold for 24 hours", "Leakproof twist cap"],
  },
  {
    id: "beacon-headlamp",
    name: "Beacon Headlamp",
    price: 52,
    category: "Camp",
    description: "A dependable hands-free light for setting up after sunset or before sunrise.",
    material: "Recycled ABS and silicone",
    badge: "Staff pick",
    icon: "🔦",
    tone: "sun",
    highlights: ["Three brightness modes", "USB-C rechargeable", "Water-resistant design"],
  },
  {
    id: "dockside-chair",
    name: "Dockside Chair",
    price: 89,
    category: "Camp",
    description: "A comfortable, fold-flat seat made for campfires, beaches, and boat docks.",
    material: "Powder-coated aluminum",
    badge: "Made to roam",
    icon: "🪑",
    tone: "stone",
    highlights: ["Folds in seconds", "Supports up to 300 lb", "Carry sleeve included"],
  },
  {
    id: "tideway-dry-bag",
    name: "Tideway Dry Bag",
    price: 44,
    category: "Water",
    description: "Keep a change of clothes and your small essentials dry on every crossing.",
    material: "Recycled waterproof polyester",
    badge: "Water ready",
    icon: "🛶",
    tone: "plum",
    highlights: ["10 L roll-top capacity", "Welded waterproof seams", "Clip-on shoulder strap"],
  },
  {
    id: "salt-air-speaker",
    name: "Salt Air Speaker",
    price: 68,
    category: "Everyday",
    description: "Pocket-sized sound with a rugged build for the beach and the campsite.",
    material: "Recycled plastic and woven mesh",
    badge: "Weekend favorite",
    icon: "🔊",
    tone: "sand",
    highlights: ["12-hour battery life", "Dust and splash resistant", "Pairs with a second speaker"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
