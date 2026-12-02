'use strict';

/* =====================================================================
   Scarcity in Play — The Bandwidth Tax Simulation
   Reflection is built on Kolb's experiential learning cycle:
   Concrete Experience (Feel) -> Reflective Observation (Watch)
   -> Abstract Conceptualisation (Think) -> Active Experimentation (Do)
   ===================================================================== */

/* ---------- Settings you may want to change ---------- */
// What happens if the timer runs out. The old version silently picked option 1,
// which made the saved data look like a real choice. This records it honestly instead.
const TIMEOUT_DECISION = {
    text: 'No decision made (time ran out)',
    consequences: { stress: 20 }
};
const TIMEOUT_NOTE = 'Time ran out. In real life a decision not made is still a decision, and stress rose.';

/* ---------- Kolb stages: wording, cues, sentence starters, keywords ---------- */
const KOLB_STAGES = [
    {
        id: 'concrete_experience',
        name: 'Concrete Experience',
        short: 'Experience',
        verb: 'Feel',
        title: 'Experience: What just happened?',
        cue: 'Describe the moment and how it felt. Stay with what happened before you explain it.',
        starters: ['I felt …', 'The hardest part was …', 'I was surprised that …', 'I wished I knew …'],
        keywords: ['pressure', 'torn', 'rushed', 'guilty', 'relieved', 'stuck'],
        more: [
            'What emotions did you experience while making this decision?',
            'What information did you wish you had?',
            'How did the time pressure affect your thinking?'
        ]
    },
    {
        id: 'reflective_observation',
        name: 'Reflective Observation',
        short: 'Observe',
        verb: 'Watch',
        title: 'Observe: What did you notice?',
        cue: 'Step back like an observer. Look for patterns in what you chose and what you ruled out.',
        starters: ['I noticed that I …', 'I kept putting … first because …', 'Someone else in this family might …', 'The trade-off I did not expect was …'],
        keywords: ['pattern', 'trade-off', 'priority', 'hidden cost', 'assumption', 'another view'],
        more: [
            'What patterns do you notice in your decision-making?',
            'Which factors seemed most important to you?',
            'How might others in similar situations respond differently?'
        ]
    },
    {
        id: 'abstract_conceptualization',
        name: 'Abstract Conceptualisation',
        short: 'Conceptualise',
        verb: 'Think',
        title: 'Conceptualise: What does it mean?',
        cue: 'Connect what you noticed to an idea. Try one or two of the words below.',
        starters: ['This links to the bandwidth tax because …', 'Scarcity changed my thinking by …', 'The system made this harder by …', 'What would have helped most is …'],
        keywords: ['scarcity', 'bandwidth tax', 'tunnelling', 'cognitive load', 'systems', 'safety net'],
        more: [
            "How does this relate to the 'bandwidth tax' concept?",
            'What systemic factors made this situation challenging?',
            'What support systems might have helped?'
        ]
    },
    {
        id: 'active_experimentation',
        name: 'Active Experimentation',
        short: 'Experiment',
        verb: 'Do',
        title: 'Experiment: What could you try?',
        cue: 'Turn the insight into something you could test, or speak up for, in real life.',
        starters: ['Next time I would test …', 'A small change that could help is …', 'As a teacher, social worker or neighbour I could …', 'I would know it worked if …'],
        keywords: ['test', 'pilot', 'advocate', 'support', 'policy', 'community'],
        more: [
            'What would you do differently next time?',
            'What policies or programmes could address this challenge?',
            'How can communities better support families in these situations?'
        ]
    }
];

/* ---------- Game data ---------- */
const gameData = {
    scenarios: [
        {
            id: 'morning_rush',
            title: 'Morning Rush',
            description: "It's 7:30 AM and you need to get everyone ready for the day",
            timeLimit: 90,
            situation: "Your alarm didn't go off. Your youngest child is sick and doesn't want to go to school. You have an important meeting at 9 AM that you can't miss, and the childcare centre just called to say they won't accept sick children today.",
            decisions: [
                { text: 'Take sick child to work and hope they stay quiet', consequences: { stress: 15, work: -5, childWelfare: -10, money: 0 } },
                { text: 'Stay home with child and miss the meeting (a day\'s lost pay)', consequences: { stress: 20, work: -15, childWelfare: 5, money: -50 } },
                { text: 'Ask neighbour for last-minute help', consequences: { stress: 10, work: 0, childWelfare: 0, money: 0, socialDebt: 5 } },
                { text: 'Send child to school anyway and hope for the best', consequences: { stress: 25, work: 0, childWelfare: -15, money: 0 } }
            ],
            kolb: {
                concrete_experience: 'You chose to “{choice}”. What did you feel in the moments before you decided, and what thoughts crowded in?',
                reflective_observation: 'Look back at your four options. Which did you rule out first, and why? What did each option cost the family: time, money, trust, a child\'s wellbeing?',
                abstract_conceptualization: 'Scarcity research suggests a pressing problem narrows attention to what is right in front of you. Where did you see that here? What bigger thing slipped out of view?',
                active_experimentation: 'Imagine one thing changed so this family had a better option, at work, at the childcare centre or in the neighbourhood. What is it, who would need to act, and how could you test that it works?'
            }
        },
        {
            id: 'unexpected_crisis',
            title: 'Unexpected Crisis',
            description: 'A sudden emergency tests your ability to cope',
            timeLimit: 120,
            situation: "Your refrigerator just broke down and all your food for the week has spoiled. It's Friday evening and you get paid on Monday. The repair will cost $200, and no one can come until Monday, so that waits. This weekend is only about eating, and you have {money} left until payday.",
            decisions: [
                { text: 'Use credit card to buy takeaway for the weekend', consequences: { stress: 10, money: 0, health: -5, debt: 80 } },
                { text: 'Visit food bank and eat minimally until Monday', consequences: { stress: 15, money: 0, health: -10, pride: -10 } },
                { text: 'Ask family/friends for help with food', consequences: { stress: 20, money: 0, health: 0, socialDebt: 15 } },
                { text: "Skip meals and prioritise children's food only", consequences: { stress: 30, money: 0, health: -20, childWelfare: 5 } }
            ],
            kolb: {
                concrete_experience: 'You chose to “{choice}”. What went through your mind when you read that you had {money} left until payday?',
                reflective_observation: 'Some costs here are not on any price tag: pride, health, debt, owing a favour. Which hidden costs did you notice in your choice, and in the options you passed over?',
                abstract_conceptualization: 'How does fixing today\'s emergency crowd out planning for next week? Think about tunnelling, and the difference between a one-off shock and an ongoing squeeze.',
                active_experimentation: 'What kind of safety net could turn a broken fridge into a small problem instead of a crisis (a savings buffer, an emergency fund, ComCare, neighbours)? What would you try or speak up for, and who needs to act?'
            }
        },
        {
            id: 'upskill_opportunity',
            title: 'A Chance to Upskill',
            description: 'A free course that still costs money to take',
            timeLimit: 110,
            situation: "A SkillsFuture course in logistics starts this Saturday — four Saturdays, and it could lead to a better-paying job. Your SkillsFuture Credit covers the course fee itself. But getting there costs money the credit will not pay: transport $40 for the month, two Saturday shifts you cannot work ($120 of lost pay), and childcare while you are in class ($60). That is $220 on top of a free course, and you have {money} left until payday.",
            decisions: [
                { text: 'Enrol and pay it all — transport, lost shifts and childcare', consequences: { stress: 15, work: 10, money: -220 } },
                { text: 'Enrol, but bring your youngest along instead of paying for childcare', consequences: { stress: 20, childWelfare: -5, money: -160 } },
                { text: 'Ask your boss for a shift swap so you lose no income', consequences: { stress: 10, socialDebt: 10, money: -100 } },
                { text: 'Turn the course down — the money is needed now', consequences: { stress: 10, work: -5, money: 0 } }
            ],
            kolb: {
                concrete_experience: 'You chose to “{choice}”. The course fee was free, but everything around it cost money. What did that feel like?',
                reflective_observation: 'Look back at the four options. Which costs did you count, and which did you almost miss — transport, lost pay, childcare, a favour owed?',
                abstract_conceptualization: 'SkillsFuture Credit pays the course fee, but not the costs of getting there. How does a scheme designed to help end up out of reach for the people who need it most? What does that say about how support is designed?',
                active_experimentation: 'If you could change one thing about how training support works — the fee, the transport, the timing, the childcare — what would make a course like this genuinely reachable? Who would need to act?'
            }
        },
        {
            id: 'toothache',
            title: 'A Toothache That Won\'t Wait',
            description: 'A small health problem with a real price tag',
            timeLimit: 110,
            situation: "You woke up with a toothache. The CHAS dental clinic says a filling is needed: the clinic charges $90, and your CHAS Blue card pays $30 of it, so you pay $60. The clinic is across the island (transport $15) and you need half a day off work to get there ($50 of lost pay). That is $125 in all, and you have {money} left until payday.",
            decisions: [
                { text: 'Book the CHAS clinic and pay the $125', consequences: { stress: 10, health: 10, money: -125 } },
                { text: 'Wait and see — painkillers for now', consequences: { stress: 15, health: -10, money: -10 } },
                { text: 'Queue at the polyclinic dental service — cheaper, but the wait is weeks', consequences: { stress: 20, health: -5, money: -95 } },
                { text: 'Ask relatives to lend you the money', consequences: { stress: 10, socialDebt: 15, health: 10, money: 0 } }
            ],
            kolb: {
                concrete_experience: 'You chose to “{choice}”. What did it feel like to put a price on a toothache — your own pain against {money} left until payday?',
                reflective_observation: 'CHAS paid $30 of the $90 filling, but the transport and the lost pay were yours. Which costs did the subsidy cover, and which did it leave to you?',
                abstract_conceptualization: 'A subsidy that pays part of a fee but none of the costs around it still leaves the decision hard. Where else have you seen help that covers the headline cost but not the real one?',
                active_experimentation: 'If you could change one thing about how dental help works — the subsidy, the clinic hours, the waiting list — what would make this visit easy instead of hard? Who would need to act?'
            }
        },
        {
            id: 'resource_allocation',
            title: 'Resource Allocation',
            description: 'You have limited resources and multiple needs',
            timeLimit: 100,
            situation: "It's end of month and you have {money} left. Your child needs new school shoes ($60), the electricity bill is overdue ($80), you need medication ($45), and you haven't bought groceries yet ($120 needed). That's $305 of needs against {money} — something has to wait.",
            decisions: [
                { text: "Buy child's shoes first, they're being teased at school", consequences: { childWelfare: 10, money: -60, stress: 15 } },
                { text: 'Pay electricity bill to avoid disconnection', consequences: { money: -80, stress: 20 } },
                { text: 'Get medication, your health is priority', consequences: { health: 10, money: -45, stress: 10 } },
                { text: 'Split money across all needs partially', consequences: { money: -100, stress: 25 } }
            ],
            kolb: {
                concrete_experience: 'You chose to “{choice}”. How did it feel to let one need win while the others had to wait?',
                reflective_observation: 'Notice which need you ranked first. Was it urgency, consequence, emotion, or what other people might think? How might another person in this family have ranked them?',
                abstract_conceptualization: 'Every option here gives something up. How might constant triage use up mental bandwidth, and what could it do to decisions that need patience, like a job application or a child\'s homework?',
                active_experimentation: 'If you could change one rule, price or service (a payment date, a benefit, a school or utility policy), which would give this family the most breathing room? How would you know it worked?'
            }
        }
    ],
    familyTypes: [
        { id: 'single_parent', title: 'Single Parent', description: 'Managing alone with two children while working part-time', startingResources: { stress: 20, money: 200, energy: 60, support: 10, debt: 0 } },
        { id: 'elderly_care', title: 'Sandwich Generation', description: 'Caring for aging parents while raising teenagers', startingResources: { stress: 30, money: 300, energy: 50, support: 15, debt: 0 } },
        { id: 'large_family', title: 'Large Family', description: 'Two parents with four children in rental housing', startingResources: { stress: 25, money: 250, energy: 55, support: 20, debt: 0 } }
    ]
};

/* ---------- How effects are labelled and coloured ---------- */
const EFFECT_LABELS = {
    money: 'Money', stress: 'Stress', health: 'Energy and health', work: 'Standing at work',
    childWelfare: "Children's wellbeing", socialDebt: 'Favours owed', debt: 'Debt', pride: 'Pride'
};
const METER_KEYS = ['money', 'stress', 'health'];          // shown on the meters at the top
const BAD_WHEN_UP = new Set(['stress', 'debt', 'socialDebt']); // an increase here is a cost, not a gain

/* ---------- State ---------- */
function freshState() {
    return {
        family: null,
        scenarioIndex: 0,
        scenarioStartMoney: 0, // money at the start of the current situation (for {money} in prompts)
        resources: { money: 0, stress: 0, energy: 100, support: 0, debt: 0 },
        decisions: [],          // one entry per scenario
        drafts: {},             // drafts[scenarioId][stageId] = { text, skipped }
        reflections: [],        // finished reflections, written in plain language
        experiments: {},        // experiments[scenarioId] = text from the Experiment stage
        stageIndex: 0,
        locked: false,
        timer: null,
        timeLeft: 0
    };
}
let state = freshState();

/* ---------- Theme: manual light/dark toggle, saved on this device ---------- */
const THEME_KEY = 'scarcity-in-play-theme';
function applyTheme(theme) {
    document.documentElement.setAttribute('data-color-scheme', theme);
    const btn = byId('theme-toggle');
    if (btn) {
        const dark = theme === 'dark';
        btn.setAttribute('aria-pressed', String(dark));
        btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
        byId('theme-toggle-icon').textContent = dark ? '☀' : '☾';
        byId('theme-toggle-text').textContent = dark ? 'Light' : 'Dark';
    }
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* private mode: choice lasts for this visit */ }
}
function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
    const theme = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(theme);
}

/* ---------- Small helpers ---------- */
const byId = id => document.getElementById(id);
const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const currentScenario = () => gameData.scenarios[state.scenarioIndex];
const lastDecision = () => state.decisions[state.decisions.length - 1];
const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);

function announce(message) {
    const a = byId('announcer');
    a.textContent = '';
    setTimeout(() => { a.textContent = message; }, 30);
}

function showScreen(screenId, focusHeading = true) {
    document.querySelectorAll('.game-screen').forEach(s => s.classList.add('hidden'));
    const screen = byId(screenId);
    screen.classList.remove('hidden');
    screen.classList.remove('fade-in');
    void screen.offsetWidth;                       // restart the fade animation each time
    screen.classList.add('fade-in');
    window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    updateJumpButtons();                                    // screens change the page height
    if (focusHeading) {
        const heading = screen.querySelector('[tabindex="-1"]');
        if (heading) heading.focus({ preventScroll: true });
    }
}

/* ---------- Meters ---------- */
function updateMeters() {
    const r = state.resources;
    byId('money-display').textContent = `$${r.money}`;
    byId('energy-display').textContent = `${r.energy}%`;
    const debtEl = byId('debt-display');
    debtEl.textContent = `$${r.debt || 0}`;
    debtEl.classList.toggle('debt-owed', (r.debt || 0) > 0);

    const stress = Math.max(0, Math.min(100, r.stress));
    const fill = byId('stress-fill');
    fill.style.width = `${stress}%`;
    fill.style.background = stress > 75 ? 'var(--color-error)' : stress > 50 ? 'var(--color-warning)' : 'var(--color-success)';
    byId('stress-text').textContent = `${stress}%`;
    byId('stress-meter').setAttribute('aria-valuenow', String(stress));
}

function updateProgress() {
    const total = gameData.scenarios.length;
    const pct = Math.round((state.scenarioIndex / total) * 100);
    byId('progress-fill').style.width = `${pct}%`;
    byId('progress-bar').setAttribute('aria-valuenow', String(pct));
    byId('scenario-count').textContent = `Scenario ${state.scenarioIndex + 1} of ${total}`;
}

/* ---------- Timer ---------- */
function startTimer(seconds) {
    stopTimer();
    state.timeLeft = seconds;
    const display = byId('timer-display');
    display.textContent = `${state.timeLeft}s`;
    display.classList.remove('urgent');
    state.timer = setInterval(() => {
        state.timeLeft -= 1;
        display.textContent = `${Math.max(0, state.timeLeft)}s`;
        if (state.timeLeft === 10) {
            display.classList.add('urgent');
            announce('10 seconds left to decide.');
        }
        if (state.timeLeft <= 10) display.classList.add('urgent');
        if (state.timeLeft <= 0) {
            stopTimer();
            announce('Time ran out. No decision was made.');
            makeDecision(null, true);
        }
    }, 1000);
}

function stopTimer() {
    if (state.timer) { clearInterval(state.timer); state.timer = null; }
    const display = byId('timer-display');
    if (display) display.classList.remove('urgent');
}

/* ---------- Family selection ---------- */
function selectFamily(familyId) {
    const family = gameData.familyTypes.find(f => f.id === familyId);
    if (!family) return;
    state.family = familyId;
    state.resources = { ...family.startingResources };
    document.querySelectorAll('.family-card').forEach(card => {
        const on = card.dataset.family === familyId;
        card.classList.toggle('selected', on);
        card.setAttribute('aria-checked', String(on));
    });
    byId('family-continue-btn').disabled = false;
    byId('family-hint').textContent = `${family.title} selected. Continue when you are ready.`;
    announce(`${family.title} selected`);
}

/* ---------- Scenario ---------- */
function startScenario() {
    if (state.scenarioIndex >= gameData.scenarios.length) { showEducationalContent(); return; }
    const scenario = currentScenario();
    state.locked = false;

    // One continuous budget for the whole game: the money the family starts
    // with is all they have until payday, and it carries from one situation
    // to the next. The situation text uses {money} for the live balance, so
    // the meter always matches what the situation says.
    state.scenarioStartMoney = state.resources.money;

    byId('scenario-title').textContent = scenario.title;
    byId('scenario-description').textContent = scenario.description;
    byId('situation-text').textContent = scenario.situation.replaceAll('{money}', `$${state.resources.money}`);
    byId('feedback-area').innerHTML = '';

    // Close the Kolb loop: bring the last experiment forward
    const carry = byId('carry-forward');
    const prev = state.scenarioIndex > 0 ? gameData.scenarios[state.scenarioIndex - 1] : null;
    const experiment = prev && state.experiments[prev.id];
    if (experiment) {
        carry.innerHTML = `<p class="cf-label">↻ Your experiment from last time</p><p class="cf-text">“${escapeHTML(experiment)}”</p><p class="cf-note">Notice whether this scenario gives you a chance to try it.</p>`;
        carry.classList.remove('hidden');
    } else {
        carry.classList.add('hidden');
        carry.innerHTML = '';
    }

    const options = byId('decision-options');
    options.innerHTML = '';
    scenario.decisions.forEach((decision, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'decision-btn';
        button.dataset.index = String(index);
        button.innerHTML = `<span class="decision-letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span><span class="decision-text">${escapeHTML(decision.text)}</span>`;
        options.appendChild(button);
    });

    showScreen('gameplay');
    updateMeters();
    updateProgress();
    startTimer(scenario.timeLimit);
}

/* The one debt rule, stated where players can see it (welcome screen):
   if a choice costs more than the cash you have, the rest goes on debt.
   Cash never goes below $0. Returns what actually happened, so the
   feedback can state it plainly instead of repeating the nominal cost. */
function applyConsequences(consequences) {
    const r = state.resources;
    const cashBefore = r.money;
    const debtBefore = r.debt || 0;
    let debtAdded = 0;
    let moneyCost = 0; // the cash cost the choice tried to impose, if any
    Object.entries(consequences).forEach(([key, value]) => {
        if (key === 'money') {
            if (value < 0) {
                moneyCost = -value;
                const fromCash = Math.min(r.money, -value);
                r.money -= fromCash;
                debtAdded += (-value - fromCash);
            } else {
                r.money += value;
            }
        } else if (key === 'debt') {
            debtAdded += value;
        } else if (key === 'stress') r.stress += value;
        else if (key === 'health') r.energy += value;        // health shows up on the Energy meter
    });
    r.debt = debtBefore + debtAdded;
    r.money = Math.max(0, r.money);
    r.stress = Math.max(0, Math.min(100, r.stress));
    r.energy = Math.max(0, Math.min(100, r.energy));

    // What actually changed: cash fell only by what was in hand, and the
    // shortfall shows up as debt instead of a cash figure that never happened.
    const actual = { ...consequences, money: r.money - cashBefore };
    if (debtAdded > 0) actual.debt = debtAdded; else delete actual.debt;

    // Money tone: green when the family's money improves, yellow when the
    // choice neither helps nor harms it, red when it worsens (cash spent
    // or debt taken on). Cash can only fall in this game, so green is the
    // rule for a future option that pays the family back.
    const moneyTone = (r.money > cashBefore || r.debt < debtBefore) ? 'good'
        : (r.money === cashBefore && debtAdded === 0) ? 'neutral' : 'bad';

    let moneyLine = null;
    if (moneyCost > 0 && debtAdded > 0) {
        moneyLine = `You had $${cashBefore}. This cost $${moneyCost}, so $${debtAdded} went on debt. Cash is now $${r.money} and you owe $${r.debt} in total.`;
    } else if (moneyCost > 0) {
        moneyLine = `This cost $${moneyCost} from your cash. You have $${r.money} left.`;
    } else if (debtAdded > 0) {
        moneyLine = `This put $${debtAdded} on debt. Cash is unchanged at $${r.money}. You now owe $${r.debt} in total.`;
    }
    return { cashBefore, cashAfter: r.money, debtBefore, debtAfter: r.debt, debtAdded, moneyCost, actual, moneyLine, moneyTone };
}

function makeDecision(index, timedOut = false) {
    if (state.locked) return;                                  // one decision per scenario
    state.locked = true;
    stopTimer();
    byId('timer-display').textContent = 'Done';               // a frozen "90s" looks like a bug

    const scenario = currentScenario();
    const decision = timedOut ? TIMEOUT_DECISION : scenario.decisions[index];

    const outcome = applyConsequences(decision.consequences);
    state.decisions.push({
        scenarioId: scenario.id,
        scenarioTitle: scenario.title,
        choice: decision.text,
        consequences: outcome.actual,
        moneyLine: outcome.moneyLine,
        moneyTone: outcome.moneyTone,
        timedOut
    });

    document.querySelectorAll('.decision-btn').forEach(btn => {
        btn.disabled = true;
        if (!timedOut && Number(btn.dataset.index) === index) {
            btn.classList.add('chosen');
            btn.setAttribute('aria-pressed', 'true');
        }
    });

    updateMeters();
    showConsequenceFeedback(decision, timedOut);
}

function effectRow(key, value) {
    if (value === 0) {
        return `<li class="effect effect--neutral"><span class="effect-arrow" aria-hidden="true">\u2013</span> <span class="effect-name">${EFFECT_LABELS[key] || key}</span> <span class="effect-amount">$0</span> <span class="effect-word">no change</span></li>`;
    }
    const good = BAD_WHEN_UP.has(key) ? value < 0 : value > 0;
    const arrow = value > 0 ? '▲' : '▼';
    const amount = (key === 'money' || key === 'debt') ? `${value > 0 ? '+' : '−'}$${Math.abs(value)}` : signed(value);
    return `<li class="effect ${good ? 'effect--good' : 'effect--bad'}"><span class="effect-arrow" aria-hidden="true">${arrow}</span> <span class="effect-name">${EFFECT_LABELS[key] || key}</span> <span class="effect-amount">${amount}</span> <span class="effect-word">${good ? 'better' : 'worse'}</span></li>`;
}

function effectsHTML(consequences) {
    const entries = Object.entries(consequences).filter(([k, v]) => v !== 0 || k === 'money');
    const meters = entries.filter(([k]) => METER_KEYS.includes(k));
    const wider = entries.filter(([k]) => !METER_KEYS.includes(k));
    return `
        ${meters.length ? `<p class="mini-label">Your meters</p><ul class="effects">${meters.map(([k, v]) => effectRow(k, v)).join('')}</ul>` : ''}
        ${wider.length ? `<p class="mini-label">Wider effects</p><ul class="effects">${wider.map(([k, v]) => effectRow(k, v)).join('')}</ul>` : ''}`;
}

function showConsequenceFeedback(decision, timedOut) {
    const area = byId('feedback-area');
    const record = lastDecision();
    area.innerHTML = `
        <div class="consequence-feedback card">
            <div class="card__body">
                <h3 class="card-heading">What happened next</h3>
                <p class="feedback-lead">${timedOut ? escapeHTML(TIMEOUT_NOTE) : `You chose: “${escapeHTML(decision.text)}”`}</p>
                ${record && record.moneyLine ? `<p class="money-line money-line--${record.moneyTone || 'neutral'}">${escapeHTML(record.moneyLine)}</p>` : ''}
                ${effectsHTML(record ? record.consequences : decision.consequences)}
                <button type="button" class="btn btn--primary btn--lg" data-action="continue-reflection" id="continue-reflection">Continue to reflection</button>
            </div>
        </div>`;
    const btn = byId('continue-reflection');
    btn.scrollIntoView({ block: 'nearest', behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    btn.focus({ preventScroll: true });
}

/* ---------- Reflection: Kolb's cycle ---------- */
function startReflection() {
    state.stageIndex = 0;
    const scenario = currentScenario();
    if (!state.drafts[scenario.id]) state.drafts[scenario.id] = {};

    const total = gameData.scenarios.length;
    byId('reflection-context').textContent = `Reflecting on scenario ${state.scenarioIndex + 1} of ${total}: ${scenario.title}`;
    const isLast = state.scenarioIndex === total - 1;
    byId('kolb-loop').textContent = isLast
        ? '↻ This is the last scenario, so your experiment is what you take away from the game.'
        : '↻ Your experiment will come with you into the next scenario, which closes the loop.';

    showScreen('reflection');
    renderStage();
}

function personalise(text) {
    const d = lastDecision();
    const choice = d && d.timedOut ? 'make no decision, because time ran out' : (d ? d.choice : 'decide');
    return text.replace('{choice}', choice).replaceAll('{money}', `$${state.scenarioStartMoney}`);
}

function renderStage() {
    const scenario = currentScenario();
    const stage = KOLB_STAGES[state.stageIndex];
    const draft = state.drafts[scenario.id][stage.id] || { text: '', skipped: false };

    document.querySelectorAll('#kolb-stepper li').forEach((li, i) => {
        li.classList.toggle('is-active', i === state.stageIndex);
        li.classList.toggle('is-done', i < state.stageIndex);
        if (i === state.stageIndex) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });

    byId('kolb-stage-label').textContent = `Stage ${state.stageIndex + 1} of 4: ${stage.name} (${stage.verb})`;
    byId('reflection-stage-title').textContent = stage.title;
    byId('reflection-question-text').textContent = personalise(scenario.kolb[stage.id]);
    byId('kolb-cue').textContent = stage.cue;

    // Stage 1 already restates the choice inside its question; later stages keep it in view as a reminder.
    const d = lastDecision();
    byId('choice-recap').textContent = state.stageIndex === 0 || !d ? '' : (d.timedOut ? 'Your scenario: time ran out before you chose.' : `Your choice: “${d.choice}”`);

    const chips = byId('starter-chips');
    chips.innerHTML = '';
    stage.starters.forEach(text => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip';
        chip.dataset.starter = text;
        chip.textContent = text;
        chips.appendChild(chip);
    });

    const keywords = byId('keyword-list');
    keywords.innerHTML = stage.keywords.map(k => `<li class="kw">${escapeHTML(k)}</li>`).join('');

    const more = byId('more-prompts');
    more.open = false;
    byId('more-prompts-list').innerHTML = stage.more.map(q => `<li>${escapeHTML(q)}</li>`).join('');

    const answer = byId('reflection-answer');
    answer.value = draft.text;
    setTimeout(() => answer.focus({ preventScroll: true }), 60);

    byId('prev-reflection').style.visibility = state.stageIndex === 0 ? 'hidden' : 'visible';
    const isLastStage = state.stageIndex === KOLB_STAGES.length - 1;
    const isLastScenario = state.scenarioIndex === gameData.scenarios.length - 1;
    byId('next-reflection').textContent = isLastStage ? (isLastScenario ? 'Finish reflection' : 'Finish and go to next scenario') : 'Next';
}

function saveDraft(skipped = false) {
    const scenario = currentScenario();
    const stage = KOLB_STAGES[state.stageIndex];
    const text = skipped ? '' : byId('reflection-answer').value.trim();
    state.drafts[scenario.id][stage.id] = { text, skipped: skipped || text === '' };
}

function goToStage(offset) {
    const next = state.stageIndex + offset;
    if (next < 0) return;
    if (next >= KOLB_STAGES.length) { finishScenarioReflection(); return; }
    state.stageIndex = next;
    renderStage();
}

function skipAllReflection() {
    const scenario = currentScenario();
    KOLB_STAGES.forEach(stage => {
        const existing = state.drafts[scenario.id][stage.id];
        if (!existing || !existing.text) state.drafts[scenario.id][stage.id] = { text: '', skipped: true };
    });
    finishScenarioReflection();
}

function finishScenarioReflection() {
    const scenario = currentScenario();
    const decision = state.decisions.find(d => d.scenarioId === scenario.id);

    // replace anything recorded earlier for this scenario, then write it down in full
    state.reflections = state.reflections.filter(r => r.scenarioId !== scenario.id);
    KOLB_STAGES.forEach(stage => {
        const draft = state.drafts[scenario.id][stage.id] || { text: '', skipped: true };
        state.reflections.push({
            scenarioId: scenario.id,
            scenarioTitle: scenario.title,
            stageId: stage.id,
            stageName: stage.name,
            prompt: scenario.kolb[stage.id].replace('{choice}', decision ? decision.choice : '').replaceAll('{money}', `$${state.scenarioStartMoney}`),
            answer: draft.text,
            skipped: draft.skipped
        });
    });
    const experiment = state.drafts[scenario.id].active_experimentation;
    if (experiment && experiment.text) state.experiments[scenario.id] = experiment.text;

    state.scenarioIndex += 1;
    if (state.scenarioIndex < gameData.scenarios.length) startScenario();
    else showEducationalContent();
}

function insertStarter(text) {
    const answer = byId('reflection-answer');
    const start = answer.selectionStart ?? answer.value.length;
    const end = answer.selectionEnd ?? answer.value.length;
    const before = answer.value.slice(0, start);
    const after = answer.value.slice(end);
    const needsSpace = before.length > 0 && !/\s$/.test(before);
    const insert = (needsSpace ? ' ' : '') + text.replace(' …', ' ');
    answer.value = before + insert + after;
    const caret = (before + insert).length;
    answer.focus();
    answer.setSelectionRange(caret, caret);
}

/* ---------- Summary ---------- */
function sessionCounts() {
    const timedOut = state.decisions.filter(d => d.timedOut).length;
    const answered = state.reflections.filter(r => !r.skipped).length;
    const skipped = state.reflections.filter(r => r.skipped).length;
    return { timedOut, answered, skipped };
}

function effectSummary(consequences) {
    return Object.entries(consequences).filter(([, v]) => v !== 0)
        .map(([k, v]) => `${EFFECT_LABELS[k] || k} ${(k === 'money' || k === 'debt') ? (v > 0 ? '+' : '−') + '$' + Math.abs(v) : signed(v)}`).join(', ');
}

/* Where the family ended up: cash left, debt owed, what the game cost. */
function moneySummary() {
    const family = gameData.familyTypes.find(f => f.id === state.family);
    const start = family ? family.startingResources.money : 0;
    const r = state.resources;
    return { start, cash: r.money, debt: r.debt || 0, cashSpent: start - r.money, stress: r.stress, energy: r.energy };
}
function moneySummaryHTML() {
    const m = moneySummary();
    const cashTone = m.debt > 0 ? 'bad' : (m.cash > 0 ? 'good' : 'neutral');
    const cashWord = m.debt > 0 ? 'in debt' : (m.cash > 0 ? 'kept back' : 'spent it all');
    const debtTone = m.debt > 0 ? 'bad' : 'good';
    return `
        <div class="money-summary card"><div class="card__body">
            <h3 class="t-4">Where you ended up</h3>
            <p class="money-summary-line">You started with $${m.start}. You spent $${m.cashSpent} of it, and took on $${m.debt} of debt.</p>
            <ul class="effects">
                <li class="effect effect--${cashTone}"><span class="effect-arrow" aria-hidden="true">${m.cash > 0 ? '\u25b2' : '\u2013'}</span> <span class="effect-name">Cash left</span> <span class="effect-amount">$${m.cash}</span> <span class="effect-word">${cashWord}</span></li>
                <li class="effect effect--${debtTone}"><span class="effect-arrow" aria-hidden="true">${m.debt > 0 ? '\u25b2' : '\u2013'}</span> <span class="effect-name">Debt owed</span> <span class="effect-amount">$${m.debt}</span> <span class="effect-word">${m.debt > 0 ? 'owed' : 'none'}</span></li>
                <li class="effect"><span class="effect-name">Stress</span> <span class="effect-amount">${m.stress}%</span></li>
                <li class="effect"><span class="effect-name">Energy</span> <span class="effect-amount">${m.energy}%</span></li>
            </ul>
        </div></div>`;
}

function showEducationalContent() {
    stopTimer();
    const summary = byId('decision-patterns');
    let html = moneySummaryHTML() + '<h3 class="t-4">Your decisions and your learning cycle</h3>';
    state.decisions.forEach(d => {
        const reflections = state.reflections.filter(r => r.scenarioId === d.scenarioId);
        const answered = reflections.filter(r => !r.skipped);
        html += `
            <div class="decision-summary">
                <p><strong>${escapeHTML(d.scenarioTitle)}:</strong> ${escapeHTML(d.choice)}${d.timedOut ? ' <span class="tag-note">timer ran out</span>' : ''}</p>
                ${d.moneyLine ? `<p class="consequences-mini money-line money-line--${d.moneyTone || 'neutral'}">${escapeHTML(d.moneyLine)}</p>` : ''}
                <p class="consequences-mini">${escapeHTML(effectSummary(d.consequences))}</p>
                ${answered.length ? `<details class="cycle-details"><summary>Your reflection (${answered.length} of 4 stages)</summary>
                    <dl class="cycle-list">${reflections.map(r => `<dt>${escapeHTML(r.stageName)}</dt><dd>${r.skipped ? '<em>Skipped</em>' : escapeHTML(r.answer)}</dd>`).join('')}</dl></details>` : '<p class="consequences-mini">Reflection skipped.</p>'}
            </div>`;
    });
    const experiments = gameData.scenarios.filter(s => state.experiments[s.id]);
    if (experiments.length) {
        html += `<h3 class="t-4">Experiments you chose to try</h3><ul class="experiment-list">${experiments.map(s => `<li><strong>${escapeHTML(s.title)}:</strong> ${escapeHTML(state.experiments[s.id])}</li>`).join('')}</ul>`;
    }
    summary.innerHTML = html;
    showScreen('educational-content');
}

/* ---------- Export ---------- */
function buildReport() {
    const family = gameData.familyTypes.find(f => f.id === state.family);
    const counts = sessionCounts();
    const m = moneySummary();
    const lines = ['SCARCITY IN PLAY — THE BANDWIDTH TAX SIMULATION', `Family scenario: ${family ? family.title : 'not chosen'}`, `Saved: ${new Date().toLocaleString()}`, `Decisions made: ${state.decisions.length - counts.timedOut} of ${state.decisions.length} (no decision made: ${counts.timedOut})`, `Reflection prompts answered: ${counts.answered} of ${counts.answered + counts.skipped} (skipped: ${counts.skipped})`, `Started with: $${m.start}`, `Cash left: $${m.cash}`, `Debt owed: $${m.debt}`, `Cash spent: $${m.cashSpent}`, `Final stress: ${m.stress}%`, `Final energy: ${m.energy}%`, ''];
    state.decisions.forEach(d => {
        lines.push(`SCENARIO: ${d.scenarioTitle}`, `Choice: ${d.choice}${d.timedOut ? ' (timer ran out)' : ''}`, `Effects: ${effectSummary(d.consequences) || 'none'}`);
        if (d.moneyLine) lines.push(d.moneyLine);
        state.reflections.filter(r => r.scenarioId === d.scenarioId).forEach(r => {
            lines.push('', `  [${r.stageName}]`, `  Prompt: ${r.prompt}`, `  Answer: ${r.skipped ? '(skipped)' : r.answer}`);
        });
        lines.push('', '-----', '');
    });
    return lines.join('\n');
}

function saveFile(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function setExportStatus(text) { byId('export-status').textContent = text; }

function downloadText() {
    saveFile('scarcity-in-play-reflections.txt', buildReport(), 'text/plain;charset=utf-8');
    setExportStatus('Saved scarcity-in-play-reflections.txt to your downloads.');
}
function downloadJSON() {
    const data = { tool: 'Scarcity in Play — The Bandwidth Tax Simulation', family: state.family, decisions: state.decisions, reflections: state.reflections, experiments: state.experiments, counts: sessionCounts(), saved: new Date().toISOString() };
    saveFile('scarcity-in-play-session.json', JSON.stringify(data, null, 2), 'application/json');
    setExportStatus('Saved scarcity-in-play-session.json to your downloads.');
}
function printSummary() {
    byId('print-summary-body').textContent = buildReport();
    document.body.classList.add('printing');
    window.print();
}
function emailReflections() {
    const report = buildReport();
    const to = 'suhaimizainalshah@gmail.com';
    const subject = encodeURIComponent('Scarcity in Play — session data');
    const fits = encodeURIComponent(report).length < 1700;     // long mailto links get cut off by many mail apps
    if (fits) {
        window.location.href = `mailto:${to}?subject=${subject}&body=${encodeURIComponent(report)}`;
        setExportStatus('Your email app should open with your reflections filled in.');
    } else {
        saveFile('scarcity-in-play-reflections.txt', report, 'text/plain;charset=utf-8');
        window.location.href = `mailto:${to}?subject=${subject}&body=${encodeURIComponent('Hello,\n\nMy reflections are attached (scarcity-in-play-reflections.txt).\n')}`;
        setExportStatus('Your reflections were too long for an email body, so they were saved as scarcity-in-play-reflections.txt. Please attach that file to the email that just opened.');
    }
}

/* ---------- Restart ---------- */
function restartGame() {
    stopTimer();
    state = freshState();
    document.querySelectorAll('.family-card').forEach(c => { c.classList.remove('selected'); c.setAttribute('aria-checked', 'false'); });
    byId('family-continue-btn').disabled = true;
    byId('family-hint').textContent = 'Choose a family to continue.';
    byId('feedback-area').innerHTML = '';
    setExportStatus('');
    showScreen('welcome-screen');
}

/* ---------- Utilities ---------- */
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Floating jump buttons: one fixed pair for the whole app ---------- */
function updateJumpButtons() {
    const wrap = byId('jump-buttons');
    if (!wrap) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const y = window.scrollY || 0;
    wrap.hidden = maxScroll <= 0 || y <= 200;              // only once the page has scrolled
    byId('jump-top').hidden = y <= 0;                       // at the very top, hide ↑
    byId('jump-bottom').hidden = y >= maxScroll - 2;        // at the very bottom, hide ↓
}
function jumpTo(top) {
    window.scrollTo({ top: top ? 0 : document.documentElement.scrollHeight, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
}
window.addEventListener('scroll', updateJumpButtons, { passive: true });
window.addEventListener('resize', updateJumpButtons);

/* ---------- Wiring: every control is bound exactly once, here ---------- */
const ACTIONS = {
    'start': () => showScreen('family-selection'),
    'back-welcome': () => showScreen('welcome-screen'),
    'go-welcome': () => { stopTimer(); showScreen('welcome-screen'); },
    'toggle-theme': () => {
        const current = document.documentElement.getAttribute('data-color-scheme') || 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
    },
    'jump-top': () => jumpTo(true),
    'jump-bottom': () => jumpTo(false),
    'continue-family': () => { if (state.family) startScenario(); },
    'continue-reflection': () => startReflection(),
    'prev-stage': () => { saveDraft(); goToStage(-1); },
    'next-stage': () => { saveDraft(); goToStage(1); },
    'skip-stage': () => { saveDraft(true); goToStage(1); },
    'skip-reflection': () => skipAllReflection(),
    'show-group-discussion': () => showScreen('group-discussion'),
    'show-resources': () => showScreen('support-resources'),
    'restart': () => restartGame(),
    'download-text': () => downloadText(),
    'download-json': () => downloadJSON(),
    'print-summary': () => printSummary(),
    'email': () => emailReflections()
};

document.addEventListener('click', event => {
    const action = event.target.closest('[data-action]');
    if (action && ACTIONS[action.dataset.action]) { ACTIONS[action.dataset.action](); return; }

    const decision = event.target.closest('.decision-btn');
    if (decision && !decision.disabled) { makeDecision(Number(decision.dataset.index)); return; }

    const chip = event.target.closest('.chip');
    if (chip) { insertStarter(chip.dataset.starter); return; }

    const card = event.target.closest('.family-card');
    if (card) selectFamily(card.dataset.family);
});

document.addEventListener('keydown', event => {
    const card = event.target.closest && event.target.closest('.family-card');
    if (card && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        selectFamily(card.dataset.family);
    }
});

// If any image fails to load, hide it (and its caption) instead of showing a broken-image icon
document.addEventListener('error', event => {
    const el = event.target;
    if (el && el.tagName === 'IMG') (el.closest('figure') || el).classList.add('hidden');
}, true);

// Printing: show only the filled-in summary, then restore the game view
window.addEventListener('afterprint', () => document.body.classList.remove('printing'));

// Theme: apply the saved choice (or the system preference) before first paint matters
initTheme();
updateJumpButtons();

// Offline: install the service worker so the simulation works after one visit
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => { /* offline support is a bonus, not a requirement */ });
    });
}
