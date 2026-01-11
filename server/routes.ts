import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import session from "express-session";

// Configure Passport
passport.use(new LocalStrategy(async (username, password, done) => {
  try {
    const user = await storage.getUserByUsername(username);
    if (!user || user.password !== password) { // In production, use proper password hashing
      return done(null, false);
    }
    return done(null, user);
  } catch (err) {
    return done(err);
  }
}));

passport.serializeUser((user: any, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await storage.getUser(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Session configuration
  app.use(session({
    secret: process.env.SESSION_SECRET || "your-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set to true in production with HTTPS
  }));

  app.use(passport.initialize());
  app.use(passport.session());

  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, password, role = "user" } = req.body;

      // Check if user already exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      // Create new user
      const user = await storage.createUser({ username, password, role });
      res.status(201).json({ message: "User created successfully", user: { id: user.id, username: user.username, role: user.role } });
    } catch (error) {
      res.status(500).json({ message: "Error creating user" });
    }
  });

  app.post("/api/auth/login", passport.authenticate("local"), (req, res) => {
    res.json({ message: "Login successful", user: req.user });
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ message: "Error logging out" });
      }
      res.json({ message: "Logout successful" });
    });
  });

  app.get("/api/auth/me", (req, res) => {
    if (req.isAuthenticated()) {
      res.json({ user: req.user });
    } else {
      res.status(401).json({ message: "Not authenticated" });
    }
  });

  // Admin product management routes
  app.get("/api/admin/products", async (req, res) => {
    if (!req.isAuthenticated() || !(await storage.isAdmin((req.user as any).id))) {
      return res.status(403).json({ message: "Admin access required" });
    }

    try {
      const products = await storage.getAllProducts();
      // Parse features back to array
      const productsWithParsedFeatures = products.map(product => ({
        ...product,
        features: JSON.parse(product.features),
        price: product.price / 100, // Convert cents back to dollars
      }));
      res.json({ products: productsWithParsedFeatures });
    } catch (error) {
      res.status(500).json({ message: "Error fetching products" });
    }
  });

  app.post("/api/admin/products", async (req, res) => {
    if (!req.isAuthenticated() || !(await storage.isAdmin((req.user as any).id))) {
      return res.status(403).json({ message: "Admin access required" });
    }

    try {
      const productData = {
        ...req.body,
        price: Math.round(req.body.price * 100), // Convert dollars to cents
        currency: req.body.currency || "USD",
      };
      const product = await storage.createProduct(productData);
      res.status(201).json({
        product: {
          ...product,
          features: JSON.parse(product.features),
          price: product.price / 100,
        }
      });
    } catch (error) {
      res.status(500).json({ message: "Error creating product" });
    }
  });

  app.put("/api/admin/products/:id", async (req, res) => {
    if (!req.isAuthenticated() || !(await storage.isAdmin((req.user as any).id))) {
      return res.status(403).json({ message: "Admin access required" });
    }

    try {
      const updateData = {
        ...req.body,
        price: req.body.price ? Math.round(req.body.price * 100) : undefined,
      };
      const product = await storage.updateProduct(req.params.id, updateData);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json({
        product: {
          ...product,
          features: JSON.parse(product.features),
          price: product.price / 100,
        }
      });
    } catch (error) {
      res.status(500).json({ message: "Error updating product" });
    }
  });

  app.delete("/api/admin/products/:id", async (req, res) => {
    if (!req.isAuthenticated() || !(await storage.isAdmin((req.user as any).id))) {
      return res.status(403).json({ message: "Admin access required" });
    }

    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json({ message: "Product deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting product" });
    }
  });

  // Public product routes
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      // Parse features back to array and convert price
      const productsWithParsedFeatures = products.map(product => ({
        ...product,
        features: JSON.parse(product.features),
        price: product.price / 100,
      }));
      res.json({ products: productsWithParsedFeatures });
    } catch (error) {
      res.status(500).json({ message: "Error fetching products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json({
        product: {
          ...product,
          features: JSON.parse(product.features),
          price: product.price / 100,
        }
      });
    } catch (error) {
      res.status(500).json({ message: "Error fetching product" });
    }
  });

  return httpServer;
}
