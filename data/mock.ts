import { Product, Category, Order, CartItem } from "../types";

export const mockCategories: Category[] = [
  { id: "1", name: "Pokémon", slug: "pokemon", icon: "⚡", description: "Single kartlar, booster packler ve daha fazlası", productCount: 284, color: "#FFCB05" },
  { id: "2", name: "One Piece", slug: "one-piece", icon: "☠️", description: "One Piece TCG koleksiyonu", productCount: 143, color: "#CC0000" },
  { id: "3", name: "Yu-Gi-Oh!", slug: "yugioh", icon: "👁️", description: "Yu-Gi-Oh! kart oyunu", productCount: 97, color: "#6B3FA0" },
  { id: "4", name: "Magic: The Gathering", slug: "magic", icon: "🔮", description: "Magic the Gathering koleksiyonu", productCount: 211, color: "#8B6914" },
  { id: "5", name: "Spor Kartları", slug: "sports", icon: "⚽", description: "Panini, Topps ve futbol kartları", productCount: 58, color: "#1E88E5" },
];

export const mockProducts: Product[] = [
  {
    id: "p1", name: "Charizard ex - 215/197", slug: "charizard-ex-obsidian-flames",
    brand: "pokemon", categoryType: "single",
    setName: "Obsidian Flames", cardNumber: "215/197",
    language: "EN", condition: "nm", rarity: "Special Illustration Rare",
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 4500, comparePrice: undefined, stock: 3, lowStockThreshold: 3,
    image: "https://images.pokemontcg.io/sv3/215_hires.png",
    isFeatured: true, isNewArrival: false, isActive: true,
    tags: ["charizard", "ex", "sv", "fire"], createdAt: "2024-11-01"
  },
  {
    id: "p2", name: "Charizard ex - 215/197 (PSA 10)", slug: "charizard-ex-obsidian-flames-psa10",
    brand: "pokemon", categoryType: "graded",
    setName: "Obsidian Flames", cardNumber: "215/197",
    language: "EN", condition: "nm", rarity: "Special Illustration Rare",
    isGraded: true, gradeCompany: "PSA", gradeScore: "10",
    price: 14500, comparePrice: undefined, stock: 1, lowStockThreshold: 2,
    image: "https://images.pokemontcg.io/sv3/215_hires.png",
    isFeatured: true, isNewArrival: false, isActive: true,
    tags: ["charizard", "psa", "graded"], createdAt: "2024-10-15"
  },
  {
    id: "p3", name: "Iono - 186/182", slug: "iono-paradox-rift-sir",
    brand: "pokemon", categoryType: "single",
    setName: "Paradox Rift", cardNumber: "186/182",
    language: "EN", condition: "nm", rarity: "Special Illustration Rare",
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 2800, comparePrice: 3200, stock: 5, lowStockThreshold: 3,
    image: "https://images.pokemontcg.io/sv4/186_hires.png",
    isFeatured: true, isNewArrival: true, isActive: true,
    tags: ["iono", "trainer", "sir"], createdAt: "2024-11-20"
  },
  {
    id: "p4", name: "Rayquaza VMAX - 218/202", slug: "rayquaza-vmax-silver-tempest",
    brand: "pokemon", categoryType: "single",
    setName: "Silver Tempest", cardNumber: "218/202",
    language: "JP", condition: "lp", rarity: "Alternate Art",
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 1200, comparePrice: undefined, stock: 8, lowStockThreshold: 3,
    image: "https://images.pokemontcg.io/swsh7/218_hires.png",
    isFeatured: false, isNewArrival: true, isActive: true,
    tags: ["rayquaza", "vmax", "dragon"], createdAt: "2024-11-25"
  },
  {
    id: "p5", name: "Gardevoir ex - 193/198", slug: "gardevoir-ex-sir",
    brand: "pokemon", categoryType: "single",
    setName: "Scarlet & Violet", cardNumber: "193/198",
    language: "EN", condition: "nm", rarity: "Special Illustration Rare",
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 950, comparePrice: undefined, stock: 12, lowStockThreshold: 3,
    image: "https://images.pokemontcg.io/sv1/193_hires.png",
    isFeatured: false, isNewArrival: true, isActive: true,
    tags: ["gardevoir", "psychic", "sir"], createdAt: "2024-11-28"
  },
  // POKÉMON — Sealed Ürünler
  {
    id: "p6", name: "Chaos Rising Elite Trainer Box", slug: "chaos-rising-etb",
    brand: "pokemon", categoryType: "etb",
    setName: "Mega Evolution - Chaos Rising", cardNumber: undefined,
    language: "EN", condition: "new", rarity: undefined,
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 7800, comparePrice: 8900, stock: 4, lowStockThreshold: 5,
    image: "https://placehold.co/400x560/1E1E23/E8C547?text=Chaos+Rising+ETB",
    isFeatured: true, isNewArrival: true, isActive: true,
    tags: ["etb", "chaos-rising", "sealed"], createdAt: "2024-12-01"
  },
  {
    id: "p7", name: "Perfect Order Booster Bundle Case", slug: "perfect-order-bundle-case",
    brand: "pokemon", categoryType: "bundle",
    setName: "Mega Evolution - Perfect Order", cardNumber: undefined,
    language: "EN", condition: "new", rarity: undefined,
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 24500, comparePrice: undefined, stock: 2, lowStockThreshold: 3,
    image: "https://placehold.co/400x560/1E1E23/E8C547?text=Perfect+Order+Case",
    isFeatured: false, isNewArrival: true, isActive: true,
    tags: ["case", "bundle", "sealed"], createdAt: "2024-12-02"
  },
  // ONE PIECE
  {
    id: "op1", name: "Monkey D. Luffy - OP01-060", slug: "luffy-op01-060-sec",
    brand: "one-piece", categoryType: "single",
    setName: "Romance Dawn", cardNumber: "OP01-060",
    language: "EN", condition: "nm", rarity: "Secret Rare",
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 3200, comparePrice: undefined, stock: 2, lowStockThreshold: 3,
    image: "https://placehold.co/400x560/1E1E23/CC0000?text=Luffy+SEC",
    isFeatured: false, isNewArrival: false, isActive: true,
    tags: ["luffy", "sec", "leader"], createdAt: "2024-10-01"
  },
  {
    id: "op2", name: "Boa Hancock - OP02-092", slug: "boa-hancock-op02",
    brand: "one-piece", categoryType: "single",
    setName: "Paramount War", cardNumber: "OP02-092",
    language: "JP", condition: "nm", rarity: "Super Rare",
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 850, comparePrice: undefined, stock: 7, lowStockThreshold: 3,
    image: "https://placehold.co/400x560/1E1E23/CC0000?text=Boa+Hancock",
    isFeatured: false, isNewArrival: true, isActive: true,
    tags: ["hancock", "super-rare"], createdAt: "2024-11-10"
  },
  // YU-GI-OH
  {
    id: "ygo1", name: "Blue-Eyes White Dragon - LOB-001", slug: "blue-eyes-white-dragon-lob",
    brand: "yugioh", categoryType: "single",
    setName: "Legend of Blue Eyes", cardNumber: "LOB-001",
    language: "EN", condition: "mp", rarity: "Ultra Rare",
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 1800, comparePrice: undefined, stock: 1, lowStockThreshold: 2,
    image: "https://placehold.co/400x560/1E1E23/6B3FA0?text=Blue-Eyes",
    isFeatured: false, isNewArrival: false, isActive: true,
    tags: ["blue-eyes", "dragon", "classic"], createdAt: "2024-09-15"
  },
  // MAGIC
  {
    id: "m1", name: "Black Lotus - Alpha", slug: "black-lotus-alpha",
    brand: "magic", categoryType: "single",
    setName: "Alpha Edition", cardNumber: undefined,
    language: "EN", condition: "lp", rarity: "Rare",
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 18000, comparePrice: undefined, stock: 1, lowStockThreshold: 1,
    image: "https://placehold.co/400x560/1E1E23/8B6914?text=Black+Lotus",
    isFeatured: true, isNewArrival: false, isActive: true,
    tags: ["power9", "vintage", "rare"], createdAt: "2024-08-01"
  },
  // SPORTS
  {
    id: "s1", name: "Prizm EPL Hobby Blaster Pack 2024/25", slug: "prizm-epl-blaster-2024",
    brand: "sports", categoryType: "booster-pack",
    setName: "Prizm EPL 2024-25", cardNumber: undefined,
    language: "EN", condition: "new", rarity: undefined,
    isGraded: false, gradeCompany: undefined, gradeScore: undefined,
    price: 1350, comparePrice: 1500, stock: 15, lowStockThreshold: 5,
    image: "https://placehold.co/400x560/1E1E23/1E88E5?text=Prizm+EPL",
    isFeatured: false, isNewArrival: true, isActive: true,
    tags: ["panini", "prizm", "football", "epl"], createdAt: "2024-11-15"
  },
];

// Sepet için yardımcı
export const MOCK_CART_ITEMS: CartItem[] = [
  { product: mockProducts[0], quantity: 1 },
  { product: mockProducts[2], quantity: 2 },
  { product: mockProducts[5], quantity: 1 },
];

export const mockOrders: Order[] = [
  {
    id: "o1", orderNumber: "ORD-2024-0891", customerName: "Ahmet Yılmaz",
    customerEmail: "ahmet@example.com", status: "shipped", total: 7450, itemCount: 2,
    items: [{ name: "Charizard ex", qty: 1, price: 4500 }, { name: "Iono SIR", qty: 1, price: 2800 }],
    city: "İstanbul", createdAt: "2024-12-01"
  },
  {
    id: "o2", orderNumber: "ORD-2024-0890", customerName: "Zeynep Kara",
    customerEmail: "zeynep@example.com", status: "delivered", total: 3200, itemCount: 1,
    items: [{ name: "Luffy SEC", qty: 1, price: 3200 }],
    city: "Ankara", createdAt: "2024-11-29"
  },
  {
    id: "o3", orderNumber: "ORD-2024-0889", customerName: "Mert Demir",
    customerEmail: "mert@example.com", status: "processing", total: 24500, itemCount: 1,
    items: [{ name: "Perfect Order Case", qty: 1, price: 24500 }],
    city: "İzmir", createdAt: "2024-11-28"
  },
  {
    id: "o4", orderNumber: "ORD-2024-0888", customerName: "Selin Öz",
    customerEmail: "selin@example.com", status: "pending", total: 9150, itemCount: 3,
    items: [{ name: "Chaos Rising ETB", qty: 1, price: 7800 }, { name: "Prizm EPL", qty: 1, price: 1350 }],
    city: "Bursa", createdAt: "2024-11-27"
  },
  {
    id: "o5", orderNumber: "ORD-2024-0887", customerName: "Can Arslan",
    customerEmail: "can@example.com", status: "delivered", total: 1800, itemCount: 1,
    items: [{ name: "Blue-Eyes White Dragon", qty: 1, price: 1800 }],
    city: "İstanbul", createdAt: "2024-11-25"
  },
  {
    id: "o6", orderNumber: "ORD-2024-0886", customerName: "Ayşe Şahin",
    customerEmail: "ayse@example.com", status: "cancelled", total: 2800, itemCount: 1,
    items: [{ name: "Iono SIR", qty: 1, price: 2800 }],
    city: "Adana", createdAt: "2024-11-24"
  },
  {
    id: "o7", orderNumber: "ORD-2024-0885", customerName: "Burak Yurt",
    customerEmail: "burak@example.com", status: "shipped", total: 14500, itemCount: 1,
    items: [{ name: "Charizard ex PSA 10", qty: 1, price: 14500 }],
    city: "İstanbul", createdAt: "2024-11-23"
  },
  {
    id: "o8", orderNumber: "ORD-2024-0884", customerName: "Elif Çelik",
    customerEmail: "elif@example.com", status: "paid", total: 5750, itemCount: 2,
    items: [{ name: "Boa Hancock", qty: 1, price: 850 }, { name: "Gardevoir ex SIR", qty: 1, price: 950 }],
    city: "Antalya", createdAt: "2024-11-22"
  },
];
