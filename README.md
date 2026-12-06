# Scarcity in Play: The Bandwidth Tax Simulation

![Scarcity in Play banner](assets/banner.png)

![Rochor Centre, Singapore — four colourful public housing blocks, drawn in code](assets/rochor.svg)
*Rochor Centre, Singapore: four colourful public housing blocks, home to hundreds of families. The simulation is set in this everyday density — ordinary blocks, extraordinary trade-offs. The drawing is original code, not a photograph.*

**Five everyday situations, a timer, and four moments of reflection: what does financial stress do to decision-making?**

*Scarcity in Play* is an interactive simulation of the daily trade-offs faced by Singapore's B10 families — the bottom 10% of households by income. You play a parent with too little money, too little time and too little energy, and you have to choose: the sick child or the meeting, the credit card or the food bank, the free course or the childcare, the toothache or the groceries, the shoes or the electricity bill. After each situation you reflect through Kolb's experiential learning cycle, and at the end you see real support available in Singapore.

It takes about 15 to 20 minutes to play, and about 20 to 30 minutes to debrief properly.

**Play it:** [live demo](https://aibenar.dev/Bandwidth-tax-simulation/) · [itch.io](https://suhaimizs.itch.io/the-b10-simulation)

## The idea: the bandwidth tax

When money is tight, every decision costs more than money. Sendhil Mullainathan and Eldar Shafir, in *Scarcity: Why Having Too Little Means So Much* (2013), show that scarcity captures the mind: a pressing problem narrows attention to what is right in front of you, and the mental effort of constant triage leaves less capacity — less "bandwidth" — for everything else. That is the bandwidth tax. It is why the same person can make careful plans in a good month and impossible choices in a bad one, and why poverty is not a failure of character but a condition that makes good decisions harder.

This simulation makes that idea felt rather than stated. Each situation is timed, because scarcity is experienced under pressure. Each choice has consequences you can see on your money, stress and energy. And a decision not made — when the timer runs out — is recorded honestly as "no decision made", because in real life not deciding is still a decision, and stress rises anyway.

## Where it comes from

This tool was inspired by my MSc studies in International Social and Public Policy at the London School of Economics and Political Science (awarded with Distinction; my dissertation studied education stratification in Qatar and the UAE). It is an independent project, not an LSE project, and LSE does not endorse it. The through-line from that degree to this simulation is the same question: how do systems and scarcity shape what people can actually do, and what would have to change for the outcome to be different?

## Who it is for

- **Facilitators and educators** running workshops on poverty, inequality, social policy or systems thinking.
- **Social workers, teachers and community workers** who want a way to start a conversation about what low-income families navigate daily.
- **Policy audiences and international organisations** looking for a short, humane, evidence-grounded experiential tool — no lecture, no slides, ten minutes of doing.
- **Anyone** who has ever wondered why a "simple" decision can feel impossible.

No accounts, no data leaves the device, and nothing about the player is collected. Reflections can be downloaded or printed by the player, and only if they choose.

## How to run it in a workshop

See [FACILITATOR.md](FACILITATOR.md) for the full run-of-show. In short:

1. **Set up (2 minutes).** One device per player, or one shared device per small group. Project the welcome screen while people settle.
2. **Play (15–20 minutes).** Each player picks a family, then faces five situations on a timer and reflects after each one.
3. **Debrief (20–30 minutes).** The heart of the session. The app ends with stakeholder perspectives and a collaborative solution workshop; the facilitator's question is: *"Was there a moment where the choice that felt smartest for your family was also the one that would have hurt someone else the most — and what does that tell us about how real decisions get made?"*
4. **Close (5 minutes).** Point to the real support resources in the app (ComCare, Family Service Centres, ComLink+, SkillsFuture) and the emergency contacts.

Group size: works for one person alone, and for rooms of any size if players work in pairs or small groups around one device each. For larger rooms, run the group discussion screen as a whole-group activity.

## The money model

The money is one continuous budget for the whole game. The family starts with $200, $250 or $300, and that is all they have until payday — it carries from one situation to the next, and every situation and reflection prompt shows the live balance, never a reset amount.

One debt rule, stated in the game where players can see it: **if a choice costs more than the cash you have, the rest goes on debt. Cash never goes below $0.** Debt accumulates and is shown in the resource panel, in the feedback after each decision ("You had $40. This cost $80, so $40 went on debt."), in the summary and in the export.

No player can cover everything at the end. The final situation's four needs total $305 ($60 shoes + $80 electricity + $45 medication + $120 groceries), and the richest family starts with $300 — and no option in the game adds money, so the most any player can hold at the final situation is $300, $5 short even with perfect play. That is the point: scarcity is not a failure to budget well enough, it is a budget that cannot stretch.

**Figures: verified vs illustrative.** Verified (checked 2 December 2026): SkillsFuture Credit is $500 for Singapore Citizens aged 25 and above with no expiry, and $4,000 for those aged 40 and above from 1 May 2024 for selected courses; the credit is paid to the training provider, never in cash. The CHAS Blue subsidy cap for a simple filling is $30 (schedule from 1 October 2025), and CHAS Green carries no dental subsidy. Illustrative — plausible amounts for a B10 household, not quotes from a price list: the clinic fee ($90), transport ($15), lost pay ($50), the course costs (transport $40, lost shifts $120, childcare $60), the fridge repair ($200), the final needs ($60 / $80 / $45 / $120) and the family starting amounts themselves.

## The learning design

Reflection follows **Kolb's experiential learning cycle** — Experience (feel), Observe (watch), Conceptualise (think), Experiment (do) — with four prompts after each situation. The last prompt, the experiment, is carried forward into the next situation, so the cycle keeps turning instead of stopping at insight. The educational content draws on three frameworks: the bandwidth tax (Mullainathan & Shafir), self-determination theory (autonomy, competence, relatedness) and the 40 Developmental Assets.

## Play it

- **Online:** the live demo above, or the itch.io page.
- **Offline:** it is a progressive web app. Visit once, install it from your browser, and it works without a connection afterwards.
- **From this repo:** open `index.html` in a browser, or serve the folder with any static server (`python3 -m http.server`) and visit `http://localhost:8000`.

## Customise it

Everything a facilitator might want to change lives in `app.js`, near the top:

- `TIMEOUT_DECISION` — what is recorded when the timer runs out.
- `KOLB_STAGES` — stage names, cues, sentence starters, keywords and the extra questions.
- `gameData.scenarios` — the five situations, their time limits, their four decisions and consequences, and their four Kolb prompts. `{choice}` in a prompt is replaced with the player's choice. `{money}` in a situation or a prompt is replaced with the money the player has at the start of that situation — one continuous budget for the whole game, starting from the family's amount. If a choice costs more than the cash on hand, the rest goes on debt (cash never goes below $0).
- `gameData.familyTypes` — the three family starting points (money, stress, energy, support).
- `EFFECT_LABELS`, `METER_KEYS`, `BAD_WHEN_UP` — how consequences are labelled and whether an increase is good or bad.

To write a new scenario, copy one of the five in `gameData.scenarios` and change the text, the time limit and the consequences. Keep the numbers small and the trade-offs real: every option should cost something.

The support links and phone numbers live in `index.html` (the "Real Support Resources in Singapore" section). Check them before a workshop: services move, and a dead link on that screen is worse than no link.

## Licence

- **Code:** MIT Licence — see [LICENSE](LICENSE).
- **Scenario text, prompts and learning content:** CC BY 4.0 — reuse and adapt with attribution to Suhaimi Bin Zainal Shah.

## Acknowledgements

Mullainathan, S., & Shafir, E. (2013). *Scarcity: Why Having Too Little Means So Much*. Kolb, D. A. (1984). *Experiential Learning: Experience as the Source of Learning and Development*. The Singapore support services named in the app are described on the official pages linked from it. The typeface is FK Grotesk Neue, loaded from Perplexity's font CDN.

## References

All links verified live on 2 December 2026.

- Mullainathan, S., & Shafir, E. (2013). *Scarcity: Why Having Too Little Means So Much*. Times Books. [Google Books](https://books.google.com/books/about/Scarcity.html?id=I0v6nQEACAAJ)
- Kolb, D. A. (1984). *Experiential Learning: Experience as the Source of Learning and Development*. Prentice Hall. [Publisher page](https://www.pearson.com/en-us/subject-catalog/p/experiential-learning-experience-as-the-source-of-learning-and-development/P200000003302)
- Deci, E. L., & Ryan, R. M. — Self-Determination Theory (autonomy, competence, relatedness). [Theory overview](https://selfdeterminationtheory.org/theory/)
- Search Institute. *The 40 Developmental Assets® Framework*. [Framework page](https://searchinstitute.org/resources-hub/developmental-assets-framework)

Singapore support named in the app (check before a workshop; services move):

- ComCare applications — [SupportGoWhere](https://supportgowhere.life.gov.sg/), or ComCare Call 1800-222-0000
- Family Service Centres — [MSF](https://www.msf.gov.sg/article/programmes/Family-Service-Centres) (50 centres in HDB towns)
- ComLink+ — [MSF, Committee of Supply 2024](https://www.msf.gov.sg/media-room/article/msf-committee-of-supply-2024-empowering-all-families-to-achieve-their-aspirations)
- SkillsFuture — [skillsfuture.gov.sg](https://www.skillsfuture.gov.sg)
- National mindline — 1771 (24 hours), [mindline.sg](https://www.mindline.sg/)
- SOS (Crisis Support) — 1-767, [sos.org.sg](https://www.sos.org.sg/)

Note: the live demo link at the top starts working once GitHub Pages is turned on for this repo (Settings → Pages → Deploy from a branch, `main`).
