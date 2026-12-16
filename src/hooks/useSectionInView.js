"use client";

import { useState, useEffect, useRef } from "react";

export default function useSectionInView({
  threshold = 0.1,
  rootMargin = "100px",
  initialInView = false,
} = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(initialInView);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const fallbackTimer = setTimeout(() => setIsInView(true), 0);
      return () => clearTimeout(fallbackTimer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, isInView };
}
