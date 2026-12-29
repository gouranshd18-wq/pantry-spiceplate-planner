import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function LeafMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" className="fill-primary" />
      <path
        d="M46 16c-16 0-28 8-28 22 0 3 1 6 2 8 4-12 12-19 22-23-8 6-14 13-17 24 2 1 4 1 6 1 12 0 17-12 15-32z"
        className="fill-primary-foreground"
      />
    </svg>
  );
}

const linkClass =
  "rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
const activeClass = "bg-secondary text-secondary-foreground";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <LeafMark className="size-8" />
          <span className="font-display text-xl font-semibold tracking-tight">FitIndia</span>
        </Link>
        <nav className="flex items-center gap-1" aria-label="Main">
          <Link
            to="/"
            className={`${linkClass} hidden sm:inline-flex`}
            activeProps={{ className: activeClass }}
            activeOptions={{ exact: true }}
          >
            Home
          </Link>
          <Link to="/planner" className={linkClass} activeProps={{ className: activeClass }}>
            Diet planner
          </Link>
          <Link to="/plans" className={linkClass} activeProps={{ className: activeClass }}>
            Plans
          </Link>
          <Button asChild size="sm" className="ml-2 hidden rounded-full px-4 md:inline-flex">
            <Link to="/planner">Start planning</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
