import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { IntroLoader } from "@/components/layout/IntroLoader";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Zoie & Emma — Linen for a Quieter Home" },
      { name: "description", content: "Premium linen cushion covers, napkins, tea towels and table linen — minimal, earthy, made slowly in small batches." },
      { name: "author", content: "Zoie & Emma" },
      { property: "og:title", content: "Zoie & Emma — Linen for a Quieter Home" },
      { property: "og:description", content: "Premium linen for cushion covers, napkins, tea towels and table linen." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Blocking script: applies saved theme before first paint to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('zoie_emma_theme');
                  if (t === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else if (!t && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    document.documentElement.classList.add('dark');
                    localStorage.setItem('zoie_emma_theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    // Check if the user has already seen the loader in this tab session
    const hasSeen = sessionStorage.getItem("zoie_emma_has_seen_loader");
    
    // Check for query param to force reset/show loader
    const urlParams = new URLSearchParams(window.location.search);
    const forceShow = urlParams.get("reset_loader") === "true";

    if (!hasSeen || forceShow) {
      setShowLoader(true);
      // Prevent scrolling during loader
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
    }
  }, []);

  const handleLoaderComplete = () => {
    sessionStorage.setItem("zoie_emma_has_seen_loader", "true");
    setShowLoader(false);
    // Restore scrolling
    document.body.style.overflow = "";
    document.body.style.height = "";
    
    // Clean up query param if it was set
    const url = new URL(window.location.href);
    if (url.searchParams.has("reset_loader")) {
      url.searchParams.delete("reset_loader");
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      {showLoader && <IntroLoader onComplete={handleLoaderComplete} />}
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster position="top-center" />
    </QueryClientProvider>
  );
}
