"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    // small delay so freshly-navigated DOM is in place
    const t = setTimeout(() => {
      const reveals = document.querySelectorAll(".reveal:not(.in)");
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("in");
                io.unobserve(e.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        reveals.forEach((el) => io.observe(el));
      } else {
        reveals.forEach((el) => el.classList.add("in"));
      }

      // Animated counters
      const counters = document.querySelectorAll("[data-count]:not([data-done])");
      if (counters.length && "IntersectionObserver" in window) {
        const cio = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (!e.isIntersecting) return;
              const el = e.target;
              el.setAttribute("data-done", "1");
              const target = parseInt(el.getAttribute("data-count"), 10);
              const suffix = el.getAttribute("data-suffix") || "";
              const dur = 1600;
              let start = null;
              const step = (ts) => {
                if (!start) start = ts;
                const p = Math.min((ts - start) / dur, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = Math.floor(eased * target) + suffix;
                if (p < 1) requestAnimationFrame(step);
              };
              requestAnimationFrame(step);
              cio.unobserve(el);
            });
          },
          { threshold: 0.5 }
        );
        counters.forEach((el) => cio.observe(el));
      }
    }, 60);

    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}
