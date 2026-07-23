// Product data types
export interface ProductVariant {
  id: string;
  name: string;
  color?: string;
  size?: string;
  price: number;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  helpful: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  variants: ProductVariant[];
  inStock: boolean;
  badge?: string;
  reviews: ProductReview[];
}

// Product Categories
export const CATEGORIES = [
  'Watches',
  'Jewelry',
  'Accessories',
  'Home & Lifestyle',
  'Collectibles',
] as const;

// Dummy product data
export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Minimalist Titanium Watch',
    slug: 'minimalist-titanium-watch',
    category: 'Watches',
    price: 450,
    originalPrice: 550,
    rating: 4.8,
    reviewCount: 124,
    description: 'Ultra-light titanium timepiece with sapphire crystal and precision movement',
    longDescription:
      'Experience timeless elegance with our Minimalist Titanium Watch. Crafted from aerospace-grade titanium, this watch weighs just 38 grams while maintaining exceptional durability. Features a Swiss-made quartz movement, sapphire crystal face resistant to scratches, and a water-resistant design up to 100 meters. The minimalist dial design speaks to sophistication and clean aesthetic.',
    image: '/images/products/watch-titanium.png',
    images: ['/images/products/watch-titanium.png', '/images/products/watch-titanium-2.png'],
    variants: [
      { id: 'v1', name: 'Silver', color: 'Silver', price: 450 },
      { id: 'v2', name: 'Space Black', color: 'Black', price: 475 },
      { id: 'v3', name: 'Gold', color: 'Gold', price: 500 },
    ],
    inStock: true,
    badge: 'Best Seller',
    reviews: [
      {
        id: 'r1',
        author: 'Michael Chen',
        rating: 5,
        title: 'Perfect everyday watch',
        comment: 'The weight is incredible - feels like wearing nothing but looks premium. Keeps perfect time.',
        date: '2024-01-15',
        helpful: 42,
      },
      {
        id: 'r2',
        author: 'Sarah Williams',
        rating: 4,
        title: 'Great quality, minimal design',
        comment: 'Love the minimalist aesthetic. Battery lasted 18 months so far.',
        date: '2024-01-08',
        helpful: 28,
      },
    ],
  },
  {
    id: '2',
    name: 'Sapphire Pendant Necklace',
    slug: 'sapphire-pendant-necklace',
    category: 'Jewelry',
    price: 1200,
    originalPrice: 1500,
    rating: 4.9,
    reviewCount: 87,
    description: 'Handcrafted 18K gold pendant with natural sapphire gemstone',
    longDescription:
      'A stunning piece of jewelry featuring a 2-carat natural sapphire set in 18K white gold. This necklace is handcrafted by master artisans and includes certification of authenticity. The pendant measures 18mm in diameter and comes with an adjustable 16-18 inch chain. Perfect for both everyday wear and special occasions.',
    image: '/images/products/necklace-sapphire.png',
    images: ['/images/products/necklace-sapphire.png', '/images/products/necklace-sapphire-2.png'],
    variants: [
      { id: 'v1', name: '18K White Gold', color: 'White Gold', price: 1200 },
      { id: 'v2', name: '18K Yellow Gold', color: 'Yellow Gold', price: 1250 },
      { id: 'v3', name: '18K Rose Gold', color: 'Rose Gold', price: 1300 },
    ],
    inStock: true,
    badge: 'Handcrafted',
    reviews: [
      {
        id: 'r1',
        author: 'Jessica Park',
        rating: 5,
        title: 'Absolutely gorgeous',
        comment: 'Received many compliments. The sapphire is brilliantly cut and the gold feels substantial.',
        date: '2024-01-20',
        helpful: 35,
      },
    ],
  },
  {
    id: '3',
    name: 'Premium Leather Briefcase',
    slug: 'premium-leather-briefcase',
    category: 'Accessories',
    price: 680,
    rating: 4.7,
    reviewCount: 156,
    description: 'Italian leather briefcase with premium hardware and smart organization',
    longDescription:
      'Professionally designed Italian leather briefcase perfect for the modern executive. Features multiple compartments including laptop sleeve (fits up to 15"), document pockets, and discrete security features. Crafted from full-grain Italian leather that develops a beautiful patina over time. Dimensions: 16" W x 12" H x 5" D.',
    image: '/images/products/briefcase-leather.png',
    images: ['/images/products/briefcase-leather.png', '/images/products/briefcase-leather-2.png'],
    variants: [
      { id: 'v1', name: 'Cognac', color: 'Cognac', price: 680 },
      { id: 'v2', name: 'Black', color: 'Black', price: 680 },
      { id: 'v3', name: 'Chocolate', color: 'Brown', price: 680 },
    ],
    inStock: true,
    reviews: [
      {
        id: 'r1',
        author: 'David Thompson',
        rating: 5,
        title: 'Worth every penny',
        comment: 'This briefcase has been with me daily for 6 months and it looks better than day one. Great investment piece.',
        date: '2024-01-10',
        helpful: 67,
      },
    ],
  },
  {
    id: '4',
    name: 'Ceramic Tea Set',
    slug: 'ceramic-tea-set',
    category: 'Home & Lifestyle',
    price: 320,
    rating: 4.6,
    reviewCount: 93,
    description: 'Japanese-inspired porcelain tea set with minimalist design',
    longDescription:
      'Hand-thrown porcelain tea set including teapot (800ml), 4 cups, infuser, and wooden tray. Each piece is unique due to artisanal hand-crafting. Perfect for daily use or as a display piece. Microwave and dishwasher safe. Inspired by traditional Japanese tea ceremony aesthetics.',
    image: '/images/products/tea-set.png',
    images: ['/images/products/tea-set.png', '/images/products/tea-set-2.png'],
    variants: [
      { id: 'v1', name: 'Matte White', color: 'White', price: 320 },
      { id: 'v2', name: 'Matte Gray', color: 'Gray', price: 320 },
      { id: 'v3', name: 'Matte Beige', color: 'Beige', price: 320 },
    ],
    inStock: true,
    reviews: [
      {
        id: 'r1',
        author: 'Emma Rodriguez',
        rating: 5,
        title: 'Beautiful and functional',
        comment: 'Love the minimalist aesthetic. Tea tastes better in this set somehow - probably just me but it feels special.',
        date: '2024-01-18',
        helpful: 23,
      },
    ],
  },
  {
    id: '5',
    name: 'Vintage Rolex Submariner',
    slug: 'vintage-rolex-submariner',
    category: 'Collectibles',
    price: 3500,
    originalPrice: 4200,
    rating: 4.9,
    reviewCount: 42,
    description: '1970s Rolex Submariner with original papers and certificate of authenticity',
    longDescription:
      'A pristine example of a 1970s Rolex Submariner ref. 5513. This iconic dive watch features the legendary Rolex movement and remains waterproof to 300 meters. Includes original box, papers, and certificate of authenticity from an independent appraiser. The watch shows minimal wear and keeps excellent time. A true collectible piece.',
    image: '/images/products/rolex-submariner.png',
    images: ['/images/products/rolex-submariner.png', '/images/products/rolex-submariner-2.png'],
    variants: [{ id: 'v1', name: 'Original', price: 3500 }],
    inStock: true,
    badge: 'Rare',
    reviews: [
      {
        id: 'r1',
        author: 'Robert Hamilton',
        rating: 5,
        title: 'Authentic and impressive',
        comment: 'Seller provided all documentation. This is a genuine piece of horological history. Very impressed with the condition.',
        date: '2024-01-12',
        helpful: 31,
      },
    ],
  },
  {
    id: '6',
    name: 'Silk Pocket Square',
    slug: 'silk-pocket-square',
    category: 'Accessories',
    price: 85,
    rating: 4.5,
    reviewCount: 234,
    description: 'Pure silk pocket square in luxury prints and colors',
    longDescription:
      'Handpicked Italian silk pocket squares in an array of classic and contemporary patterns. Each piece is 14" x 14" and finished with careful hemstitching. Perfect for adding polish to any outfit. Available in seasonal patterns or timeless classics.',
    image: '/images/products/pocket-square.png',
    images: ['/images/products/pocket-square.png', '/images/products/pocket-square-2.png'],
    variants: [
      { id: 'v1', name: 'Navy Floral', price: 85 },
      { id: 'v2', name: 'Burgundy Paisley', price: 85 },
      { id: 'v3', name: 'Forest Green Geometric', price: 85 },
      { id: 'v4', name: 'Cream Herringbone', price: 85 },
    ],
    inStock: true,
    reviews: [
      {
        id: 'r1',
        author: 'Marcus Johnson',
        rating: 5,
        title: 'Exceptional quality',
        comment: 'The silk feels premium and the colors are vibrant. Great value for the quality.',
        date: '2024-01-14',
        helpful: 18,
      },
    ],
  },
  {
    id: '7',
    name: 'Artisan Coffee Grinder',
    slug: 'artisan-coffee-grinder',
    category: 'Home & Lifestyle',
    price: 240,
    rating: 4.8,
    reviewCount: 178,
    description: 'Precision conical burr grinder with adjustable settings for coffee enthusiasts',
    longDescription:
      'A premium manual or electric coffee grinder designed for coffee connoisseurs. Features 40 grind settings from fine espresso to coarse French press. Heavy-duty conical burrs ensure uniform particle size. Built from stainless steel with a 2-cup capacity. Works with any coffee bean type.',
    image: '/images/products/coffee-grinder.png',
    images: ['/images/products/coffee-grinder.png', '/images/products/coffee-grinder-2.png'],
    variants: [
      { id: 'v1', name: 'Manual', price: 120 },
      { id: 'v2', name: 'Electric', price: 240 },
    ],
    inStock: true,
    badge: 'Popular',
    reviews: [
      {
        id: 'r1',
        author: 'Nina Zhao',
        rating: 5,
        title: 'Game changer for my coffee',
        comment: 'Consistency is incredible. This grinder makes a huge difference in coffee quality.',
        date: '2024-01-16',
        helpful: 52,
      },
    ],
  },
  {
    id: '8',
    name: 'Merino Wool Sweater',
    slug: 'merino-wool-sweater',
    category: 'Accessories',
    price: 295,
    originalPrice: 395,
    rating: 4.7,
    reviewCount: 201,
    description: 'Premium New Zealand merino wool crewneck sweater',
    longDescription:
      'Luxuriously soft sweater crafted from 100% New Zealand merino wool. Merino naturally regulates temperature, is odor-resistant, and breathable. Features reinforced seams and a timeless design that works in any wardrobe. Available in a range of classic colors. Machine washable.',
    image: '/images/products/sweater-merino.png',
    images: ['/images/products/sweater-merino.png', '/images/products/sweater-merino-2.png'],
    variants: [
      { id: 'v1', name: 'Navy - XS', size: 'XS', price: 295 },
      { id: 'v2', name: 'Navy - S', size: 'S', price: 295 },
      { id: 'v3', name: 'Navy - M', size: 'M', price: 295 },
      { id: 'v4', name: 'Charcoal - M', size: 'M', price: 295 },
      { id: 'v5', name: 'Cream - L', size: 'L', price: 295 },
    ],
    inStock: true,
    badge: 'Sale',
    reviews: [
      {
        id: 'r1',
        author: 'Lisa Anderson',
        rating: 5,
        title: 'Most comfortable sweater ever',
        comment: 'Incredibly soft but also durable. This sweater has become my favorite piece.',
        date: '2024-01-19',
        helpful: 44,
      },
    ],
  },
  {
    id: '9',
    name: 'Japanese Deba Knife',
    slug: 'japanese-deba-knife',
    category: 'Home & Lifestyle',
    price: 185,
    rating: 4.9,
    reviewCount: 67,
    description: 'Handforged Japanese deba knife for fish and seafood preparation',
    longDescription:
      'A traditional Japanese deba knife handforged by a master craftsman. Features a high-carbon steel blade (Shirogane) that holds an exceptional edge. The asymmetrical blade design is perfect for deboning and filleting fish. Handle is wrapped in traditional rattan. Comes with a wooden sheath and care instructions.',
    image: '/images/products/deba-knife.png',
    images: ['/images/products/deba-knife.png', '/images/products/deba-knife-2.png'],
    variants: [
      { id: 'v1', name: '165mm', size: '165mm', price: 185 },
      { id: 'v2', name: '210mm', size: '210mm', price: 220 },
    ],
    inStock: true,
    reviews: [
      {
        id: 'r1',
        author: 'Chef Antoine',
        rating: 5,
        title: 'Professional quality',
        comment: 'This knife is a game changer for seafood prep. Holds edge incredibly well.',
        date: '2024-01-17',
        helpful: 28,
      },
    ],
  },
  {
    id: '10',
    name: 'Natural Canvas Tote',
    slug: 'natural-canvas-tote',
    category: 'Accessories',
    price: 145,
    rating: 4.6,
    reviewCount: 312,
    description: 'Durable organic canvas tote with leather handles',
    longDescription:
      'A versatile everyday tote crafted from 100% organic canvas with premium leather handles. Features reinforced stitching at stress points and a subtle brand emblem. Perfect for shopping, travel, or work. The canvas will develop a natural patina with age. Dimensions: 15" W x 13" H x 5" D.',
    image: '/images/products/tote-canvas.png',
    images: ['/images/products/tote-canvas.png', '/images/products/tote-canvas-2.png'],
    variants: [
      { id: 'v1', name: 'Natural Canvas', price: 145 },
      { id: 'v2', name: 'Washed Black', price: 145 },
    ],
    inStock: true,
    reviews: [
      {
        id: 'r1',
        author: 'Sophie Martin',
        rating: 5,
        title: 'Perfect everyday bag',
        comment: 'So durable and versatile. I use it daily and it keeps looking better as it ages.',
        date: '2024-01-20',
        helpful: 56,
      },
    ],
  },
  {
    id: '11',
    name: 'Marble Desktop Organizer',
    slug: 'marble-desktop-organizer',
    category: 'Home & Lifestyle',
    price: 125,
    rating: 4.5,
    reviewCount: 89,
    description: 'Polished marble organizer with brass accents and multiple compartments',
    longDescription:
      'Sleek marble desktop organizer featuring white Carrara marble with brass hardware. Includes compartments for pens, paper clips, and business cards. The elegant design adds sophistication to any workspace. Handcrafted by artisans. Dimensions: 12" W x 4" D x 4" H.',
    image: '/images/products/marble-organizer.png',
    images: ['/images/products/marble-organizer.png', '/images/products/marble-organizer-2.png'],
    variants: [
      { id: 'v1', name: 'White Marble', price: 125 },
      { id: 'v2', name: 'Black Marble', price: 135 },
    ],
    inStock: true,
    reviews: [
      {
        id: 'r1',
        author: 'Jennifer Kim',
        rating: 5,
        title: 'Beautiful and functional',
        comment: 'Looks like a luxury item on my desk. Better than expected.',
        date: '2024-01-15',
        helpful: 19,
      },
    ],
  },
  {
    id: '12',
    name: 'Wireless Earbuds Pro',
    slug: 'wireless-earbuds-pro',
    category: 'Accessories',
    price: 199,
    originalPrice: 299,
    rating: 4.7,
    reviewCount: 445,
    description: 'Premium wireless earbuds with active noise cancellation and 30-hour battery',
    longDescription:
      'Experience premium audio with these wireless earbuds featuring active noise cancellation, 30-hour total battery life (8 hours per charge), and premium drivers for rich sound. Includes wireless charging case and multiple ear tip sizes. Water-resistant rating IPX4. Seamless pairing with all devices.',
    image: '/images/products/earbuds-pro.png',
    images: ['/images/products/earbuds-pro.png', '/images/products/earbuds-pro-2.png'],
    variants: [
      { id: 'v1', name: 'Silver', color: 'Silver', price: 199 },
      { id: 'v2', name: 'Midnight Black', color: 'Black', price: 199 },
      { id: 'v3', name: 'Rose Gold', color: 'Rose', price: 199 },
    ],
    inStock: true,
    badge: 'Deal',
    reviews: [
      {
        id: 'r1',
        author: 'Alex Turner',
        rating: 5,
        title: 'Best earbuds I\'ve owned',
        comment: 'Sound quality is exceptional and noise cancellation works great. Battery lasts forever.',
        date: '2024-01-20',
        helpful: 78,
      },
    ],
  },
];

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((product) => product.category === category);
}

export function getFeaturedProducts(count: number = 6): Product[] {
  return PRODUCTS.filter((p) => p.badge).slice(0, count);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return PRODUCTS.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery),
  );
}
