# Design notes: "App Utvikling" (Figma) → Sprint Snack

> **How these notes were made (read this first).** This session's agent could not view images directly.
> The captures were read with macOS Vision OCR (`design-ref/tools/ocr.swift`, which gives text plus pixel boxes),
> a frame-boundary scan (`tools/frames.py`) and a pixel colour histogram (`tools/colors.py`).
> Text, layout order and colours are therefore **measured**. Radii, shadows, icon shapes and exact font are **estimated**.
> A person should check them against Figma.
>
> Stop condition checked: the captures show a real Figma design canvas (file "App Utvikling", Page 1) with app frames.
> There is no login wall, empty canvas or error page.

## Frames on the canvas (layer names from the Layers panel)
| Layer | Kind | Captures |
|---|---|---|
| Mac • Hjem | desktop (sidebar nav) | frame-01, frame-12 |
| Mac • Planlegg og øv | desktop | frame-02 |
| Mac • Fremgang | desktop | frame-03 |
| Hjem • Lær litt | mobile | 00-overview, frame-04 (left) |
| Planlegg en økt | mobile | frame-04 (right), frame-05 |
| Øv • Prosentregning | mobile | frame-05 (right), frame-06 |
| Mine økter | mobile | frame-06, frame-07 |
| Fremgang | mobile | frame-07, frame-08 |
| Økt fullført | mobile | frame-08, frame-09 |
| Bunnfelt (bottom bar component) | component | frame-11 |
| App icon | asset | frame-09 |

frame-10 had no readable canvas text. It is probably the App icon or empty space.

The wordmark in the frames reads **"BrainSnack"**. The product name in BUILD_SPEC is **Sprint Snack**, and the build uses Sprint Snack (see Deviations).

## Language
All UI text is **Norwegian bokmål** (some æ/ø/å were misread by OCR, e.g. "okt" = "økt"). `<html lang="nb">`.

## Screens (mobile) and their content, top to bottom
1. **Hjem**: wordmark, streak chip "🔥 4 dager på rad". A hero card with the eyebrow "NESTE ØKT · I dag · 17:00", the title "Matematikk", the meta line "Prosent og brøk • 15 min • 1 oppgave" and a primary button "Start økten". A week block "DENNE UKEN · 23.–29. NOVEMBER" showing "45 minutter", "3 økter fullført" and "3 av 4 ukens mål". "Hva vil du lære?" with an "Alle fag" filter and subject tiles (Matematikk ÷, Engelsk Aa). A "Lær litt" item ("Prosent på 4 minutter", "Video • Khan Academy"). "Resten av uken": a list of date badges (TOR 26 / TIR 24) with subject, topic, minutes and time. A secondary button "Planlegg en ny økt".
2. **Planlegg en økt**: back link "‹ Hjem", eyebrow "PLANLEGG OG ØV", title. "Når vil du lære?" with a month label "November 2026" and a row of day numbers 23–29. Fields "Klokkeslett" (17:00) and "Hvor lenge?" (15 minutter), "Fag" (Matematikk). "Hva vil du øve på?" with two options, "Fra nettet" and "Egen oppgave". A switch row "Minn meg på økten / Varsling kl. 17:00". A primary button "Lagre økten".
3. **Øv • Prosentregning** (session): header "Økten din", timer text "12:48 igjen av 15 min", counter "1 av 1". Eyebrow "MATEMATIKK • PROSENT". The question "En jakke koster 800 kr. Du får 25 % rabatt. Hva blir den nye prisen?" with a small caps label (≈ "VELG ETT SVAR"). Answer options 200 kr / 600 kr / 775 kr, where the chosen one is tagged "Valgt". A primary button "Sjekk svaret".
4. **Mine økter**: eyebrow "DIN LÆRINGSPLAN", a confirmation "✓ Økten er lagret. Vi minner deg på den.", and a card "NESTE ØKT • I DAG KL. 17:00 / Prosentregning / Matematikk • 15 min • 1 oppgave / Se økten". Buttons "Planlegg en ny økt" and "Til hjem".
5. **Økt fullført**: eyebrow "ØKT FULLFØRT", title "Resultat". "Oppsummering" with two stats: "15 min / varighet" and "1 av 1 / riktig svar". An explanation card: "Riktig svar: 600 kr", "25 % av 800 kr er 200 kr.", "800 − 200 = 600 kr.", tag "Prosentregning • Matematikk". A streak row "4 dager på rad", and "NESTE ØKT / Ord og uttrykk / I morgen kl. 17:00 • Engelsk • 10 min".
6. **Fremgang**: eyebrow "DIN FREMGANG", title. "DENNE UKEN · 23.–29. NOVEMBER" with 45 minutter, 3 økter fullført, 3 av 4 ukens mål. "4 dager på rad" and "Siste 7 dager" (a 7-day strip). "Dette har du øvd på": Matematikk "2 økter · 30 minutter", Engelsk "1 økt · 15 minutter".
7. **Bunnfelt** (bottom nav): Hjem · Planlegg · Fremgang · Profil. Profil has no frame of its own (it is implied).

Desktop frames ("Mac • …") show the same content with a left sidebar (wordmark, Hjem, Planlegg og øv, Fremgang, Profil) and two content columns.

## Navigation flow
```
Hjem ──Start økten──▶ Øv (økt) ──Sjekk svaret … ──▶ Økt fullført ──▶ Neste økt / Hjem
Hjem ──Planlegg en ny økt──▶ Planlegg en økt ──Lagre økten──▶ Mine økter ──Se økten──▶ Øv
Mine økter ──Til hjem──▶ Hjem
Bunnfelt: Hjem | Planlegg | Fremgang | Profil (on all main screens)
```

## Colour tokens (measured from pixel histograms, frames 04/08)
| Token | Hex | Share / use |
|---|---|---|
| `--c-bg` | `#F6F6F0` | warm off-white page background |
| `--c-surface` | `#FCFCFC` | cards and sheets |
| `--c-ink` | `#183C30` | deep green: headings, primary button fill, nav |
| `--c-accent` | `#D2F072` | lime: hero card, selected state, highlights (≈15 % of mobile frames) |
| `--c-soft` | `#E4EAD8` | pale sage: chips, borders, inactive bars |
| `--c-lilac` | `#E4E4F6` | pale lavender: second subject tile / alt card |
| `--c-muted` | `#667266` | secondary text (≈ 5:1 on bg) |
| `--c-line` | `#D2D8D2` | hairlines |
| Figma bg | `#1E1E1E` | canvas, not part of the design |

The `#0C8AE4` blue that showed up is Figma's selection outline, not a design colour.

## Type (estimated)
- Font: a geometric/grotesk sans, most likely **Inter** (Figma default). Build: `Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` with no web-font download.
- Scale from OCR box heights at frame zoom: display title ≈ 30–32 px bold ("Planlegg en økt", "Resultat"); card title ≈ 24 px bold ("Matematikk", "Prosentregning"); body ≈ 15–16 px; eyebrow ≈ 11–12 px uppercase, letter-spaced, semibold; nav label ≈ 11–12 px.

## Spacing, radii, shadows (estimated)
- Screen padding 20 px. Section gap 24–28 px. Card padding 16–20 px. Grid of 8.
- Radii: cards 20 px, buttons pill (999 px) or 16 px, chips 999 px, date pills 14 px.
- Shadows: flat design with very soft or no shadows. Separation comes from tone (`#FCFCFC` on `#F6F6F0`) and 1 px sage borders.

## Components
Eyebrow label · Display title · Hero card (lime) · Primary button (deep green, lime/white text) · Secondary button (outlined/sage) · Stat block (big number + small caption) · Streak chip · Subject tile (icon + name) · Date-badge list row · Day picker pills · Choice chips · Switch row · Answer option (selectable card with a "Valgt" tag) · Explanation card · 7-day strip · Bottom nav (4 items, icon + label).

## Deviations in the build (and why)
- Name "Sprint Snack" instead of "BrainSnack": BUILD_SPEC names the product.
- Mobile layout only, centred in a 430 px column on wide screens. BUILD_SPEC asks for this, so the desktop sidebar frames are not reproduced.
- "Fra nettet" becomes "Ferdige snacks". The app ships its own curriculum content and fetches nothing from the web.
- "Lær litt" (an external video, Khan Academy) is left out. There is no network content.
- Subject pages, flashcards, ordering, true/false and fill-in tasks, XP and the daily goal are not in the design. They were added from BUILD_SPEC §1 in the same visual language.
- The design shows demo numbers (4 dager på rad, 45 minutter). The build starts from zero and counts real progress.
