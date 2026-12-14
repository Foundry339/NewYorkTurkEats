/**
 * Scrolling strip of the most recent visits on the directory page.
 * Called by app.js once the restaurant list has loaded.
 */

const STRIP_COUNT = 15;

function renderStrip(restaurants) {
  const strip = document.getElementById("photo-strip");
  if (!strip) return;

  const recent = restaurants
    .filter((r) => r.videoId && r.dateVisited)
    .sort((a, b) => new Date(b.dateVisited) - new Date(a.dateVisited))
    .slice(0, STRIP_COUNT);

  // Too few photos would leave a visible hole in the loop.
  if (recent.length < 10) return;

  const itemHtml = (r, isCopy) => `
    <a class="strip-item" href="restaurant.html?slug=${encodeURIComponent(r.slug)}" style="background:${posterGradient(r.slug)}"${isCopy ? ' aria-hidden="true" tabindex="-1"' : ""}>
      <img src="https://img.youtube.com/vi/${r.videoId}/hqdefault.jpg" alt="" onerror="this.remove()" />
      <span class="strip-name">${escapeHtml(r.name)}</span>
    </a>
  `;

  // The list is rendered twice so the scroll can loop seamlessly.
  strip.innerHTML = `<div class="strip-track">${recent.map((r) => itemHtml(r, false)).join("")}${recent.map((r) => itemHtml(r, true)).join("")}</div>`;
  strip.hidden = false;

  // Tabbing to an off-screen item scrolls the container; undo that on exit.
  strip.addEventListener("focusout", () => (strip.scrollLeft = 0));
}
