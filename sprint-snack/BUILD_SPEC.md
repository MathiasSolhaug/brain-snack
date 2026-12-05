# Sprint Snack: build spec

You are building the app in this folder, which is an existing Vite + React 19 starter (`npm run dev | build | lint | preview`).
Work only inside this folder. Do not commit or push. Leave all changes uncommitted.

## 0. Read the design first (do not skip)
- `design-ref/` holds screen captures (2940×1912, Retina) of the Figma file "App Utvikling", open in Brave:
  `00-overview.png` is the whole canvas fitted to the screen. `frame-01…12.png` were taken while stepping through the frames with Figma's "next frame" key (N). Some may be duplicates, or they may wrap around.
- Open **every** PNG with your Read tool and look at it. Ignore the Figma interface (toolbars, layer panel, properties panel). Only the frames on the canvas are the design.
- When a frame is too small to read, crop it and zoom in with `sips` into `design-ref/crops/` and look at the crop. For example: `sips -c <h> <w> --cropOffset <y> <x> in.png --out design-ref/crops/x.png`.
- Then write `design-ref/DESIGN_NOTES.md` with:
  - each screen (its name, purpose, and the captures it comes from)
  - the navigation flow between screens
  - colour tokens (hex estimates), font family, type scale, spacing, corner radii and shadows
  - the reusable components (buttons, cards, nav bar, progress bars, chips …)
  - the language of the UI text
- **Stop condition:** if the captures show a login wall, an empty canvas or an error page instead of a design, do not make up a design. Stop and report exactly what you saw.

## 1. Product
**Sprint Snack** is a micro-learning app for school curriculum (Norwegian school, LK20). Pupils clear short "snacks" of 1–3 minutes on the go (on the bus, in a queue), using their phone with one hand.
- Use the language the design uses. If the design is in Norwegian, write all UI text and content in Norwegian bokmål and set `<html lang="nb">`.
- The design comes first. Use the patterns below only where the design is silent. They come from similar apps:
  - Duolingo: daily goal, streak, XP, a path or units per subject, and an instant-feedback bar after each answer.
  - Brilliant: bite-sized interactive steps, with one idea per screen.
  - Quizlet: flashcards with flip, plus "I knew it" / "Practise again".
  - Kahoot: bright, fun feedback.
- Core loop: Home (greeting, streak, daily goal, "continue" card, subjects) → Subject/topic → Snack session (about 5 tasks, a progress bar and a quit button) → Result (score, XP, streak and a "next snack" button). Add a Profile/Progress screen if the design has one or implies one.
- Task types, data-driven: multiple choice, true/false, fill-in (with tolerant matching), flashcard flip, and ordering (with buttons to move items up and down, not drag-only). Each task gets an explanation after it is answered.
- Content: real, correct curriculum content for at least 4 subjects (e.g. Matematikk, Norsk, Engelsk, Naturfag, Samfunnsfag). Each subject gets 2–3 topics, and each topic gets 6–10 tasks. Put it in `src/data/`, one file per subject. Check every answer key.

## 2. Architecture
- Keep the existing Vite/React setup. The only dependency you may add is `react-router-dom`, for routes. Add no UI kits or CSS frameworks. Use plain CSS with custom properties: tokens go in `src/styles/tokens.css`, and each component gets its own CSS file.
- Layout: `src/pages/` (one file per screen), `src/components/`, `src/data/`, `src/state/`, `src/styles/`. Do not use barrel `index.js` re-exports.
- State: React context with `useReducer`. Persist progress (XP, streak with dates, daily goal, completed snacks, per-topic mastery) to `localStorage` under a **versioned** key, with a lazy initial state and a safe parse.
- Load the pages lazily with `React.lazy` and `Suspense`.
- Remove all the Vite boilerplate: the counter, the logos, `App.css` demo styles and the `public/vite.svg` reference.
- Make it mobile-first. On wider screens, centre the app in a phone-width column (about 430 px) on a calm backdrop. Use safe-area insets, and put the bottom nav in the thumb zone if the design has a nav bar.

## 3. Quality bar (from our Web Quality Checklist and React Performance Rules)
- Accessibility (WCAG 2.2 AA):
  - semantic elements and one `h1` per screen
  - visible `:focus-visible` styles
  - touch targets of at least 44 px
  - labelled inputs
  - answer feedback announced through `aria-live`
  - colour never the only signal (add an icon or text)
  - contrast ≥ 4.5:1
  - `prefers-reduced-motion` respected
  - every task can be done with the keyboard
- React:
  - derive state during render, not in effects
  - keep event logic in handlers
  - never define components inside components
  - use functional `setState`
  - use ternaries, not `&&`, for conditional rendering
  - no `console` errors and no React key warnings
- `index.html`: a real `<title>`, a meta description, `theme-color` (from the design), a viewport with `viewport-fit=cover`, and a simple SVG favicon in the app's style.
- Budget: JS under 300 KB gzipped in total.

## 4. Verify (run all of these and report the real output)
1. `npm install`
2. `npm run lint`: 0 errors.
3. `npm run build`: it must pass. Report the chunk sizes.
4. `npm run preview -- --port 4173 &`, then `curl -sI http://localhost:4173/` to check for 200.
5. Take headless screenshots of the running app at 390×844 with Brave:
   `"/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" --headless=new --hide-scrollbars --window-size=390,844 --screenshot=design-ref/build-shots/home.png http://localhost:4173/`
   Do this for Home, a Subject page and a Session page (direct URLs). Open each screenshot and compare it side by side with the matching design capture. Fix clear mismatches in colour, spacing, type and layout, then shoot again.
6. Stop the preview server.
7. Add `design-ref/*.png`, `design-ref/crops/` and `design-ref/build-shots/` to `.gitignore`. Keep `DESIGN_NOTES.md` and this spec tracked.

## 5. Final report
Report:
- each screen built, and the design frame it maps to
- each assumption or deviation from the design, and why
- the dependencies added
- the verification commands and their results
- what was **not** tested
