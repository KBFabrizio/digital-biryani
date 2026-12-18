# Experiments

One long scrolling page of design studies, stacked one below the next. Each study fills the window and has its own anchor, so a link such as `/#dither-veil` opens on that study. The address bar's anchor follows the study on screen, so a URL copied from the address bar opens where the viewer was.

The page is built with Vite and TypeScript and has no UI framework. Vercel detects the Vite setup, so it runs `npm run build` and serves `dist/` with no extra configuration.

## Experiments on the page

- **Fixed figure scroll** (`#fixed-figure`) is a 16:9 article frame. The posted date, the share buttons, the photo and the photo's caption stay fixed while the article text scrolls past them, and lines beside the photo and caption are indented. When the text reaches its start or end, the photo, caption, date and share buttons scroll out of the frame with it, onto an empty frame that reads "BEGIN" or "END." Mouse-wheel and trackpad scrolling eases smoothly, the text fades at the top and bottom edges of the frame, and once the text reaches BEGIN or END the wheel scrolls the page instead. The approved prototype and its brief are in `fixed-figure-polished/`.
- **Dither Veil** (`#dither-veil`) shows the laptop photo in full color, and the pointer dithers it into colored dots with Atkinson error diffusion wherever it moves. The frame spans the middle 8 columns of a 12-column grid across the study's width, which leaves room to move the pointer off it. The effect is a framework-free port of the React Bits Dither Veil component, and its settings are in `SETTINGS` in `src/experiments/dither-veil/index.ts`, copied from the playground's preset "01". The playground in `dither-veil-playground/` tests every setting, and its Copy snippet lists props that can go straight into `SETTINGS`.

## Adding an experiment

1. Put the experiment's code and assets in a new folder under `src/experiments/`, with an `index.ts` that exports a mount function.
2. Add a `<section class="experiment" id="your-anchor" aria-label="Experiment name">` below the last study in `index.html`, and give its frame the `frame` class so it keeps the 16:9 size of the others.
3. Call the mount function from `src/main.ts`.

## Commands

- `npm install` installs the dependencies.
- `npm run dev` starts the development server.
- `npm run build` type-checks the code and writes a static build to `dist/`.
- `npm run preview` serves the build from `dist/`.
- `npm test` runs the unit tests.

## How the fixed figure scroll works

- Every size is in reference pixels from a 2290px-wide layout. The `--u` custom property in `src/styles.css` is one reference pixel, which is the frame width divided by 2290.
- The text column holds two floats. `src/figure-wrap.ts` sets the spacer float's height on every scroll frame so the band float lines up with the photo, and the browser wraps the text around the band.
- `src/figure-wrap.ts` also moves the photo, caption, date and share buttons with one shared `translateY` once the last line rises above the caption or the first line drops below its opening position.
- One empty frame of room sits above the first line and one below the last line. `src/main.ts` opens the page scrolled past the top room, and on resize it scales the scroll position with the frame width so the reader stays at the same spot in the text.
- `src/smooth-scroll.ts` handles eased scrolling for the article text. The wheel handler moves a target scroll position, and a critically damped spring moves the real scroll position toward it. Wheel events less than 40ms apart use a spring frequency of 26, and separate wheel clicks use 9. Scrollbar drags, arrow keys and touch scrolling stay native, and viewers who've turned on reduced motion get standard scrolling.
- With `handOffAtEnds` on, the wheel scrolls the page once the article text sits at BEGIN or END and the spring has stopped. The scroller's `overscroll-behavior-y` is `auto` so that touch scrolling also carries on to the page.
- `src/sections.ts` keeps the address bar's anchor in step with the study that's at least 60% on screen. A bare URL stays bare while the viewer is on the first study.
- `src/experiments/dither-veil/dither-veil.js` is the same file as `dither-veil-playground/dither-veil.js` except for where it loads ogl from, so a change to the effect belongs in both copies.
- `src/share.ts` runs the share buttons. "Copy link" copies the page URL, "Share by email" opens an email draft, and "Save article" dispatches an `article:save` event that the host site needs to handle.

## Open items

- The fixed figure scroll's photo is a placeholder meme with profanity in its caption bar, and the caption under it still describes a concert. Both need a real photo, real copy and a real credit before coworkers see the live site.
- The "Save article" button only dispatches an `article:save` event, and the host site needs to store the saved state.
