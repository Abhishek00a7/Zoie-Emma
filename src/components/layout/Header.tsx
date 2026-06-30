import { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, Search, ShoppingBag, Sun, Moon } from "lucide-react";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { CATEGORIES } from "@/lib/categories";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      localStorage.setItem("zoie_emma_theme", "light");
      setIsDark(false);
    } else {
      root.classList.add("dark");
      localStorage.setItem("zoie_emma_theme", "dark");
      setIsDark(true);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 border-b w-full ${
        isTransparent
          ? "bg-transparent border-transparent text-alabaster"
          : "bg-background/85 backdrop-blur-md border-border text-foreground shadow-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 items-center h-16 lg:h-20">
          {/* Desktop Navigation */}
          <div className="flex items-center gap-1">
            <button
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center -ml-2 transition-colors hover:text-flax-gold"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.25} />
            </button>
            <nav className="hidden lg:flex items-center gap-8 text-[12px] uppercase tracking-[0.15em] font-medium">
              <Link to="/shop" className="hover-gold-underline transition-colors duration-300">Shop</Link>
              <Link to="/bundle-builder" className="hover-gold-underline transition-colors duration-300">Bundles</Link>
              <Link to="/journal" className="hover-gold-underline transition-colors duration-300">Journal</Link>
              <Link to="/about" className="hover-gold-underline transition-colors duration-300">About</Link>
            </nav>
          </div>

          {/* Logo */}
          <div className="flex justify-center">
            <Link
              to="/"
              className="font-display text-2xl lg:text-3.5xl tracking-[0.05em] leading-none transition-colors duration-300 hover:text-flax-gold"
            >
              Zoie &amp; Emma
            </Link>
          </div>

          {/* Right Action Menu */}
          <div className="flex items-center justify-end gap-1">
            <button
              className="hidden lg:inline-flex h-10 w-10 items-center justify-center transition-colors hover:text-flax-gold"
              aria-label="Search"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.25} />
            </button>
            <Link
              to="/contact"
              className="hidden lg:inline text-[12px] uppercase tracking-[0.15em] font-medium transition-colors hover:text-flax-gold mr-3"
            >
              Contact
            </Link>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="h-10 w-10 inline-flex items-center justify-center transition-colors hover:text-flax-gold mr-2"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="h-[18px] w-[18px]" strokeWidth={1.25} />
              ) : (
                <Moon className="h-[18px] w-[18px]" strokeWidth={1.25} />
              )}
            </button>

            <CartDrawer />
          </div>
        </div>
      </div>

      {/* Slide-in Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-background lg:hidden transition-all duration-500 ease-in-out ${
          mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-border">
          <span className="font-display text-2xl tracking-[0.05em]">Menu</span>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="h-10 w-10 inline-flex items-center justify-center -mr-2 text-foreground hover:text-flax-gold transition-colors"
          >
            <X className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </div>
        <nav className="px-8 py-10 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <Link
            to="/shop"
            onClick={() => setMobileOpen(false)}
            className="block font-display text-3xl py-3 border-b border-border/60 hover:text-flax-gold transition-colors"
          >
            All Shop
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to="/shop/$category"
              params={{ category: c.slug }}
              onClick={() => setMobileOpen(false)}
              className="block text-base tracking-wide py-3 border-b border-border/40 hover:text-flax-gold transition-colors"
            >
              {c.label}
            </Link>
          ))}
          <div className="pt-8 space-y-4">
            <Link
              to="/bundle-builder"
              onClick={() => setMobileOpen(false)}
              className="block text-sm uppercase tracking-widest hover:text-flax-gold transition-colors"
            >
              Bundle Builder
            </Link>
            <Link
              to="/journal"
              onClick={() => setMobileOpen(false)}
              className="block text-sm uppercase tracking-widest hover:text-flax-gold transition-colors"
            >
              Journal
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="block text-sm uppercase tracking-widest hover:text-flax-gold transition-colors"
            >
              About
            </Link>
            <Link
              to="/care-guide"
              onClick={() => setMobileOpen(false)}
              className="block text-sm uppercase tracking-widest hover:text-flax-gold transition-colors"
            >
              Care Guide
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="block text-sm uppercase tracking-widest hover:text-flax-gold transition-colors"
            >
              Contact
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}