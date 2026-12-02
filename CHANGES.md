# What changed in v6

## Fixed — the money now adds up (Suhaimi spotted the contradiction)
- **Per-situation starting money.** Money used to run continuously across all three situations from the family's starting amount, while the second situation said "you have $30 left" and the third said "you have $100 left" — so the meter (for example $210) contradicted the text. Each situation now starts with its own amount: the family's money for the week in the first, $30 in the second, $100 in the third. The meter is set to that amount at each situation start, and the situation text and the reflection prompts use it dynamically through a `{money}` placeholder. No hard-coded $30 or $100 remains in the game texts. The three situations are separate moments, not one running budget; the README, FACILITATOR.md and the family cards say so, and the cards now label the amount plainly as the family's money for the week.
- **"Unexpected Crisis" reframed.** The repair costs $200 and no one can come until Monday, so that waits — the weekend is only about eating. The $800 new-fridge figure is gone: it was never a decision in the game and the amount is implausible in this context.
- **Credit card now costs debt, not cash.** "Use credit card to buy takeaway" used to take $80 of cash from a family holding $30, which is impossible. It now costs nothing in cash and adds $80 of debt, and debt displays in dollars in the feedback ("Debt +$80") instead of a bare number.
- **Food bank no longer pays you.** "Visit food bank" used to add $5 of money for no reason. Food at a food bank is free, so it now costs nothing and the $30 stays put.
- **"Resource Allocation" effects now follow from the choice.** Buying shoes no longer costs health; paying the electricity bill no longer costs children's wellbeing or health; buying medication no longer costs children's wellbeing; splitting the money no longer costs health or children's wellbeing. Every remaining effect has a cause in the choice. The situation now states the total as well: $305 of needs ($60 + $80 + $45 + $120) against $100, so the shortfall is explicit.
- **"Stay home" now says what it costs.** Staying home with the sick child costs a day's lost pay, and the option text now says so.
- **README corrected.** The introduction used to offer "the fridge or the rent" as a choice; there is no rent decision in the game. It now reads "the credit card or the food bank".

## Changed
- Service worker cache bumped to `scarcity-in-play-v3`, so devices replace their offline copy.

# What changed in v5

## Added
- **Rochor Centre motif, drawn in code.** A stylised row of the four colourful Rochor Centre HDB blocks (red, blue, green, yellow) now opens the welcome screen as an inline SVG hero strip, and the same drawing ships as `assets/rochor.svg` for the README. No photograph is used. A few windows light up gently in sequence; the animation is disabled entirely under `prefers-reduced-motion`.
- **Designed background.** A soft vertical wash behind the whole app (pale paper tones in light mode, deep tones in dark mode) that never competes with the text.
- **References section in the README.** Every citation now has a complete reference with a live link, all verified on 2 December 2026: Mullainathan & Shafir, *Scarcity* (Google Books); Kolb (1984) (Pearson); Deci & Ryan, Self-Determination Theory; Search Institute, 40 Developmental Assets; plus all six Singapore support links with phone numbers. The mindline link renders live (its server refuses automated checks, so it was verified in a browser instead).
- **Support links re-verified (2 December 2026).** SupportGoWhere, both MSF pages, SkillsFuture and SOS all return 200; mindline.sg renders live; the GitHub Pages demo link returns 404 until Pages is enabled on the repo, which is noted in the README.

## Changed
- Service worker cache bumped to `scarcity-in-play-v2` and `assets/rochor.svg` added to the precache list, so the motif works offline after one visit.

# What changed in v4

## Renamed
- **New name: "Scarcity in Play: The Bandwidth Tax Simulation".** "B10" is precise but means nothing outside Singapore policy circles, and "Bandwidth Tax" is the distinctive hook. The new title keeps the hook, nods to Mullainathan & Shafir's *Scarcity*, and sits naturally beside the sibling project "Systems in Play". "B10" is still explained on first use everywhere it appears (B10 = the bottom 10% of households by income in Singapore).

## Fixed
- **Support links:** three of the four MSF links were dead (the MSF site restructured and the old `/assistance/...` paths 404). ComCare now points to SupportGoWhere (the official application portal, verified live); Family Service Centres to MSF's current article page (verified live); ComLink+ to MSF's Committee of Supply 2024 article describing the programme. SkillsFuture was already live. **National Care Hotline 1800-202-6868 could not be confirmed as current** (a COVID-era line; MSF now lists national mindline 1771), so it is replaced by national mindline 1771 (24 hours). ComCare Call 1800-222-0000 and SOS 1-767 verified.
- **Base type is actually 16px now.** v3 claimed 16px but the token still said 14px; fixed.
- **Manual light/dark toggle** in the header, saved on the device. The CSS hooks already existed; there was no way to use them. Light mode is the default.
- **Touch targets:** every button is at least 44px tall (base buttons and small buttons were not).

## Added
- **PWA:** `manifest.webmanifest` + `sw.js`, so the simulation installs and works offline after one visit, like the author's other apps. Favicon and maskable icon included.
- **Logo and banner:** a hand-drawn SVG mark (three bars narrowing, like bandwidth under pressure) and a banner for the README, GitHub and itch.
- **Session summary:** the export now counts decisions made, decisions not made (timer ran out) and reflection prompts answered vs skipped; a "Print session summary" button prints a clean record.
- **Timer announcements:** screen readers hear "10 seconds left" and "Time ran out. No decision was made." The timer itself no longer announces every second.
- **Docs:** README (pitched from the author's MSc in International Social and Public Policy at LSE, without implying LSE endorsement) and FACILITATOR.md (run-of-show, timings, debrief prompts, troubleshooting).

## Left out on purpose
- `design-docs/` is not published (clipped labels and overlapping text, as noted in v3). The Kolb cycle is a live HTML stepper in the page, so nothing is lost.
- No networked multiplayer yet. The "multiplayer" screen is the in-person discussion (four stakeholder perspectives, out loud). A room mode, where players join from their own phones, is a possible next step.

# What changed in v3

## Fixed
- **Images**: the three hosted images (which could expire and show a broken icon plus the alt text
  "Interdisciplinary Framework") are gone. The multiplayer picture now loads from `assets/` (133 KB, was 2.7 MB).
  The Kolb picture is now a live stepper built in HTML. If an image ever fails, it hides instead of showing an error.
- **Decisions applied twice**: buttons were wired up in both the HTML and the JavaScript. Every control is now bound once.
- **Next skipped every other question** and saved blank answers, for the same reason.
- **Decision text was invisible in light mode** (white on a pale tint). Now dark on white, readable in both modes.
- **Stress going up was shown in green.** Effects now use arrows and the words "better"/"worse", not colour alone.
- **Forced 5-second jump** to reflection replaced by a "Continue to reflection" button.
- **Timer running out** used to pick option 1 silently. It now records "No decision made (time ran out)". Edit
  `TIMEOUT_DECISION` at the top of `app.js` to change this.
- Muted text is now at least 4.5:1 contrast; base type is 16px (was 14px); headings follow a proper outline.

## Kolb's cycle (where to edit)
- `KOLB_STAGES` in `app.js`: stage names, cues, sentence starters, keywords, and the original 12 questions
  (kept under "More questions to consider").
- `scenarios[n].kolb` in `app.js`: the four scenario-specific prompts. `{choice}` is replaced with the player's choice.

## Kept, not deleted
`design-docs/` holds the original diagrams and mock-up (network diagram, flow chart, Kolb picture, interface concept).
They are not used by the page. They had clipped labels and overlapping text, so they are best redrawn before reuse.
