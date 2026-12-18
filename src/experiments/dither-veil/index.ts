// The Dither Veil experiment: the laptop photo in full color, which the pointer dithers into
// colored dots wherever it moves.
import { createDitherVeil, type DitherVeilSettings } from "./dither-veil.js";
import laptop from "./laptop.webp";

/**
 * Settings for the live module, from the playground's preset "01". Any prop from the
 * playground's Copy snippet can go here, and anything left out keeps the React Bits default.
 * fit is "cover" so that no sliver of ink shows where the photo's ratio differs from 16:9.
 */
export const SETTINGS: Partial<DitherVeilSettings> = {
  fit: "cover",
  pattern: "atkinson",
  levels: 6,
  palette: "rgb",
  contrast: 0.95,
  brightness: 0.02,
  revealRadius: 130,
  linger: 0.6,
  reverse: true,
  clickBurst: false,
};

/** Draws the effect into the container. The container keeps its fallback photo if WebGL can't start. */
export function mountDitherVeil(container: HTMLElement) {
  try {
    const veil = createDitherVeil(container, { src: laptop, ...SETTINGS });
    container.querySelector(".veil-fallback")?.remove();
    return veil;
  } catch (error) {
    console.error("The Dither Veil experiment couldn't start WebGL, so it shows the plain photo.", error);
    return null;
  }
}
