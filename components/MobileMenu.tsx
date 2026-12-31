"use client";

import type { ReactNode } from "react";

// The site header persists across Next.js navigations. Close its disclosure
// when a visitor follows a link, including a link to the current page.
export default function MobileMenu({ children }: { children: ReactNode }) {
  return (
    <details
      className="relative lg:hidden"
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      {children}
    </details>
  );
}
