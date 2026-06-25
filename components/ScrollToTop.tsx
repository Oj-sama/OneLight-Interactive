"use client";

import { useEffect } from "react";

/**
 * Opens the page at the top instead of a position the browser restored from a
 * previous scroll / reload. Intentional in-page anchor links
 * (e.g. /privacy-policy#rights) are respected and left untouched.
 */
export default function ScrollToTop() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  return null;
}
