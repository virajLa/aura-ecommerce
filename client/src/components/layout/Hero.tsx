import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImg from "@assets/generated_images/minimalist_modern_lifestyle_hero_image.png";

export function Hero() {
  return (
    <div className="relative h-[80vh] min-h-[600px] w-full overflow-hidden bg-gray-900">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Minimalist Workspace"
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 md:px-6 flex flex-col justify-center items-start pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-block py-1 px-3 mb-6 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white text-xs font-medium tracking-wider uppercase">
            Curated for Quality
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
            Elevate Your <br />
            Everyday Essentials.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg leading-relaxed font-light">
            A carefully curated selection of premium lifestyle goods, tech, and accessories for the modern minimalist.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 rounded-none h-12 px-8 text-base" asChild>
              <Link href="/shop">Explore Collection</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 rounded-none h-12 px-8 text-base" asChild>
              <Link href="/blog">Read Journal</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
