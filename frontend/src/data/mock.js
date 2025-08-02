// Mock data for Wildwood clothing website

export const heroImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1448375240586-882707db888b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxmb3Jlc3R8ZW58MHx8fHwxNzU0MTUzNTk4fDA&ixlib=rb-4.1.0&q=85",
    alt: "Mystical forest with sun rays"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1551740994-7af69385a217?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHw0fHx3aWxkZXJuZXNzfGVufDB8fHx8MTc1NDE1MzYwM3ww&ixlib=rb-4.1.0&q=85",
    alt: "Silhouette on rock at golden hour"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1503435980610-a51f3ddfee50?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxmb3Jlc3R8ZW58MHx8fHwxNzU0MTUzNTk4fDA&ixlib=rb-4.1.0&q=85",
    alt: "Aerial view of misty forest"
  }
];

export const products = [
  {
    id: 1,
    name: "Forest Canvas Jacket",
    price: 189,
    originalPrice: 239,
    category: "outerwear",
    image: "https://images.unsplash.com/photo-1654460274151-9c8826f43175?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxvdXRkb29yJTIwYXBwYXJlbHxlbnwwfHx8fDE3NTQxNTM2MzN8MA&ixlib=rb-4.1.0&q=85",
    images: [
      "https://images.unsplash.com/photo-1654460274151-9c8826f43175?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxvdXRkb29yJTIwYXBwYXJlbHxlbnwwfHx8fDE3NTQxNTM2MzN8MA&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1511605061979-c8e386c4dbb4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxvdXRkb29yJTIwYXBwYXJlbHxlbnwwfHx8fDE3NTQxNTM2MzN8MA&ixlib=rb-4.1.0&q=85"
    ],
    description: "Crafted from 100% organic cotton canvas, this jacket embodies the spirit of wilderness exploration. Built to withstand the elements while maintaining a refined aesthetic.",
    material: "100% Organic Cotton Canvas",
    care: "Machine wash cold, hang dry",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Forest Green", "Charcoal", "Khaki"],
    isNew: true,
    isFeatured: true,
    sustainability: "Made with organic materials and ethical manufacturing practices"
  },
  {
    id: 2,
    name: "Trail Flannel Overshirt",
    price: 98,
    category: "shirts",
    image: "https://images.unsplash.com/photo-1547005353-9dfaf6fde952?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHw0fHxvdXRkb29yJTIwYXBwYXJlbHxlbnwwfHx8fDE3NTQxNTM2MzN8MA&ixlib=rb-4.1.0&q=85",
    images: [
      "https://images.unsplash.com/photo-1547005353-9dfaf6fde952?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHw0fHxvdXRkb29yJTIwYXBwYXJlbHxlbnwwfHx8fDE3NTQxNTM2MzN8MA&ixlib=rb-4.1.0&q=85"
    ],
    description: "A versatile flannel overshirt perfect for layering during mountain adventures. Soft to touch with a rugged aesthetic.",
    material: "Organic Cotton Flannel",
    care: "Machine wash warm, tumble dry low",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Deep Brown", "Forest Green", "Off-White"],
    isNew: false,
    isFeatured: true,
    sustainability: "Ethically sourced organic cotton"
  },
  {
    id: 3,
    name: "Wildwood Essential Tee",
    price: 45,
    category: "tees",
    image: "https://images.pexels.com/photos/7348963/pexels-photo-7348963.jpeg",
    images: [
      "https://images.pexels.com/photos/7348963/pexels-photo-7348963.jpeg",
      "https://images.pexels.com/photos/5036948/pexels-photo-5036948.jpeg"
    ],
    description: "The perfect base layer for any outdoor adventure. Made from premium organic cotton with a lived-in feel.",
    material: "100% Organic Cotton Jersey",
    care: "Machine wash cold, hang dry",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Off-White", "Charcoal", "Forest Green"],
    isNew: false,
    isFeatured: false,
    sustainability: "Carbon-neutral shipping included"
  },
  {
    id: 4,
    name: "Adventure Trail Pants",
    price: 129,
    originalPrice: 159,
    category: "bottoms",
    image: "https://images.unsplash.com/photo-1579206776208-04bf3225b9de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwYXBwYXJlbHxlbnwwfHx8fDE3NTQxNTM2MzN8MA&ixlib=rb-4.1.0&q=85",
    images: [
      "https://images.unsplash.com/photo-1579206776208-04bf3225b9de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwYXBwYXJlbHxlbnwwfHx8fDE3NTQxNTM2MzN8MA&ixlib=rb-4.1.0&q=85"
    ],
    description: "Durable trail pants designed for long hikes and everyday adventures. Features reinforced knees and water-resistant finish.",
    material: "Organic Cotton Canvas Blend",
    care: "Machine wash cold, air dry",
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: ["Khaki", "Deep Brown", "Charcoal"],
    isNew: true,
    isFeatured: true,
    sustainability: "Made with recycled polyester blend"
  },
  {
    id: 5,
    name: "Camping Lifestyle Hoodie",
    price: 89,
    category: "hoodies",
    image: "https://images.unsplash.com/photo-1603161472885-39edf23d7a3e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwbGlmZXN0eWxlfGVufDB8fHx8MTc1NDE1MzYzOHww&ixlib=rb-4.1.0&q=85",
    images: [
      "https://images.unsplash.com/photo-1603161472885-39edf23d7a3e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwbGlmZXN0eWxlfGVufDB8fHx8MTc1NDE1MzYzOHww&ixlib=rb-4.1.0&q=85"
    ],
    description: "Cozy hoodie perfect for campfire evenings and weekend getaways. Features a soft interior and durable exterior.",
    material: "Organic Cotton Fleece",
    care: "Machine wash warm, tumble dry low",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Charcoal", "Forest Green"],
    isNew: false,
    isFeatured: false,
    sustainability: "Fair trade certified"
  },
  {
    id: 6,
    name: "Wilderness Explorer Pack",
    price: 159,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1688380303708-26c534ab059b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwyfHxjYW1waW5nJTIwbGlmZXN0eWxlfGVufDB8fHx8MTc1NDE1MzYzOHww&ixlib=rb-4.1.0&q=85",
    images: [
      "https://images.unsplash.com/photo-1688380303708-26c534ab059b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwyfHxjYW1waW5nJTIwbGlmZXN0eWxlfGVufDB8fHx8MTc1NDE1MzYzOHww&ixlib=rb-4.1.0&q=85"
    ],
    description: "A robust canvas backpack designed for weekend adventures and daily commutes. Features multiple compartments and leather accents.",
    material: "Waxed Canvas with Leather Trim",
    care: "Spot clean only",
    sizes: ["One Size"],
    colors: ["Forest Green", "Deep Brown"],
    isNew: true,
    isFeatured: true,
    sustainability: "Lifetime repair guarantee"
  }
];

export const collections = [
  {
    id: 1,
    name: "New Arrivals",
    description: "Fresh pieces for your next adventure",
    image: heroImages[0].url,
    products: products.filter(p => p.isNew)
  },
  {
    id: 2,
    name: "Featured Collection",
    description: "Curated essentials for the wild at heart",
    image: heroImages[1].url,
    products: products.filter(p => p.isFeatured)
  },
  {
    id: 3,
    name: "Outerwear",
    description: "Built for the elements",
    image: heroImages[2].url,
    products: products.filter(p => p.category === "outerwear")
  },
  {
    id: 4,
    name: "Essentials",
    description: "Everyday pieces with wilderness spirit",
    image: heroImages[0].url,
    products: products.filter(p => ["tees", "shirts"].includes(p.category))
  }
];

export const journalPosts = [
  {
    id: 1,
    title: "The Art of Slow Living in the Wild",
    excerpt: "Discovering the beauty of disconnecting from the digital world and reconnecting with nature's rhythm.",
    author: "Sarah Mitchell",
    date: "2024-12-15",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1446575983799-470c50cfdd25?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHx3aWxkZXJuZXNzfGVufDB8fHx8MTc1NDE1MzYwM3ww&ixlib=rb-4.1.0&q=85",
    category: "Lifestyle",
    content: "In a world that never stops moving, there's something profoundly healing about stepping into the wilderness and embracing a slower pace of life..."
  },
  {
    id: 2,
    title: "Sustainable Fashion: Our Journey Towards Zero Waste",
    excerpt: "How Wildwood is pioneering sustainable practices in outdoor apparel manufacturing.",
    author: "Marcus Chen",
    date: "2024-12-10",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1526996233918-d7059afc59bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHx3aWxkZXJuZXNzfGVufDB8fHx8MTc1NDE1MzYwM3ww&ixlib=rb-4.1.0&q=85",
    category: "Sustainability",
    content: "Our commitment to the environment goes beyond creating beautiful clothing. It's about rethinking how fashion can coexist with nature..."
  },
  {
    id: 3,
    title: "Trail Stories: Customer Adventures",
    excerpt: "Real stories from our community of outdoor enthusiasts and their Wildwood gear.",
    author: "Emma Rodriguez",
    date: "2024-12-05",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1551740994-7af69385a217?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHw0fHx3aWxkZXJuZXNzfGVufDB8fHx8MTc1NDE1MzYwM3ww&ixlib=rb-4.1.0&q=85",
    category: "Community",
    content: "Meet Jake Thompson, who took his Wildwood gear on a 2,000-mile hiking adventure through the Pacific Northwest..."
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Alex Thompson",
    location: "Portland, OR",
    text: "Wildwood's pieces have become my go-to for weekend camping trips. The quality is exceptional and they get better with age.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Maya Patel",
    location: "Denver, CO",
    text: "Finally found a brand that aligns with my values. Sustainable, beautiful, and built to last. Worth every penny.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108755-2616b332c73c?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "David Chen",
    location: "Seattle, WA",
    text: "The Forest Canvas Jacket has been my companion on countless adventures. It's like wearing a piece of the wilderness.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  }
];

export const cartItems = [];

export const wishlistItems = [];