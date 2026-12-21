/* Transparent, rule-based engines. Every recommendation carries a human-readable reason. */
window.MG = window.MG || {};

MG.engine = {};

/* ---------- Personalised daily routine ---------- */
MG.engine.needsFor = (state, input = {}) => {
  const c = input.checkin || MG.store.todayCheckin();
  const needs = [];
  const reasons = [];
  if (c) {
    if (c.stress >= 4) { needs.push('stress', 'anxiety'); reasons.push(`You rated stress ${c.stress}/5 today`); }
    if (c.mood <= 2) { needs.push('low'); reasons.push('You said today feels low'); }
    (c.tags || []).forEach((t) => {
      const map = { Exams: 'exams', Sleep: 'sleep', Loneliness: 'lonely', Family: 'family', Career: 'career' };
      if (map[t]) { needs.push(map[t]); reasons.push(`You tagged "${t}"`); }
    });
  }
  const ev = MG.engine.nextEvent(state);
  if (ev && ev.days >= 0 && ev.days <= 7 && ['exam', 'result', 'backlog'].includes(ev.journey)) { needs.push('exams'); reasons.push(`${ev.title} is in ${ev.days === 0 ? 'less than a day' : ev.days + ' days'}`); }
  (state.profile.goals || []).forEach((g) => needs.push(g === 'confidence' ? 'confidence' : g === 'focus' ? 'focus' : g));
  if (state.profile.goals?.length) reasons.push('Your goals: ' + state.profile.goals.map((g) => MG.data.goals.find((x) => x.id === g)?.label.toLowerCase()).filter(Boolean).join(', '));
  if (!needs.length) needs.push('any');
  return { needs, reasons };
};

MG.engine.scoreExercise = (state, ex, needs, exclude = []) => {
  if (exclude.includes(ex.id)) return -99;
  let s = 0;
  needs.forEach((n, i) => { if (ex.tags.includes(n)) s += i < 3 ? 3 : 1; });
  if (ex.tags.includes('any')) s += 0.5;
  const fb = state.exFeedback[ex.id];
  if (fb) s += fb.up * 1.5 - fb.down * 3;
  if (state.profile.pinnedExercise === ex.id) s += 2;
  const yesterday = MG.date.key(MG.date.addDays(-1));
  if (state.practice.some((p) => p.id === ex.id && p.date === yesterday)) s -= 1.5;
  return s;
};

MG.engine.pickExercises = (state, needs, count, { maxSecs = 999, exclude = [] } = {}) => {
  return MG.data.exercises
    .filter((e) => e.secs <= maxSecs && e.kind !== 'action')
    .map((e) => ({ e, s: MG.engine.scoreExercise(state, e, needs, exclude) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, count)
    .map((x) => x.e);
};

MG.engine.routine = (state, minutes = state.profile.session || 3) => {
  const { needs, reasons } = MG.engine.needsFor(state);
  const primary = needs.find((n) => MG.data.reflections[n]) || 'any';
  const steps = [{ type: 'checkin', title: 'Emotional check-in', secs: 30, sub: 'Mood, stress and what\'s on your mind' }];
  if (minutes === 1) {
    const [ex] = MG.engine.pickExercises(state, needs, 1, { maxSecs: 45 });
    steps.push({ type: 'exercise', id: ex.id, title: ex.title, secs: ex.secs, sub: ex.why });
  } else {
    const exs = MG.engine.pickExercises(state, needs, minutes === 5 ? 2 : 1, { maxSecs: 70 });
    exs.forEach((ex) => steps.push({ type: 'exercise', id: ex.id, title: ex.title, secs: ex.secs, sub: ex.why }));
    steps.push({ type: 'reflection', key: primary, title: 'Guided reflection', secs: 60, sub: MG.data.reflections[primary] });
    const act = needs.find((n) => MG.data.actions[n]) || 'any';
    steps.push({ type: 'action', key: act, title: 'One real-world action', secs: 0, sub: MG.data.actions[act], optional: true });
  }
  return { steps, reasons: reasons.length ? reasons : ['No check-in yet today, so this is a balanced starter routine'] };
};

MG.engine.nextEvent = (state) => {
  return state.events
    .map((e) => ({ ...e, days: MG.date.daysUntil(e.date) }))
    .filter((e) => e.days >= -1)
    .sort((a, b) => a.days - b.days)[0];
};

/* ---------- Ghar Talk branching engine ---------- */
MG.engine.ghar = {
  resolve(line, g) {
    let out = line.replace(/\{g:([^|}]*)\|([^}]*)\}/g, (_, m, f) => (g === 'f' ? f : m));
    if (g === 'f') MG.data.personaFemaleSwaps.forEach(([a, b]) => { out = out.split(a).join(b); });
    return out;
  },
  start(scenario, style) {
    const p = MG.data.personas[style];
    return { scenario, style, openness: p.start, turn: 0, log: [{ who: 'char', text: scenario.opener }], choices: [], startedAt: Date.now() };
  },
  delta(type, openness) {
    const d = { ack: 15, feel: 10, assert: openness >= 40 ? 9 : 4, boundary: openness >= 35 ? 7 : 2, defensive: -20, withdraw: -6 };
    return d[type] ?? 0;
  },
  choose(session, { text, type, alternatives = [], free = false }) {
    const persona = MG.data.personas[session.style];
    session.openness = Math.max(0, Math.min(100, session.openness + this.delta(type, session.openness)));
    const band = session.openness >= 50 ? 'open' : 'closed';
    const reply = this.resolve(persona.lines[type][band], session.scenario.g);
    session.choices.push({ text, type, free, alternatives, opennessAfter: session.openness });
    session.log.push({ who: 'me', text, type });
    session.log.push({ who: 'char', text: reply });
    session.turn++;
    return reply;
  },
  done(session) { return session.turn >= session.scenario.turns.length; },
  classify(text) {
    const t = text.toLowerCase();
    if (/(you never|you always|aap kabhi|aap hamesha|tum kabhi|tum hamesha|tujhe toh|aapko kya pata|shut up|chup raho|whatever|stupid|pagal)/.test(t)) return 'defensive';
    if (/^(ok|okay|theek hai|fine|kuch nahi|chhodo|forget it|rehne do|nothing)\b/.test(t) || t.length < 6) return 'withdraw';
    if (/(don'?t|please (don'?t|stop)|mat kar|mat karo|not okay with|my line|space chahiye|need space|limit|boundary|nahi chalega)/.test(t)) return 'boundary';
    if (/(i feel|feel kar|feel ho|lagta hai|lag raha|hurt|scared|darr|upset|sad|anxious|tired|drained|akela|alone|low)/.test(t)) return 'feel';
    if (/(i understand|i know|i get|samajh|fikar|worry|you care|thank|aapki baat|your side|makes sense)/.test(t)) return 'ack';
    return 'assert';
  },
  feedback(session) {
    const types = session.choices.map((c) => c.type);
    const n = (t) => types.filter((x) => x === t).length;
    const longFree = session.choices.some((c) => c.free && c.text.split(/\s+/).length >= 8);
    const clamp = (v) => Math.max(5, Math.min(100, Math.round(v)));
    const hasBoundaryOption = session.scenario.turns.some((turn) => turn.some((o) => o.type === 'boundary'));
    const dims = [
      { key: 'clarity', label: 'Clarity', score: clamp(40 + 20 * n('assert') + 10 * n('ack') + (longFree ? 10 : 0) - 15 * n('withdraw')),
        tip: n('assert') ? 'You said what you wanted in specific terms.' : 'Try naming one specific thing you want, like a time, a change, or a request.' },
      { key: 'emotion', label: 'Emotional expression', score: clamp(30 + 30 * n('feel') + 10 * n('boundary') - 10 * n('defensive')),
        tip: n('feel') ? 'You named how you feel, which helps people understand what\'s at stake.' : 'A short "I feel…" line often softens the other person.' },
      { key: 'assert', label: 'Assertiveness', score: clamp(35 + 20 * n('assert') + 20 * n('boundary') - 20 * n('withdraw') - 10 * n('defensive')),
        tip: n('withdraw') ? 'You pulled back at least once. That\'s allowed, and you can also say "Can we continue later?"' : n('defensive') ? 'Assertive isn\'t the same as attacking. Calm and firm works better.' : 'You stayed steady without attacking.' },
      { key: 'boundary', label: 'Boundary setting', score: n('boundary') ? clamp(75 + 10 * n('boundary')) : hasBoundaryOption ? 35 : null,
        tip: n('boundary') ? 'You set a clear limit while staying respectful.' : hasBoundaryOption ? 'There was a chance to name a limit here, like "Please don\'t…" or "I need…".' : 'This conversation didn\'t really call for a boundary.' },
    ];
    const alternatives = session.choices
      .map((c, i) => ({ ...c, i }))
      .filter((c) => c.type === 'defensive' || c.type === 'withdraw')
      .map((c) => ({ said: c.text, type: c.type, tryInstead: c.alternatives.filter((a) => !['defensive', 'withdraw'].includes(a.type)).map((a) => a.t) }));
    const o = session.openness;
    const outcome = o >= 65 ? { tone: 'good', title: 'They seemed open by the end', text: 'In this practice run, the character softened as you spoke.' }
      : o >= 40 ? { tone: 'mid', title: 'Partly heard. The door is still open', text: 'Real conversations like this often take more than one try.' }
      : { tone: 'low', title: 'This one stayed tough', text: 'That happens, and it doesn\'t mean you did badly. Try a different approach or another character style.' };
    return { dims, alternatives, outcome };
  },
  script(session) {
    const good = session.choices.filter((c) => !['defensive', 'withdraw'].includes(c.type)).map((c) => '• ' + c.text);
    return session.scenario.script + (good.length ? '\n\nLines that worked for you in practice:\n' + good.join('\n') : '');
  },
  customScenario({ who, relation, say, fear }) {
    const g = /mummy|maa|mom|mother|ma'am|didi|sister|aunt/i.test(who) ? 'f' : 'm';
    const styleByRel = { parent: 'strict', professor: 'strict', friend: 'dismissive', partner: 'overprotective', roommate: 'distant', other: 'worried' };
    const sayTxt = (say || 'there\'s something I need to tell you.').trim();
    return {
      id: 'custom', cat: 'custom', title: 'Your conversation', sub: `With ${who}`, who, g, style: styleByRel[relation] || 'worried', custom: true,
      opener: fear && fear.trim() ? fear.trim() : 'Haan, bolo. Kya baat hai?',
      turns: [
        [{ t: `There's something I've been wanting to tell you. ${sayTxt}`, type: 'feel' }, { t: `${sayTxt} I've thought about this a lot.`, type: 'assert' }, { t: 'Actually, kuch nahi. Baad mein.', type: 'withdraw' }],
        [{ t: 'I get why you might see it differently.', type: 'ack' }, { t: 'I\'m not asking you to agree right away. Just hear me out, please.', type: 'boundary' }, { t: 'You never listen to me anyway.', type: 'defensive' }],
        [{ t: 'Can we figure out a next step together?', type: 'assert' }, { t: 'It means a lot that you\'re listening.', type: 'feel' }, { t: 'Forget it.', type: 'withdraw' }],
      ],
      script: `${who}, there's something I've been wanting to tell you. ${sayTxt} I'm not asking you to agree right away, just to hear me out. Can we figure out a next step together?`,
    };
  },
};

/* ---------- Pattern recognition (observations, not assessments) ---------- */
MG.engine.insights = (state) => {
  const out = [];
  const cs = state.checkins;
  if (cs.length < 4) return out;
  const avg = (a) => a.reduce((s, x) => s + x, 0) / a.length;
  const overall = avg(cs.map((c) => c.mood));

  const byDay = {};
  cs.forEach((c) => { const d = MG.date.weekday(c.date); (byDay[d] = byDay[d] || []).push(c.mood); });
  const days = Object.entries(byDay).filter(([, v]) => v.length >= 2).map(([d, v]) => ({ d: +d, a: avg(v) }));
  if (days.length >= 3) {
    const low = days.sort((x, y) => x.a - y.a)[0];
    if (low.a <= overall - 0.6) out.push({ id: 'weekday-' + low.d, text: `Your mood tends to dip on ${MG.date.WD[low.d]}days.`, detail: `Average ${low.a.toFixed(1)}/5 on ${MG.date.WD[low.d]}days vs ${overall.toFixed(1)}/5 overall.`, action: { label: 'Plan something kind for that day', go: 'toolkit/exercises' } });
  }

  const examEvents = state.events.filter((e) => ['exam', 'result', 'backlog'].includes(e.journey));
  if (examEvents.length) {
    const pre = [], other = [];
    cs.forEach((c) => {
      const near = examEvents.some((e) => { const diff = (new Date(e.date) - new Date(c.date)) / 864e5; return diff >= 0 && diff <= 7; });
      (near ? pre : other).push(c.stress);
    });
    if (pre.length >= 2 && other.length >= 2 && avg(pre) - avg(other) >= 0.8) {
      const next = examEvents.filter((e) => MG.date.daysUntil(e.date) >= 0).sort((a, b) => a.date.localeCompare(b.date))[0];
      out.push({ id: 'pre-exam', text: 'You\'ve reported feeling more stressed in the week before exams.', detail: `Average stress ${avg(pre).toFixed(1)}/5 in the 7 days before exam events, vs ${avg(other).toFixed(1)}/5 at other times.`, action: { label: next ? `Prepare a plan for ${next.title}` : 'Prepare a plan for your next exam', go: next ? 'toolkit/events/' + next.id : 'toolkit/events' } });
    }
  }

  const tagCount = {};
  cs.forEach((c) => (c.tags || []).forEach((t) => { tagCount[t] = (tagCount[t] || 0) + 1; }));
  const topTag = Object.entries(tagCount).sort((a, b) => b[1] - a[1])[0];
  if (topTag && topTag[1] >= 3) {
    const go = { Family: 'ghar', Exams: 'toolkit/events', Sleep: 'toolkit/exercises', Loneliness: 'toolkit/circle', Career: 'ghar', Friends: 'ghar' }[topTag[0]] || 'saathi';
    out.push({ id: 'tag-' + topTag[0], text: `"${topTag[0]}" comes up most often in your check-ins.`, detail: `Tagged ${topTag[1]} times in ${cs.length} check-ins.`, action: { label: 'See related tools', go } });
  }

  const sleepTagged = cs.filter((c) => (c.tags || []).includes('Sleep'));
  if (sleepTagged.length >= 3) {
    const diff = overall - avg(sleepTagged.map((c) => c.mood));
    if (diff >= 0.6) out.push({ id: 'sleep-mood', text: 'Days you mention sleep tend to be lower-mood days.', detail: `Average mood ${avg(sleepTagged.map((c) => c.mood)).toFixed(1)}/5 on those days.`, action: { label: 'Try the 4-7-8 wind-down', exercise: '478' } });
  }

  const helpful = Object.entries(state.exFeedback).filter(([, f]) => f.up >= 2).sort((a, b) => b[1].up - a[1].up)[0];
  if (helpful) {
    const ex = MG.data.exercises.find((e) => e.id === helpful[0]);
    if (ex) out.push({ id: 'helpful-' + ex.id, text: `You've rated "${ex.title}" as helpful ${helpful[1].up} times.`, detail: 'Pinning it makes it show up more often in your daily routine.', action: { label: state.profile.pinnedExercise === ex.id ? 'Pinned' : 'Pin to my routine', pin: ex.id } });
  }

  if (state.who5.length >= 2) {
    const a = state.who5[0].score, b = state.who5[state.who5.length - 1].score;
    if (Math.abs(b - a) >= 8) out.push({ id: 'who5', text: `Your self-reported wellbeing score has gone ${b > a ? 'up' : 'down'} from ${a} to ${b}.`, detail: b > a ? 'Worth noticing what has been helping.' : 'If this continues, talking to a counsellor could help. That\'s not a diagnosis, just a nudge.', action: b > a ? null : { label: 'Talk to a real person', support: true } });
  }
  return out.filter((i) => state.insightFb[i.id] !== 'dismissed');
};

/* ---------- Thought Dump organiser (runs only with explicit permission) ---------- */
MG.engine.organise = (text) => {
  const L = MG.data.lexicon;
  const sentences = text.split(/(?<=[.!?\n])\s+/).map((s) => s.trim()).filter(Boolean);
  const feelings = Object.entries(L.emotions).filter(([, r]) => r.test(text)).map(([k]) => k);
  const topics = Object.entries(L.topics).filter(([, r]) => r.test(text)).map(([k]) => k);
  const concerns = sentences.filter((s) => L.worry.test(s) || Object.values(L.topics).some((r) => r.test(s))).slice(0, 4);
  const control = sentences.filter((s) => L.control.test(s)).slice(0, 4);
  const next = MG.engine.tipsFor(topics).slice(0, 2);
  if (feelings.includes('lonely') || feelings.includes('sad')) next.push('Tell one person you trust how this week has been.');
  return { feelings, topics, concerns, control, next };
};

MG.engine.tips = {
  exams: ['Break tomorrow into three 25-minute blocks and start with the easiest one.', 'List the three topics most likely to come up and revise only those today.'],
  family: ['Write the one thing you want them to understand, then practise it in Ghar Talk.', 'Pick a calm moment this week, not in the middle of an argument.'],
  friends: ['Send one honest message: "Hey, can we talk about what happened?"', 'Decide what you need: an apology, a change, or just to be heard.'],
  relationship: ['Write down what you need from this relationship, in one line.', 'Talk about it in person or on a call, not over text.'],
  career: ['List three options and one person you could ask about each.', 'Try one small experiment this week, like a free online module.'],
  sleep: ['Keep the same wake-up time for the next five days.', 'Put your phone out of arm\'s reach 20 minutes before bed.'],
  roommate: ['Ask for two minutes and suggest one specific change.', 'Agree on a one-week trial, then check in.'],
  money: ['Write down exactly what\'s due and when.', 'Ask the accounts or scholarship office about instalments.'],
  body: ['Mute one account that triggers comparison, for a week.', 'Write one thing your body let you do today.'],
  default: ['Write the problem in one sentence, then one tiny next step.', 'Tell one person you trust what\'s going on.'],
};
MG.engine.tipsFor = (topics) => {
  const out = [];
  topics.forEach((t) => (MG.engine.tips[t] || []).forEach((x) => out.push(x)));
  return out.length ? out : [...MG.engine.tips.default];
};

/* ---------- Progress: practice days, skills, achievements ---------- */
MG.engine.practiceDays = (state, days = 7) => {
  const set = new Set([...state.practice.map((p) => p.date), ...state.checkins.map((c) => c.date)]);
  const out = [];
  for (let i = days - 1; i >= 0; i--) { const k = MG.date.key(MG.date.addDays(-i)); out.push({ key: k, on: set.has(k) }); }
  return out;
};

MG.engine.skills = (state) => {
  const s = { awareness: 0, calm: 0, communication: 0, connection: 0 };
  s.awareness += state.checkins.length + state.journal.length;
  state.practice.forEach((p) => {
    if (p.kind === 'exercise') { const ex = MG.data.exercises.find((e) => e.id === p.id); if (ex) s[ex.skill] += 1; }
    if (p.kind === 'reflection') s.awareness += 1;
    if (p.kind === 'ghar') s.communication += 2;
    if (p.kind === 'friend' || p.kind === 'reachout') s.connection += 2;
    if (p.kind === 'parent') s.communication += 1;
    if (p.kind === 'action') s.connection += 1;
  });
  return Object.entries(s).map(([k, v]) => ({ key: k, label: { awareness: 'Self-awareness', calm: 'Calm under pressure', communication: 'Communication', connection: 'Connection' }[k], value: v, level: Math.floor(v / 5) + 1, pct: ((v % 5) / 5) * 100 }));
};

MG.engine.achievements = (state) => {
  const days = new Set(state.practice.map((p) => p.date)).size;
  const ex = state.practice.filter((p) => p.kind === 'exercise');
  const list = [
    { id: 'first-reflection', title: 'First Reflection', desc: 'Wrote a journal entry or reflection', got: state.journal.length > 0 || state.practice.some((p) => p.kind === 'reflection') },
    { id: 'communication', title: 'Communication Builder', desc: 'Completed 3 Ghar Talk practices', got: state.gharHistory.length >= 3, progress: `${Math.min(3, state.gharHistory.length)}/3` },
    { id: 'boundary', title: 'Boundary Setter', desc: 'Set a clear boundary in a rehearsal', got: state.gharHistory.some((g) => g.types.includes('boundary')) },
    { id: 'consistent', title: 'Consistent Practice', desc: 'Practised on 5 different days (any 5, no streak needed)', got: days >= 5, progress: `${Math.min(5, days)}/5` },
    { id: 'friend', title: 'Supportive Friend', desc: 'Finished 2 Help a Friend scenarios', got: Object.keys(state.friendDone).length >= 2, progress: `${Math.min(2, Object.keys(state.friendDone).length)}/2` },
    { id: 'self-aware', title: 'Self-Awareness Explorer', desc: 'Checked in 7 times, whatever the mood', got: state.checkins.length >= 7, progress: `${Math.min(7, state.checkins.length)}/7` },
    { id: 'calm', title: 'Calm Builder', desc: 'Completed 5 calming exercises', got: ex.filter((p) => MG.data.exercises.find((e) => e.id === p.id)?.skill === 'calm').length >= 5 },
    { id: 'bridge', title: 'Bridge Builder', desc: 'Explored 3 Parent Bridge lessons', got: Object.keys(state.parentViewed).length >= 3 },
  ];
  return list;
};

MG.engine.who5Questions = [
  'I have felt cheerful and in good spirits',
  'I have felt calm and relaxed',
  'I have felt active and vigorous',
  'I woke up feeling fresh and rested',
  'My daily life has been filled with things that interest me',
];
