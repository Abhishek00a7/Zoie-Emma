import { useEffect, useState } from "react";

export function IntroLoader({ onComplete }: { onComplete: () => void }) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Start exit animation after 2.4 seconds
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 2400);

    // Call onComplete after exit animation finishes (3.2 seconds total)
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3200);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-charcoal text-alabaster select-none transition-all duration-[800ms] ${
        isExiting ? "animate-loader-exit" : ""
      }`}
    >
      <div className="text-center px-6 max-w-lg w-full flex flex-col items-center justify-center">
        {/* Brand Logo with cinematic zoom and blur reveal */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.25em] text-alabaster animate-logo-intro leading-none">
          Zoie & Emma
        </h1>
        
        {/* Subtitle with premium delayed fade-in */}
        <p className="eyebrow mt-4 text-alabaster/60 tracking-[0.25em] text-xs sm:text-sm animate-fade-in-up">
          Linen for a Quieter Home
        </p>
        
        {/* Cinematic Netflix-style thin loader bar */}
        <div className="mt-12 h-[2px] w-40 sm:w-48 bg-alabaster/10 overflow-hidden relative">
          <div className="absolute h-full bg-alabaster/80 left-0 top-0 w-0 animate-progress-bar" />
        </div>
      </div>
    </div>
  );
}
