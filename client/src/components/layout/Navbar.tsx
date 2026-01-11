import { Link, useLocation } from "wouter";
import { Search, Menu, X, ShoppingBag, User, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location, setLocation] = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, logout, loading } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const baseLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/blog", label: "Journal" },
  ];

  const authLinks = loading
    ? [] // Don't show any auth links while loading
    : user
    ? [
        ...(user.role === "admin" ? [
          { href: "/affiliate-dashboard", label: "Dashboard" },
          { href: "/admin/products", label: "Manage Products" }
        ] : []),
      ]
    : [
        { href: "/login", label: "Login" },
        { href: "/register", label: "Sign Up" },
      ];

  const links = [...baseLinks, ...authLinks];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md border-b border-gray-100 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="text-2xl font-serif font-bold tracking-tight text-primary hover:opacity-80 transition-opacity">
              NordicSelect
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location === link.href ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-primary hover:text-primary/80" onClick={() => setSearchOpen(true)}>
              <Search className="h-5 w-5" />
            </Button>

            {user && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground hidden md:block">
                  Welcome, {user.username}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={logout}
                  className="text-primary hover:text-primary/80"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden text-primary">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-8 mt-10">
                  {links.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <a className="text-2xl font-serif font-bold text-primary hover:text-primary/80">
                        {link.label}
                      </a>
                    </Link>
                  ))}
                  {user && (
                    <button
                      onClick={logout}
                      className="text-2xl font-serif font-bold text-primary hover:text-primary/80 text-left"
                    >
                      Logout
                    </button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Search Products</DialogTitle>
          </DialogHeader>
          <div className="flex space-x-2">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setLocation(`/shop?search=${encodeURIComponent(searchQuery)}`);
                  setSearchOpen(false);
                }
              }}
            />
            <Button onClick={() => {
              setLocation(`/shop?search=${encodeURIComponent(searchQuery)}`);
              setSearchOpen(false);
            }}>
              Search
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
