import headphonesImg from '@assets/stock_images/modern_minimalist_he_af9ea640.jpg';
import watchImg from '@assets/stock_images/smart_watch_on_wrist_97e9caaa.jpg';
import backpackImg from '@assets/stock_images/designer_backpack_mi_ead4c8be.jpg';
import coffeeImg from '@assets/stock_images/modern_coffee_maker__383fd61e.jpg';

// Define Types
export type Product = {
  id: string;
  title: string;
  price: number;
  currency: string;
  category: string;
  image: string;
  description: string;
  merchant: string;
  rating: number;
  reviews: number;
  features: string[];
  affiliateLink: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
  content: string;
};

// Mock Data
export const categories: Category[] = [
  { id: '1', name: 'Tech & Audio', slug: 'tech' },
  { id: '2', name: 'Lifestyle & Carry', slug: 'lifestyle' },
  { id: '3', name: 'Home & Living', slug: 'home' },
  { id: '4', name: 'Watches', slug: 'watches' },
];

export const products: Product[] = [
  {
    id: 'p1',
    title: 'Nordic Noise Cancelling Headphones',
    price: 349.00,
    currency: 'USD',
    category: 'tech',
    image: headphonesImg,
    description: 'Experience pure silence with our premium active noise cancelling headphones. Designed in Stockholm with minimal aesthetics and maximum comfort for long listening sessions.',
    merchant: 'Amazon',
    rating: 4.8,
    reviews: 124,
    features: ['Active Noise Cancellation', '30h Battery Life', 'USB-C Charging', 'Premium Leather'],
    affiliateLink: 'https://www.amazon.com/dp/B08PZHYWJS?tag=auracommerce-20',
  },
  {
    id: 'p2',
    title: 'Minimalist Chronograph Watch',
    price: 199.00,
    currency: 'USD',
    category: 'watches',
    image: watchImg,
    description: 'A timeless timepiece for the modern professional. Features a sapphire crystal glass and a genuine Italian leather strap. Water resistant up to 50m.',
    merchant: 'Nordstrom',
    rating: 4.9,
    reviews: 89,
    features: ['Sapphire Crystal', 'Genuine Leather', '5ATM Water Resistance', 'Japanese Movement'],
    affiliateLink: 'https://www.nordstrom.com/s/minimalist-chronograph-watch/123456?origin=coordinating-123456&cm_mmc=affiliate-_-linkshare-_-123456-_-product',
  },
  {
    id: 'p3',
    title: 'Everyday Tech Backpack',
    price: 129.00,
    currency: 'USD',
    category: 'lifestyle',
    image: backpackImg,
    description: 'The ultimate daily carry. Weather-resistant materials, dedicated laptop compartment, and sleek profile that fits perfectly in both office and urban environments.',
    merchant: 'Amazon',
    rating: 4.7,
    reviews: 210,
    features: ['Waterproof Fabric', '15" Laptop Sleeve', 'Anti-theft Pocket', 'Ergonomic Straps'],
    affiliateLink: 'https://www.amazon.com/dp/B07ZPKN6YR?tag=auracommerce-20',
  },
  {
    id: 'p4',
    title: 'Precision Pour-Over Coffee Maker',
    price: 89.00,
    currency: 'USD',
    category: 'home',
    image: coffeeImg,
    description: 'Elevate your morning ritual. This precision-engineered coffee maker ensures perfect extraction every time. Made from borosilicate glass and brushed stainless steel.',
    merchant: 'Williams Sonoma',
    rating: 4.6,
    reviews: 156,
    features: ['Borosilicate Glass', 'Reusable Filter', 'Heat Resistant', 'Dishwasher Safe'],
    affiliateLink: 'https://www.williams-sonoma.com/products/precision-pour-over-coffee-maker/?affiliate=auracommerce',
  },
    {
    id: 'p5',
    title: 'Wireless Charging Dock',
    price: 79.00,
    currency: 'USD',
    category: 'tech',
    image: 'https://images.unsplash.com/photo-1616353071855-2c045c4458ae?auto=format&fit=crop&q=80&w=1000',
    description: 'Charge your essential devices in style. Supports fast wireless charging for phone, watch, and earbuds simultaneously.',
    merchant: 'Amazon',
    rating: 4.5,
    reviews: 78,
    features: ['3-in-1 Charging', 'Fast Charge Support', 'LED Indicator', 'Non-slip Base'],
    affiliateLink: 'https://www.amazon.com/dp/B08N5NQ8HG?tag=auracommerce-20',
  },
  {
    id: 'p6',
    title: 'Ceramic Table Lamp',
    price: 149.00,
    currency: 'USD',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1000',
    description: 'Add warmth to your space with this textured ceramic lamp. Features a dimmable LED bulb and a natural linen shade.',
    merchant: 'Wayfair',
    rating: 4.9,
    reviews: 45,
    features: ['Dimmable', 'Linen Shade', 'Handcrafted Base', 'Warm Light'],
    affiliateLink: 'https://www.wayfair.com/furniture/pdp/modern-ceramic-table-lamp-u001234567?affiliate=auracommerce',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Art of Minimalist Living: Less is More',
    excerpt: 'Discover how simplifying your environment can lead to a clearer mind and better productivity.',
    author: 'Sarah Jenkins',
    date: 'Oct 24, 2025',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1000',
    category: 'Lifestyle',
    content: '...',
  },
  {
    id: 'b2',
    title: 'Top 10 Tech Essentials for Digital Nomads',
    excerpt: 'We curated the absolute best gear for working remotely from anywhere in the world.',
    author: 'Mark Alistair',
    date: 'Oct 18, 2025',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&q=80&w=1000',
    category: 'Tech',
    content: '...',
  },
  {
    id: 'b3',
    title: 'Creating the Perfect Home Office',
    excerpt: 'A guide to ergonomics, lighting, and aesthetics for your workspace.',
    author: 'Elena Rostova',
    date: 'Oct 12, 2025',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1497215842964-222b4bef9731?auto=format&fit=crop&q=80&w=1000',
    category: 'Workspace',
    content: '...',
  },
];
