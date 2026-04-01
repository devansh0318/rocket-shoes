export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  images: string[];
  description: string;
  tags: string[];
  limited?: boolean;
  availableColors?: string[];
  availableSizes?: number[];
}

export interface CartItem {
  product: Product;
  size: number;
  color: string;
  quantity: number;
}

export const PRODUCTS: Product[] = [
  {
    id: "velo-strike-x1",
    name: "Velo-Strike X1",
    category: "Carbon / Nitrogen Core",
    price: 37999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000", // Side
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1000", // Front
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=1000", // Back
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1000"  // Sole
    ],
    description: "Engineered for the elite. The Velo-Strike X1 represents our most advanced carbon-fiber integration and nitrogen-injected foam technology yet.",
    tags: ["Aerodynamic", "React Foam"],
    limited: true,
    availableColors: ["#FF0000", "#000000", "#FFFFFF"],
    availableSizes: [40, 41, 42, 43, 44, 45]
  },
  {
    id: "kinetix-neon",
    name: "Kinetix Neon",
    category: "High-Vis Endurance",
    price: 31999,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=1000", // Side
      "https://images.unsplash.com/photo-1512374382149-433a42b6a93f?auto=format&fit=crop&q=80&w=1000", // Front
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=1000", // Back
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=1000"  // Sole
    ],
    description: "Minimalist lime green performance athletic shoe presented on a dark grey pedestal with atmospheric smoke.",
    tags: ["Glow-Tech"],
    availableColors: ["#CCFF00", "#000000"],
    availableSizes: [38, 39, 40, 41, 42, 43, 44]
  },
  {
    id: "monolith-alpha",
    name: "Monolith Alpha",
    category: "Structural Stability",
    price: 43999,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=1000", // Side
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1000", // Front
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=1000", // Back
      "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&q=80&w=1000"  // Sole
    ],
    description: "Luxury white and grey high-top basketball sneaker with transparent soles in a dark concrete brutalist setting.",
    tags: ["Brutalist Design", "Impact-X"],
    availableColors: ["#FFFFFF", "#808080", "#000000"],
    availableSizes: [42, 43, 44, 45, 46, 47]
  },
  {
    id: "void-runner",
    name: "Void Runner",
    category: "Stealth Performance",
    price: 24999,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=1000", // Side
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=1000", // Front
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&q=80&w=1000", // Back
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=1000"  // Sole
    ],
    description: "Close-up of a pitch black professional running shoe with vibrant pink accents and aggressive tread patterns.",
    tags: ["Stealth"],
    availableColors: ["#000000", "#FF00FF"],
    availableSizes: [36, 37, 38, 39, 40, 41, 42, 43, 44]
  },
  {
    id: "orbit-ivory",
    name: "Orbit Ivory",
    category: "Lifestyle / Kinetic",
    price: 34999,
    image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&q=80&w=1000", // Side
      "https://images.unsplash.com/photo-1520316587275-5e4f06f355e6?auto=format&fit=crop&q=80&w=1000", // Front
      "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?auto=format&fit=crop&q=80&w=1000", // Back
      "https://images.unsplash.com/photo-1508180588132-ed6ec79c1a35?auto=format&fit=crop&q=80&w=1000"  // Sole
    ],
    description: "Luxury beige lifestyle sneaker with premium suede textures against a soft dark background.",
    tags: ["Premium Suede"],
    availableColors: ["#F5F5DC", "#D2B48C"],
    availableSizes: [39, 40, 41, 42, 43, 44, 45]
  },
  {
    id: "cobalt-shift",
    name: "Cobalt Shift",
    category: "Aggressive Agility",
    price: 29999,
    image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=1000", // Side
      "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&q=80&w=1000", // Front
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000", // Back
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000"  // Sole
    ],
    description: "Detailed macro shot of the textile weave on a modern blue athletic shoe with orange laces.",
    tags: ["Agility"],
    availableColors: ["#0000FF", "#FFA500"],
    availableSizes: [40, 41, 42, 43, 44, 45]
  }
];
