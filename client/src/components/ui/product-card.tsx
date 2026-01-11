import { Link } from "wouter";
import { Product } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAnalyticsContext } from "@/lib/analytics-provider";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const analytics = useAnalyticsContext();

  const handleProductClick = () => {
    analytics.trackProductInteraction('click', product.id, product.title, product.price);
  };

  return (
    <div className="group relative flex flex-col h-full bg-white rounded-none border border-transparent hover:border-gray-100 transition-all duration-300">
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <Link href={`/product/${product.id}`}>
          <a className="block w-full h-full">
            <img
              src={product.image}
              alt={product.title}
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
            />
          </a>
        </Link>
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 backdrop-blur text-xs font-normal text-primary">
            {product.merchant}
          </Badge>
        </div>
      </div>
      
      <div className="flex flex-col flex-grow pt-4 pb-2 px-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-primary leading-tight line-clamp-2">
            <Link href={`/product/${product.id}`}>
              <a className="hover:underline decoration-1 underline-offset-4">{product.title}</a>
            </Link>
          </h3>
          <span className="font-serif font-bold text-primary ml-4 whitespace-nowrap">
            ${product.price}
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>
        
        <Button 
          variant="outline" 
          className="w-full justify-between group/btn hover:bg-primary hover:text-white transition-all duration-300 rounded-none border-gray-200"
          asChild
        >
          <a 
            href={product.affiliateLink} 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={handleProductClick}
          >
            View Details
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
          </a>
        </Button>
      </div>
    </div>
  );
}
