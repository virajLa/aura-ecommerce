import { Hero } from "@/components/layout/Hero";
import { ProductCard } from "@/components/ui/product-card";
import { products, blogPosts } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Hero />
      
      {/* Featured Collection */}
      <section className="py-24 px-4 md:px-6 container mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-serif font-bold text-primary mb-2">Curated Arrivals</h2>
            <p className="text-muted-foreground">Handpicked essentials for the season.</p>
          </div>
          <Link href="/shop">
            <a className="hidden md:flex items-center text-sm font-medium text-primary hover:text-accent transition-colors">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {featuredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link href="/shop">
            <a className="inline-flex items-center text-sm font-medium text-primary">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Link>
        </div>
      </section>

      {/* Value Prop / Banner */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
            Designed for the Discerning
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            We scour the globe to find products that balance form and function. 
            From Scandinavian minimalism to American craftsmanship, every item tells a story of quality.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-200 shadow-sm">
                <span className="text-xl">✨</span>
              </div>
              <h3 className="font-bold text-primary mb-2">Curated Quality</h3>
              <p className="text-sm text-muted-foreground">Only the best materials and craftsmanship make the cut.</p>
            </div>
            <div className="p-6">
              <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-200 shadow-sm">
                <span className="text-xl">🌍</span>
              </div>
              <h3 className="font-bold text-primary mb-2">Global Design</h3>
              <p className="text-sm text-muted-foreground">Connecting you with designers from Stockholm to San Francisco.</p>
            </div>
            <div className="p-6">
              <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-200 shadow-sm">
                <span className="text-xl">🛡️</span>
              </div>
              <h3 className="font-bold text-primary mb-2">Verified Merchants</h3>
              <p className="text-sm text-muted-foreground">We partner with trusted retailers for secure purchasing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Journal */}
      <section className="py-24 px-4 md:px-6 container mx-auto">
        <h2 className="text-3xl font-serif font-bold text-primary mb-12 text-center">From The Journal</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <Link key={post.id} href="/blog">
              <a className="group block cursor-pointer">
                <div className="aspect-[16/9] overflow-hidden mb-4 bg-gray-100">
                  <img src={post.image} alt={post.title} className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex items-center text-xs text-muted-foreground mb-2 space-x-2">
                  <span>{post.category || 'Lifestyle'}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {post.excerpt}
                </p>
              </a>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
