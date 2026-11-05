import { generateClipPath } from "@lisse/core";

// Keep the CSS border radius as the no-JavaScript fallback and source of truth
// for the desktop and mobile radii.
const elements = document.querySelectorAll<HTMLElement>(
  ".lander-card, .button-card, #info-inner, #projects-inner, #curated-inner",
);

const observer = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    const element = target as HTMLElement;
    const { width, height } = element.getBoundingClientRect();
    if (!width || !height) continue;
    const radius = Number.parseFloat(getComputedStyle(element).borderTopLeftRadius);
    if (!Number.isFinite(radius)) continue;
    element.style.clipPath = generateClipPath(width, height, { radius, smoothing: 0.6 });
  }
});

elements.forEach((element) => observer.observe(element));
