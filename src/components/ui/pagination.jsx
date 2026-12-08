import * as React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

export function Pagination({ className = "", ...props }) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={`mx-auto flex w-full justify-center ${className}`}
      {...props}
    />
  );
}

export const PaginationContent = React.forwardRef(({ className = "", ...props }, ref) => (
  <ul ref={ref} className={`flex flex-row items-center gap-1 ${className}`} {...props} />
));
PaginationContent.displayName = "PaginationContent";

export const PaginationItem = React.forwardRef(({ className = "", ...props }, ref) => (
  <li ref={ref} className={className} {...props} />
));
PaginationItem.displayName = "PaginationItem";

export function PaginationLink({ className = "", isActive = false, ...props }) {
  return (
    <button
      type="button"
      aria-current={isActive ? "page" : undefined}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        isActive
          ? "border border-border bg-card text-foreground shadow-sm"
          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      } ${className}`}
      {...props}
    />
  );
}

export function PaginationPrevious({ className = "", ...props }) {
  return (
    <button
      type="button"
      aria-label="Go to previous page"
      className={`inline-flex h-9 items-center justify-center gap-1 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
      {...props}
    >
      <ChevronLeft className="h-4 w-4" />
      <span className="hidden sm:inline">Previous</span>
    </button>
  );
}

export function PaginationNext({ className = "", ...props }) {
  return (
    <button
      type="button"
      aria-label="Go to next page"
      className={`inline-flex h-9 items-center justify-center gap-1 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
      {...props}
    >
      <span className="hidden sm:inline">Next</span>
      <ChevronRight className="h-4 w-4" />
    </button>
  );
}

export function PaginationEllipsis({ className = "", ...props }) {
  return (
    <span aria-hidden className={`flex h-9 w-9 items-center justify-center text-muted-foreground ${className}`} {...props}>
      <MoreHorizontal className="h-4 w-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
}
