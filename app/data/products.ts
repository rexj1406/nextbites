export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#dce6fa",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#e8def5",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "trail-watch",
    name: "Trail Watch",
    tagline: "A little more confidence off the beaten path.",
    price: 219,
    category: "Wearables",
    emoji: "⌚",
    accent: "#d9e8df",
    description:
      "A durable GPS watch with clear route guidance and the battery life for a full weekend outdoors.",
    specs: ["Built-in GPS", "14-day battery", "Water resistant to 50m", "Offline maps"],
  },
  {
    id: "orbit-speaker",
    name: "Orbit Speaker",
    tagline: "Big, balanced sound that travels light.",
    price: 74,
    category: "Audio",
    emoji: "🔊",
    accent: "#f4e3cf",
    description:
      "A pocket-sized Bluetooth speaker made for clear sound at home, at camp, or wherever the day goes.",
    specs: ["12h playtime", "Bluetooth 5.3", "USB-C charging", "IP67 rated"],
  },
  {
    id: "arc-backpack",
    name: "Arc Daypack",
    tagline: "A place for everything, without the extra bulk.",
    price: 98,
    category: "Gadgets",
    emoji: "🎒",
    accent: "#e8e4d8",
    description:
      "A streamlined everyday pack with weather-resistant fabric and a padded laptop sleeve.",
    specs: ["20L capacity", "Recycled ripstop", "16-inch laptop sleeve", "Weather resistant"],
  },
  {
    id: "stride-socks",
    name: "Stride Socks",
    tagline: "The small comfort that makes a long day.",
    price: 18,
    category: "Sneakers",
    emoji: "🧦",
    accent: "#f1dfdf",
    description:
      "Soft, supportive performance socks with a breathable knit and a stay-put fit.",
    specs: ["Merino blend", "Arch support", "Cushioned heel", "Made for all-day wear"],
  },
  {
    id: "field-camera",
    name: "Field Camera",
    tagline: "Keep the good bits, skip the complicated setup.",
    price: 349,
    category: "Gadgets",
    emoji: "📷",
    accent: "#dce7e9",
    description:
      "A pocketable point-and-shoot camera with thoughtful controls for capturing everyday adventures.",
    specs: ["24 MP sensor", "Optical image stabilization", "USB-C transfer", "Pocket-sized body"],
  },
  {
    id: "tempo-band",
    name: "Tempo Band",
    tagline: "Your movement, made easy to understand.",
    price: 59,
    category: "Wearables",
    emoji: "⌁",
    accent: "#e7e2f1",
    description:
      "A lightweight activity band that tracks daily movement and sleep without getting in the way.",
    specs: ["Activity and sleep tracking", "7-day battery", "Water resistant", "Soft-touch band"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
