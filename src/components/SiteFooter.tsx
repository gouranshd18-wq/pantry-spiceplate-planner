import { Link } from "@tanstack/react-router";

import { LeafMark } from "@/components/SiteHeader";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <LeafMark className="size-7" />
          <div>
            <p className="font-display text-base font-semibold">FitIndia</p>
            <p className="text-sm text-muted-foreground">Eat well with what is already at home.</p>
          </div>
        </div>
        <nav className="flex gap-5 text-sm text-muted-foreground" aria-label="Footer">
          <Link to="/planner" className="hover:text-foreground">
            Diet planner
          </Link>
          <Link to="/plans" className="hover:text-foreground">
            Plans
          </Link>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-8 text-xs text-muted-foreground sm:px-6">
        Nutrition values are approximate, per serving, and are not medical advice.
      </p>
    </footer>
  );
}
