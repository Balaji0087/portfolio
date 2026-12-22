import { useEffect } from "react";

// Reveal on scroll (staggered) for every .reveal element on the page
export default function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach((el) => {
      const siblings = [...el.parentElement.children].filter((n) => n.classList.contains("reveal"));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el) * 90, 450)}ms`;
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);
}
