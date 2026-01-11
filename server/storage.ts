import { type User, type InsertUser, type Product, type InsertProduct } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  isAdmin(userId: string): Promise<boolean>;
  getAllUsers(): Promise<User[]>;
  // Product management
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.initializeDefaultProducts();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      role: insertUser.role || "user",
      createdAt: new Date().toISOString()
    };
    this.users.set(id, user);
    return user;
  }

  async isAdmin(userId: string): Promise<boolean> {
    const user = await this.getUser(userId);
    return user?.role === "admin";
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Product management methods
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = crypto.randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      currency: insertProduct.currency || "USD",
      createdAt: new Date().toISOString(),
      features: JSON.stringify(insertProduct.features), // Store as JSON string
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;

    const updated: Product = {
      ...existing,
      ...updates,
      features: updates.features ? JSON.stringify(updates.features) : existing.features,
    };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  private initializeDefaultProducts() {
    // Initialize with default products from data.ts
    const defaultProducts = [
      {
        id: 'p1',
        title: 'Nordic Noise Cancelling Headphones',
        price: 34900, // Store as cents
        currency: 'USD',
        category: 'tech',
        image: 'headphonesImg',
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
        price: 19900,
        currency: 'USD',
        category: 'watches',
        image: 'watchImg',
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
        price: 12900,
        currency: 'USD',
        category: 'lifestyle',
        image: 'backpackImg',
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
        price: 8900,
        currency: 'USD',
        category: 'home',
        image: 'coffeeImg',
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
        price: 7900,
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
        price: 14900,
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

    defaultProducts.forEach(product => {
      this.products.set(product.id, {
        ...product,
        features: JSON.stringify(product.features),
        createdAt: new Date().toISOString(),
      });
    });
  }
}

export const storage = new MemStorage();
