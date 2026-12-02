# What changed in v8

## Added — the end now shows where the family ended up (Suhaimi asked for it)
- **"Where you ended up" at the top of the end screen.** The summary used to list decisions and reflections only, so a player finished without seeing the money. It now opens with the totals: what the family started with, cash left, debt owed, cash spent, and final stress and energy. Cash left is green when something was kept back, amber when it was all spent but no debt was taken on, and red when the family ended in debt; debt is green at $0 and red when owed. The same totals are in the downloaded, printed and emailed report, so the record a facilitator keeps matches what the player saw.

## Changed — money now shows green, amber or red (Suhaimi asked for it)
- **The money line after each decision is coloured by what happened.** Green when the family's money improves, amber when the choice neither helps nor harms it, red when it worsens (cash spent or debt taken on). The same colours apply to each decision's money line on the end screen. Cash can only fall in this game, so green is the rule for a future option that pays the family back.
- **A free choice now says so.** A choice that costs nothing used to show no Money row at all, which read as if money had not been considered. Money now always gets a row: "$0, no change" in amber. Debt still only appears when it moves.

## Changed — "Multiplayer Discussions" is now "Group Discussion" (Suhaimi asked for it)
- **The name no longer sounds like an online game.** "Multiplayer" made it sound as if players join over a network and a server captures what they say. The screen is an in-person discussion around one device: four stakeholder perspectives, talked through out loud. The button now says "Discuss together as a group", the screen is titled "Group Discussion", and a line under the title says so plainly: this is a face-to-face discussion around one screen, not an online game, and nothing said is recorded or sent to a server. The picture was renamed to match, and the service worker cache is bumped to `scarcity-in-play-v5` so devices replace their offline copy. Nothing about the content changed. The export already said "Your answers stay on this device. Nothing is sent anywhere unless you choose to email it." — that line stays, and the footer says the same.

# What changed in v7

## Changed — the money is now one live budget (Suhaimi asked for it)
- **One continuous budget, live balance everywhere.** v6 gave each situation its own starting amount ($30, $100) so the meter matched the text; Suhaimi asked for the opposite — the scenarios should use the player's actual context. Money now runs continuously from the family's starting amount ($200 / $250 / $300) across all five situations, and `{money}` in every situation and reflection prompt is the live balance at that moment. No hard-coded $30 or $100 remains anywhere.
- **One debt rule, stated in the game.** On the welcome screen and the family screen: "If a choice costs more than the cash you have, the rest goes on debt. Cash never goes below $0." It applies everywhere — the fridge weekend, the bills, the course, the toothache. Debt is now a real, accumulating figure: it shows in the resource panel (red when owed), in the feedback, in the summary and in the export.
- **The feedback states the debt plainly.** After each decision the game says what happened in a sentence, for example "You had $40. This cost $80, so $40 went on debt. Cash is now $0 and you owe $120 in total." The effects list shows what actually changed (cash fell by what was in hand; the shortfall is debt), not the nominal cost.
- **No player can cover everything at the end.** The final situation's four needs total $305, and the richest family starts with $300 — and no option in the game adds money, so the most any player can hold at the final situation is $300, $5 short even with perfect play. That is the point of the game, and the README says so with the arithmetic.

## Added — two new scenarios (3 → 5 rounds)
- **"A Chance to Upskill" (SkillsFuture).** A course whose fee is covered by SkillsFuture Credit, but attending costs transport ($40), two lost Saturday shifts ($120) and childcare ($60) — $220 on top of a free course. The lesson: a subsidy that pays the fee but not the costs around it can still be out of reach. Why this one: SkillsFuture is a real system players can look up, and it shows the gap between a headline subsidy and the real cost of using it.
- **"A Toothache That Won't Wait" (CHAS).** A filling at a CHAS dental clinic: the clinic charges $90, the CHAS Blue card pays $30, so the player pays $60, plus transport ($15) and half a day off work ($50) — $125 in all. The lesson is the same gap from the health side, and the two scenarios together cover the two places scarcity bites hardest: investing in the future and paying for the present. Why this one: CHAS is the most common healthcare subsidy for lower-income households, and the $30 cap is a real, verifiable figure.
- **Why not the other two shortlist items?** Festive or birthday social pressure was passed over because it is tied to one festival at a time and risks reading as a stereotype; the transport-and-interview idea overlaps the morning-rush work theme and is smaller stakes. Both are still good material for a future sixth scenario.
- **Figures: verified vs illustrative.** Verified (checked 2 December 2026): SkillsFuture Credit is $500 for citizens aged 25 and above with no expiry, and $4,000 for those aged 40 and above from 1 May 2024 for selected courses, and it is paid to the provider, never in cash; the CHAS Blue subsidy cap for a simple filling is $30 (schedule from 1 October 2025), and CHAS Green carries no dental subsidy. Illustrative (plausible amounts for a B10 household, not quotes from a price list): the clinic fee ($90), transport ($15), lost pay ($50), the course costs (transport $40, lost shifts $120, childcare $60), the fridge repair ($200), the final needs ($60 / $80 / $45 / $120) and the family starting amounts ($200 / $250 / $300).

## Fixed — the skip-all button is visible now
- **"Skip all reflection for this scenario" is a proper button.** It existed as a quiet link under the reflection navigation and Suhaimi could not find it. Same function, same label, now a full-width outline button where a player will see it. Skipping still records all four prompts as skipped, honestly counted in the export.

## Added — floating jump buttons
- **↑ and ↓ buttons, fixed bottom-right.** They appear only once the page has scrolled more than about 200px; ↑ scrolls smoothly to the top, ↓ to the bottom; at the very top ↑ hides, at the very bottom ↓ hides; under reduced motion both jump instantly. 48px circles, keyboard-focusable, with "Jump to top" and "Jump to bottom" labels, safe-area aware, and they work on every screen including the long debrief, discussion and resources screens. The footer has extra bottom padding so its text never sits under them.

## Changed
- Service worker cache bumped to `scarcity-in-play-v4`, so devices replace their offline copy.
- Playing time is now about 15 to 20 minutes (was 10 to 15); the facilitator run-of-show is 40–55 minutes.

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
