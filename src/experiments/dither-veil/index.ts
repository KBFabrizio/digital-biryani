// The Dither Veil experiment: the laptop photo, dithered into ink and paper dots, with the
// full-color photo showing through around the pointer.
import { createDitherVeil, type DitherVeilSettings } from "./dither-veil.js";
import laptop from "./laptop.webp";

/**
 * Settings for the live module. Any prop from the playground's Copy snippet can go here,
 * and anything left out keeps the React Bits default.
 */
export const SETTINGS: Partial<DitherVeilSettings> = {
  fit: "cover",
  idleFade: true,
  idleDelay: 800,
  idleFadeTime: 0.3,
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
