import { type ReactNode, useState, useEffect } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCartSync } from "@/hooks/useCartSync";
import { useLocation } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";

export function SiteLayout({ children }: { children: ReactNode }) {
  useCartSync();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AnnouncementBar />
      <Header />
      <main className={`flex-1 ${!isHome ? "pt-16 lg:pt-20" : ""}`}>{children}</main>
      <Footer />

      {/* Floating Scroll-to-Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 h-10 w-10 sm:h-12 sm:w-12 rounded-full border border-border bg-background/85 backdrop-blur-xs text-foreground hover:text-flax-gold hover:border-flax-gold shadow-md flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 ${
          showScrollTop ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-75 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.5} />
      </button>
    </div>
  );
}