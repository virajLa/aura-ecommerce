import { Link } from "wouter";
import { blogPosts } from "@/lib/data";

export default function Blog() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 text-center">The Journal</h1>
        <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          Stories on design, minimalism, and living better with less.
        </p>

        <div className="space-y-16">
          {blogPosts.map((post) => (
            <article key={post.id} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center group cursor-pointer">
              <div className="aspect-[3/2] overflow-hidden bg-gray-100">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center text-xs font-medium text-accent uppercase tracking-wider">
                  Lifestyle • {post.date}
                </div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary leading-tight group-hover:underline decoration-1 underline-offset-4">
                  {post.title}
                </h2>
                <p className="text-muted-foreground line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-sm font-medium text-primary">
                  Read Article
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
