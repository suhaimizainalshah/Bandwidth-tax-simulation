# Facilitator's guide: Scarcity in Play

A run-of-show for running *Scarcity in Play: The Bandwidth Tax Simulation* with a group. Total time: **40–55 minutes** (15–20 play, 20–30 debrief, 5 close).

## Before the session

- **Check the links.** Open the support-resources screen and click the four links (ComCare via SupportGoWhere, Family Service Centres, ComLink+, SkillsFuture). Services move; a dead link on that screen is worse than no link. The phone numbers on the screen are: ComCare 1800-222-0000, national mindline 1771, SOS 1-767.
- **Decide the setup.** One device per player is best. If devices are scarce, put players in pairs or threes around one device and let them argue about each choice — the argument *is* the learning.
- **Project the welcome screen** while people settle. It explains the idea in two sentences.
- **Know the arc.** Five situations, each timed (90, 120, 110, 110 and 100 seconds), each followed by four short reflection prompts. The money is one continuous budget: the family starts with $200, $250 or $300, and that is all they have until payday — it carries from one situation to the next, and every situation shows the live balance. **One debt rule:** if a choice costs more than the cash on hand, the rest goes on debt, and cash never goes below $0. Debt accumulates and shows in the resource panel. The final situation's four needs total $305, and the richest family starts with $300, so no player can cover everything even with perfect play — that is the point, not a bug. Then a research page, then stakeholder perspectives, then a collaborative solution workshop, then support resources.

## Opening (2 minutes)

Say something like this, in your own words:

> "For the next fifteen minutes you are a parent in a household with very little money, time or energy. You will face five ordinary situations. Each one is timed, and each choice costs something. There are no right answers. Afterwards we will talk about what it felt like, not about what you should have done."

Do not explain the bandwidth tax yet. Let them feel it first; the explanation lands harder afterwards.

## During play (15–20 minutes)

- **Do not help with the choices.** If someone asks what the "right" answer is, say there isn't one — that is the point.
- **Watch the timer.** The timer is deliberately tight. When it runs out, the game records "no decision made" and stress rises. If that happens to someone, do not treat it as a failure. In the debrief, ask what it felt like to run out of time.
- **Watch the debt.** When a choice costs more than the cash on hand, the rest goes on debt and the game says so plainly ("You had $40. This cost $80, so $40 went on debt."). In the debrief, ask who noticed their debt climbing and whether it changed how they chose.
- **Reflections are skippable.** Every prompt can be skipped, and a whole reflection can be skipped with the "Skip all reflection for this scenario" button. Do not pressure anyone to write. The sentence starters and keywords are there for people who don't know where to begin.
- **Skipping has a trade-off.** Skipping loses the Kolb learning — the whole point of the reflection is to turn a felt decision into an insight and an experiment. If a group is skipping everything, ask them to do at least one stage per situation (the first, "what did it feel like", is the most valuable). Skipping is visible, not hidden: the export counts skipped prompts honestly, and the summary shows which reflections were skipped.
- **The experiment carries forward.** After each situation, the last reflection prompt asks what the player would test or change. That answer is shown at the start of the next situation. Point this out if people miss it: the loop is the pedagogy.

## Debrief (20–30 minutes)

This is the session. Do not rush it.

**Start with feeling, not analysis.** "What did it feel like?" beats "What did you choose?" Ask for one word each, then let two or three people say more.

**Then the facilitator's question:**

> "Was there a moment where the choice that felt smartest for your family was also the one that would have hurt someone else the most — and what does that tell us about how real decisions get made?"

**Use the stakeholder screen.** Put people in groups of four and give each group one perspective — educator, social worker, policy maker, community member. Ask each group to argue from that seat for two minutes, then report back. The point is that the same family looks different from each seat.

**Then the solution workshop.** Ask: "What integrated solution could break this cycle?" Push past single fixes: a solution that only gives money, or only gives advice, will fail in the game for the same reason it fails in real life. Good answers usually combine something immediate (cash, food, childcare), something structural (a payment date, a benefit rule, a school policy) and something relational (a neighbour, a coach, a community).

**Close the loop on the research.** Only now, briefly: scarcity narrows attention (Mullainathan & Shafir), poverty undermines autonomy, competence and relatedness (self-determination theory), and young people need both external supports and internal strengths (40 Developmental Assets). Two minutes, no more.

## Closing (5 minutes)

- Show the support-resources screen. Name the services out loud: ComCare, Family Service Centres, ComLink+, SkillsFuture. Say the ComCare number (1800-222-0000) out loud.
- Invite players to download or print their reflections from the same screen. Nothing leaves the device unless they choose to share it.
- If you are collecting reflections for research, ask players to use the "Email to Researcher" button — it opens their own email app, and long reflections are saved as a file to attach instead.

## Troubleshooting

- **No wifi:** the simulation installs as an app and works offline after one visit. Open it once while online, install it, and you are set.
- **A device is too small:** it works on phones, but the decision buttons are easier to read on a tablet or laptop. In a pinch, pair people up.
- **Someone is distressed:** the situations are deliberately stressful, and for some players they will be familiar rather than hypothetical. Say at the start that anyone can stop at any time, and have the support-resources screen ready. Do not ask anyone to share personal experience in front of the group.
- **Dark mode:** the toggle in the header switches light and dark. It remembers the choice on that device.
- **Print:** "Print session summary" on the resources screen prints a clean record (decisions, what happened, reflections, and counts of decisions not made and prompts skipped) with nothing else on the page.

## Adapting it

- New scenarios, families, prompts and time limits: edit `app.js` — see the "Customise it" section in the README. Keep the numbers small and every option costly.
- Translating: all interface strings live in the HTML and `app.js`; the Kolb stage wording is in `KOLB_STAGES` at the top of `app.js`.
- A room mode, where players join from their own phones and the facilitator runs the console, is a possible next step, not built yet. The discussion screen already supports the in-person version: one device, four perspectives, out loud.
