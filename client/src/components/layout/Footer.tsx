import { Link } from "wouter";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-primary">NordicSelect</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Curated essentials for the modern minimalist. Selecting the finest goods from Europe and America.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-primary mb-6">Shop</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/shop"><a className="hover:text-primary transition-colors">All Products</a></Link></li>
              <li><Link href="/shop?category=tech"><a className="hover:text-primary transition-colors">Tech & Audio</a></Link></li>
              <li><Link href="/shop?category=lifestyle"><a className="hover:text-primary transition-colors">Lifestyle</a></Link></li>
              <li><Link href="/shop?category=home"><a className="hover:text-primary transition-colors">Home & Living</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-primary mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/about"><a className="hover:text-primary transition-colors">About Us</a></Link></li>
              <li><Link href="/blog"><a className="hover:text-primary transition-colors">Journal</a></Link></li>
              <li><Link href="/contact"><a className="hover:text-primary transition-colors">Contact</a></Link></li>
              <li><Link href="/privacy"><a className="hover:text-primary transition-colors">Privacy Policy</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-primary mb-6">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
            </div>
            <p className="text-xs text-muted-foreground">
              Subscribe to our newsletter for curated updates.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NordicSelect. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for quality.</p>
        </div>
      </div>
    </footer>
  );
}
