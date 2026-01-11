import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Truck, ShieldCheck, ArrowRight, Share2 } from "lucide-react";
import { useEffect } from "react";
import NotFound from "./not-found";
import { useAffiliateTracking, generateAffiliateLink } from "@/hooks/use-affiliate";
import { useProducts } from "@/hooks/use-products";
import { useAnalyticsContext } from "@/lib/analytics-provider"; 

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:id");
  const { getProductById, loading } = useProducts();
  const product = getProductById(params?.id || "");
  const { trackClick } = useAffiliateTracking();
  const analytics = useAnalyticsContext();

  // Track product view when component mounts
  useEffect(() => {
    if (product) {
      analytics.trackProductInteraction('view', product.id, product.title, product.price);
    }
  }, [product, analytics]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!match || !product) {
    return <NotFound />;
  }

  const handleBuyClick = () => {
    trackClick(product.id, product.merchant);
    // Track affiliate click in analytics
    analytics.trackConversion('affiliate_click', product.id, product.merchant, product.title, product.price);
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Breadcrumb */}
        <div className="text-sm text-muted-foreground mb-8">
          <Link href="/">Home</Link> <span className="mx-2">/</span>
          <Link href="/shop">Shop</Link> <span className="mx-2">/</span>
          <span className="text-primary font-medium">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-gray-50 overflow-hidden border border-gray-100">
              <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details Section */}
          <div>
            <div className="mb-6">
              <Badge variant="secondary" className="mb-3">{product.merchant}</Badge>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2 leading-tight">
                {product.title}
              </h1>
              <div className="flex items-center space-x-2 text-sm mb-4">
                <div className="flex text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-current" : "text-gray-300"}`} />
                  ))}
                </div>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>
              <p className="text-2xl font-medium text-primary">${product.price}</p>
            </div>

            <div className="prose prose-sm text-muted-foreground mb-8">
              <p>{product.description}</p>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="font-medium text-primary">Key Features</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="rounded-none h-12 px-8 w-full sm:w-auto" asChild>
                <a
                  href={generateAffiliateLink(product.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleBuyClick}
                >
                  Buy at {product.merchant} <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-none h-12 w-full sm:w-auto">
                <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>
            </div>

            <div className="border-t border-gray-100 pt-6 space-y-3">
              <div className="flex items-center text-sm text-muted-foreground">
                <Truck className="h-4 w-4 mr-3 text-primary" />
                <span>Fast shipping available via {product.merchant}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4 mr-3 text-primary" />
                <span>Verified authentic product</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
