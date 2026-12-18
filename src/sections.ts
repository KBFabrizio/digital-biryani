// Keeps the address bar's #anchor and the nav's current link in step with the experiment
// on screen, so a copied URL opens on the experiment the viewer was looking at.

/** A section counts as on screen once this share of it is visible. */
export const VISIBLE_SHARE = 0.6;

/** Returns the hash to show for the section on screen, or null to leave the address bar alone. */
export function hashFor(id: string, currentHash: string, firstId: string): string | null {
  const next = `#${id}`;
  if (next === currentHash) return null;
  // A bare URL stays bare while the viewer is still on the first experiment.
  if (!currentHash && id === firstId) return null;
  return next;
}

export function initSections(sections: HTMLElement[], nav: HTMLElement) {
  const firstId = sections[0]?.id ?? "";

  const markCurrent = (id: string) => {
    nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']").forEach((link) => {
      if (link.hash === `#${id}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.id;
        markCurrent(id);
        const hash = hashFor(id, location.hash, firstId);
        // replaceState changes the URL without adding a history entry for every scroll.
        if (hash) history.replaceState(null, "", hash);
      }
    },
    { threshold: VISIBLE_SHARE },
  );

  sections.forEach((section) => observer.observe(section));
  markCurrent(location.hash.slice(1) || firstId);
  return observer;
}
