/**
 * Animates the stats tiles as they scroll into view: numbers count up,
 * bars grow and the trend line draws itself. Called by stats.js.
 */

function countUp(node, duration = 1000) {
  const target = Number(node.textContent);
  if (!Number.isFinite(target)) return;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1);
    node.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(step);
  };
  node.textContent = "0";
  requestAnimationFrame(step);
}

function animateStats(container) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        target.classList.add("animate");
        target.querySelectorAll(".stat-value, .bar-value").forEach((n) => countUp(n));
      });
    },
    { threshold: 0.15 }
  );

  container.querySelectorAll(".stat-tile").forEach((tile) => {
    tile.querySelector(".trend-line")?.setAttribute("pathLength", "1");
    tile.classList.add("will-animate");
    observer.observe(tile);
  });
}
