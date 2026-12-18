// Keeps the address bar's #anchor in step with the study on screen, so a copied URL
// opens on the study the viewer was looking at.

/** A section counts as on screen once this share of it is visible. */
export const VISIBLE_SHARE = 0.6;

/** Returns the hash to show for the section on screen, or null to leave the address bar alone. */
export function hashFor(id: string, currentHash: string, firstId: string): string | null {
  const next = `#${id}`;
  if (next === currentHash) return null;
  // A bare URL stays bare while the viewer is still on the first study.
  if (!currentHash && id === firstId) return null;
  return next;
}

export function initSections(sections: HTMLElement[]) {
  const firstId = sections[0]?.id ?? "";

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const hash = hashFor(entry.target.id, location.hash, firstId);
        // replaceState changes the URL without adding a history entry for every scroll.
        if (hash) history.replaceState(null, "", hash);
      }
    },
    { threshold: VISIBLE_SHARE },
  );

  sections.forEach((section) => observer.observe(section));
  return observer;
}
