// Observe each mounted element once without re-rendering its grid on scroll.
let observer: IntersectionObserver | undefined;
export function reveal(element: HTMLElement | null) {
  if (
    !element ||
    !window.IntersectionObserver ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.setAttribute("data-revealed", "");
    }
  });
  observer.observe(element);
  return () => observer.unobserve(element);
}
