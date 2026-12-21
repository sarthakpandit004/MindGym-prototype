/* Progress (insights, charts, skills, achievements) and Settings (profile, privacy, data, safety) */
(() => {
  const S = () => MG.store.get();
  const { icon, esc } = MG;

  /* ================= PROGRESS ================= */
  MG.screens.progress = () => {
    const st = S();
    const cs = st.checkins;
    const week = MG.engine.practiceDays(st, 7);
    const weekPractice = st.practice.filter((p) => MG.date.daysUntil(p.date) > -7);
    const insights = MG.engine.insights(st);
    const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0);

    // 14-day mood & stress line
    const days14 = [...Array(14)].map((_, i) => MG.date.key(MG.date.addDays(i - 13)));
    const byDate = Object.fromEntries(cs.map((c) => [c.date, c]));
    const mood = days14.map((d) => byDate[d]?.mood ?? null), stress = days14.map((d) => byDate[d]?.stress ?? null);
    const examMarkers = st.events.filter((e) => days14.includes(e.date)).map((e) => ({ i: days14.indexOf(e.date), label: e.title.split(' ')[0] }));

    // weekday averages
    const wd = [0, 1, 2, 3, 4, 5, 6].map((d) => { const v = cs.filter((c) => MG.date.weekday(c.date) === d).map((c) => c.mood); return v.length ? +avg(v).toFixed(1) : null; });
    // concerns
    const tagCount = {}; cs.forEach((c) => (c.tags || []).forEach((t) => { tagCount[t] = (tagCount[t] || 0) + 1; }));
    const concerns = Object.entries(tagCount).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([label, value]) => ({ label, value }));
    // helpful exercises
    const helpful = Object.entries(st.exFeedback).filter(([, f]) => f.up).sort((a, b) => b[1].up - a[1].up).slice(0, 4)
      .map(([id, f]) => ({ label: MG.data.exercises.find((e) => e.id === id)?.title || id, value: f.up }));

    const skills = MG.engine.skills(st), ach = MG.engine.achievements(st);
    const days28 = MG.engine.practiceDays(st, 28);
    const lastWho = st.who5[st.who5.length - 1];
    const enough = cs.length >= 4;

    return { html: `
      <span class="eyebrow">Your progress</span><h1 class="mt4">How things have been</h1>
      ${st.settings.breakMode ? `<div class="card tint-lav mt12 small">${icon('pause', 'sm')} Break mode is on. No reminders, no progress nudges. Take all the time you need.</div>` : ''}
      <div class="card mt16"><h2>This week</h2>
        <div class="grid3 mt12">
          <div class="kpi" style="padding:0"><b>${week.filter((d) => d.on).length}</b><span>days you showed up</span></div>
          <div class="kpi" style="padding:0"><b>${weekPractice.filter((p) => p.kind === 'exercise').length}</b><span>exercises</span></div>
          <div class="kpi" style="padding:0"><b>${weekPractice.filter((p) => ['ghar', 'friend', 'parent', 'reachout'].includes(p.kind)).length}</b><span>conversation skills</span></div>
        </div>
        <div class="day-dots mt12" aria-label="Practice this week">${week.map((d) => `<span class="${d.on ? 'on' : ''}" title="${MG.date.fmt(d.key)}"></span>`).join('')}</div>
        <p class="small sub mt8">Any day counts. Missing a day doesn't reset anything.</p>
      </div>

      <div class="section-title" data-tour="insights"><h2>Patterns we noticed</h2><span class="pill">Observations</span></div>
      ${enough ? (insights.length ? insights.map((ins) => {
        const fb = st.insightFb[ins.id];
        const a = ins.action;
        return `<div class="card">
          <p><b>${esc(ins.text)}</b></p><p class="sub small mt4">${esc(ins.detail)}</p>
          ${fb === 'confirmed' ? `<p class="small mt8" style="color:var(--sage)">${icon('check', 'sm')} You said this sounds right.</p>` : ''}
          ${fb && fb.note ? `<p class="small mt8 ink2">Your correction: "${esc(fb.note)}"</p>` : ''}
          <div class="row wrap mt12" style="gap:8px">
            ${a ? `<button class="btn soft sm" data-act="insight-action" data-id="${ins.id}">${esc(a.label)}</button>` : ''}
            ${fb !== 'confirmed' ? `<button class="btn ghost sm" data-act="insight-fb" data-id="${ins.id}" data-v="confirmed">Sounds right</button>` : ''}
            <button class="btn ghost sm" data-act="insight-correct" data-id="${ins.id}">Not quite</button>
            <button class="btn ghost sm" data-act="insight-fb" data-id="${ins.id}" data-v="dismissed" aria-label="Dismiss this observation">Dismiss</button>
          </div></div>`;
      }).join('') : '<div class="empty">No clear patterns yet, or you\'ve dismissed them. That\'s fine.</div>')
      : `<div class="empty">After a few check-ins, MindGym can point out patterns you might find useful. (${cs.length}/4)</div>`}
      <p class="small sub">These are observations from your own check-ins, not clinical assessments. You can confirm, correct or dismiss each one.</p>

      ${cs.length ? `<div class="card mt16"><h2>Mood & stress · last 14 days</h2>
        ${MG.chart.line({ series: [{ data: mood, color: 'var(--accent)' }, { data: stress, color: 'var(--lav)', dash: true }], labels: days14.map((d) => MG.date.fmt(d, { day: 'numeric', month: 'short' })), markers: examMarkers })}
        <div class="legend"><span><i style="background:var(--accent)"></i>Mood</span><span><i style="background:var(--lav)"></i>Stress</span></div>
        <p class="small sub mt8">Gaps are days without a check-in. That's normal.</p></div>` : ''}

      ${cs.length >= 7 ? `<div class="dash-2b" style="grid-template-columns:1fr">
        <div class="card"><h2>Mood by weekday</h2>${MG.chart.bars({ values: wd, labels: MG.date.WD.map((d) => d.slice(0, 2)), max: 5 })}</div>
        ${concerns.length ? `<div class="card"><h2>What comes up most</h2>${MG.chart.hbars(concerns, { color: 'var(--amber)' })}</div>` : ''}
      </div>` : ''}

      ${helpful.length ? `<div class="card mt16"><h2>What's helped you</h2>${MG.chart.hbars(helpful, { color: 'var(--sage)', fmt: (v) => v + '× helpful' })}</div>` : ''}

      <div class="card mt16"><div class="row between"><div><h2>Wellbeing check</h2><p class="sub small">WHO-5 · 5 questions · every 2 weeks is plenty</p></div><button class="btn soft sm" data-act="who5">${lastWho ? 'Retake' : 'Take it'}</button></div>
        ${st.who5.length ? `<div class="row mt12" style="gap:16px">${st.who5.slice(-4).map((w) => `<div class="kpi" style="padding:0"><b>${w.score}</b><span>${MG.date.fmt(w.date)}</span></div>`).join('')}</div>` : ''}
        <p class="small sub mt8">A self-reported score out of 100. Not a diagnosis.</p></div>

      <div class="section-title"><h2>Skills you're building</h2></div>
      <div class="card">${skills.map((s) => `<div class="skill"><div class="row between"><b class="small">${s.label}</b><span class="sub small">Level ${s.level}</span></div><div class="progress-bar"><i style="width:${s.pct}%"></i></div></div>`).join('')}</div>

      <div class="section-title"><h2>Achievements</h2><span class="sub small">${ach.filter((a) => a.got).length}/${ach.length}</span></div>
      <div class="grid2">${ach.map((a) => `<div class="card" style="${a.got ? '' : 'opacity:.6'}"><span class="ico-tile ${a.got ? 'sage' : ''}">${icon(a.got ? 'star' : 'lock', 'sm')}</span><h3 class="mt8">${a.title}</h3><p class="sub small">${a.desc}</p>${!a.got && a.progress ? `<span class="pill mt8">${a.progress}</span>` : ''}</div>`).join('')}</div>
      <p class="small sub mt8">MindGym rewards practice, never "good" moods. Logging a hard day counts exactly the same.</p>

      <div class="card mt16"><h2>Last 4 weeks</h2><div class="day-dots mt12" aria-label="Practice in the last 4 weeks">${days28.map((d) => `<span class="${d.on ? 'on' : ''}" title="${MG.date.fmt(d.key)}"></span>`).join('')}</div>
        <p class="small sub mt8">No streaks to lose. Need a pause? <button class="link" data-go="settings">Turn on break mode</button></p></div>` };
  };

  Object.assign(MG.actions, {
    'insight-fb'(el) { S().insightFb[el.dataset.id] = el.dataset.v; MG.toast(el.dataset.v === 'dismissed' ? 'Dismissed. We won\'t show this again.' : 'Thanks for confirming'); MG.render(); },
    'insight-correct'(el) {
      const id = el.dataset.id;
      const sh = MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">Help MindGym get it right</span><h1 class="mt4">What's off?</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
        <div class="chips">${['Wrong reason', 'It was a one-off', 'Not relevant to me'].map((c) => `<button class="chip" data-c="${c}">${c}</button>`).join('')}</div>
        <label class="field" for="ic-note">In your words (optional)</label><textarea id="ic-note" placeholder="e.g. Mondays are low because of 8 a.m. labs, not mood"></textarea>
        <button class="btn accent block mt12" id="ic-save">Save correction</button>`, { label: 'Correct insight' });
      sh.querySelectorAll('[data-c]').forEach((b) => b.onclick = () => { sh.querySelector('#ic-note').value = b.dataset.c; });
      sh.querySelector('#ic-save').onclick = () => { S().insightFb[id] = { note: sh.querySelector('#ic-note').value.trim() || 'Not quite right' }; MG.sheet.close(true); MG.toast('Correction saved'); MG.render(); };
    },
    'insight-action'(el) {
      const ins = MG.engine.insights(S()).find((i) => i.id === el.dataset.id);
      const a = ins?.action; if (!a) return;
      if (a.go) MG.go(a.go);
      else if (a.exercise) MG.openExercise(a.exercise);
      else if (a.pin) { S().profile.pinnedExercise = a.pin; MG.store.save(); MG.toast('Pinned. It\'ll appear more often in your routine.'); MG.render(); }
      else if (a.support) MG.actions.support();
    },
    who5() {
      const Q = MG.engine.who5Questions, ans = Array(Q.length).fill(null);
      const opts = ['At no time', 'Some of the time', 'Less than half', 'More than half', 'Most of the time', 'All of the time'];
      const draw = () => {
        const sh = MG.sheet.el(); if (!sh) return;
        sh.querySelector('#w5').innerHTML = Q.map((q, i) => `<div class="mt16"><p><b>${i + 1}. ${q}</b></p><div class="chips mt8" role="group" aria-label="${esc(q)}">${opts.map((o, v) => `<button class="chip" data-q="${i}" data-v="${v}" aria-pressed="${ans[i] === v}">${o}</button>`).join('')}</div></div>`).join('')
          + `<button class="btn accent block mt16" id="w5-go" ${ans.includes(null) ? 'disabled' : ''}>See my score</button>`;
        sh.querySelectorAll('[data-q]').forEach((b) => b.onclick = () => { ans[b.dataset.q] = +b.dataset.v; draw(); });
        sh.querySelector('#w5-go').onclick = () => {
          const score = ans.reduce((a, b) => a + b, 0) * 4;
          S().who5.push({ date: MG.date.key(), score });
          MG.store.logPractice('reflection', 'who5');
          sh.querySelector('#w5').innerHTML = `<div class="card tint-sage mt16" style="text-align:center"><p class="sub">Your score</p><h1 style="font-size:44px">${score}<span class="sub" style="font-size:18px">/100</span></h1></div>
            <p class="mt12">${score <= 28 ? 'This is on the lower side. It might really help to talk with a counsellor. That\'s not a diagnosis, just a suggestion worth taking seriously.' : score <= 50 ? 'Things seem a bit heavy lately. Small daily practice and talking to someone you trust can help.' : 'Thanks for checking in. Keep noticing what\'s helping.'}</p>
            ${score <= 28 ? `<div class="mt12">${MG.safety.resourcesHtml({ compact: true })}</div>` : ''}
            <p class="small sub mt12">The WHO-5 is a widely used self-report questionnaire. Here it's only for your own reflection.</p>
            <button class="btn block mt12" data-act="sheet-close">Done</button>`;
        };
      };
      MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">Over the last two weeks…</span><h1 class="mt4">Wellbeing check</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div><div id="w5"></div>`, { label: 'Wellbeing check', onClose: () => MG.render() });
      draw();
    },
  });

  /* ================= SETTINGS ================= */
  MG.screens.settings = () => {
    const st = S(), p = st.profile, se = st.settings;
    const tog = (id, on, label, sub) => `<div class="list-item"><div class="grow"><b>${label}</b>${sub ? `<p class="sub small">${sub}</p>` : ''}</div><label class="toggle"><input type="checkbox" id="${id}" ${on ? 'checked' : ''} aria-label="${esc(label)}"/><span></span></label></div>`;
    return { html: `
      <button class="back" data-go="today">${icon('left', 'sm')}Back</button>
      <h1>Settings & privacy</h1>

      <div class="card mt16"><h2>Profile</h2>
        <label class="field" for="s-name">Name</label><input type="text" id="s-name" value="${esc(p.name)}" maxlength="24"/>
        <label class="field">Age group</label><div class="seg" role="group" aria-label="Age group">${['13-17', '18-25', '26+'].map((a) => `<button data-act="s-age" data-v="${a}" aria-pressed="${p.age === a}">${a}</button>`).join('')}</div>
        <label class="field">What you want help with</label><div class="chips">${MG.data.goals.map((g) => `<button class="chip" data-act="s-goal" data-id="${g.id}" aria-pressed="${p.goals.includes(g.id)}">${esc(g.label)}</button>`).join('')}</div>
        <label class="field">Daily session length</label><div class="seg" role="group" aria-label="Session length">${[1, 3, 5].map((m) => `<button data-act="s-session" data-v="${m}" aria-pressed="${p.session === m}">${m} min</button>`).join('')}</div>
      </div>

      <div class="card mt12"><h2>Appearance</h2>
        <div class="seg mt8" role="group" aria-label="Theme">${[['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => `<button data-act="s-theme" data-v="${v}" aria-pressed="${p.theme === v}">${l}</button>`).join('')}</div>
        <p class="small sub mt8">Animations follow your device's "reduce motion" setting.</p></div>

      <div class="card mt12"><h2>Privacy on shared devices</h2>
        <div class="list-item"><div class="grow"><b>App PIN</b><p class="sub small">${st.pin ? 'On. Required to unlock.' : 'Off'}${st.demo ? '' : ' · lasts for this session in the prototype'}</p></div>${st.pin ? `<button class="btn ghost sm" data-act="s-lock">Lock now</button><button class="btn ghost sm" data-act="s-pin-clear">Remove</button>` : `<button class="btn soft sm" data-act="s-pin">Set PIN</button>`}</div>
        ${tog('s-lockhide', se.lockOnHide, 'Lock when I switch apps', st.pin ? '' : 'Needs a PIN')}
        ${tog('s-neutral', se.neutralNotifs, 'Neutral notification previews', 'Hide mental-health wording on the lock screen')}
        <div class="card flat mt8"><p class="small sub">Notification preview</p>
          <div class="row mt8" style="gap:10px"><span class="ico-tile ${se.neutralNotifs ? '' : 'accent'}">${icon(se.neutralNotifs ? 'bell' : 'heart', 'sm')}</span><div><b class="small">${se.neutralNotifs ? 'MindGym' : 'MindGym · Mood check-in'}</b><p class="small ink2">${se.neutralNotifs ? 'You have a new reminder.' : 'Feeling stressed today? Take your 3-minute anxiety routine.'}</p></div></div></div>
        <p class="small sub mt8">Tap the ${icon('eyeOff', 'sm')} icon at the top anytime to instantly blur the screen.</p>
      </div>

      <div class="card mt12"><h2>Reminders & breaks</h2>
        <div class="list-item"><div class="grow"><b>Daily reminder</b><p class="sub small">Gentle, skippable, never guilt-based</p></div>
          <select id="s-rem" style="width:auto" ${se.breakMode ? 'disabled' : ''}>${[['off', 'Off'], ['morning', 'Morning'], ['evening', 'Evening']].map(([v, l]) => `<option value="${v}" ${se.reminders === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        ${tog('s-break', se.breakMode, 'Break mode', 'Pause all reminders and progress nudges. Nothing is lost.')}
      </div>

      <div class="card mt12"><h2>Your data</h2>
        <ul class="dots-list mt8">
          <li><b>Saved on this device:</b> name, age group, goals, session length, theme and settings.</li>
          <li><b>Kept only while this tab is open:</b> check-ins, journal, chats, rehearsals, bookings and your circle. Closing the tab erases them.</li>
          <li><b>Sent to a server:</b> nothing. This prototype has no backend.</li>
          ${st.demo ? '<li><b>Demo mode:</b> everything you see is synthetic and nothing is saved.</li>' : ''}
        </ul>
        <button class="btn danger block mt12" data-act="s-delete">${icon('trash', 'sm')}Delete all my data</button></div>

      <div class="card mt12"><h2>Safety & limitations</h2>
        <ul class="dots-list mt8">
          <li>Saathi is a scripted guide, not a therapist, doctor or crisis service.</li>
          <li>Crisis detection uses keyword matching. It is not clinically validated and will miss some emergencies.</li>
          <li>Ghar Talk characters are practice tools. They can't predict how real people will respond.</li>
          <li>Helpline numbers must be re-verified before any public release.</li>
        </ul>
        <details class="mt12"><summary><b>Safety response templates</b> (${MG.data.safetyTemplates.length})</summary>
          ${MG.data.safetyTemplates.map((t) => `<div class="card flat mt8"><div class="row between"><b class="small">${esc(t.context)}</b><span class="pill amber">${esc(t.status)}</span></div><p class="small ink2 mt4">${esc(t.text)}</p></div>`).join('')}</details>
        <button class="btn soft block mt12" data-act="support">${icon('lifebuoy', 'sm')}See helplines</button></div>

      ${st.demo ? `<button class="btn ghost block mt16" data-act="demo-exit">Exit demo mode</button>` : ''}
      <p class="small sub mt16" style="text-align:center">MindGym prototype 2.0 · not a medical device</p>`,
      bind(root) {
        const nm = root.querySelector('#s-name');
        nm.onchange = () => { p.name = nm.value.trim() || p.name; MG.store.save(); MG.toast('Saved'); };
        root.querySelector('#s-lockhide').onchange = (e) => { if (e.target.checked && !st.pin) { e.target.checked = false; return MG.toast('Set a PIN first'); } se.lockOnHide = e.target.checked; MG.store.save(); };
        root.querySelector('#s-neutral').onchange = (e) => { se.neutralNotifs = e.target.checked; MG.store.save(); MG.render(); };
        root.querySelector('#s-break').onchange = (e) => { se.breakMode = e.target.checked; MG.store.save(); MG.toast(se.breakMode ? 'Break mode on. Take care.' : 'Welcome back'); MG.render(); };
        root.querySelector('#s-rem').onchange = (e) => { se.reminders = e.target.value; MG.store.save(); MG.toast('Saved (reminders are simulated in this prototype)'); };
      } };
  };

  Object.assign(MG.actions, {
    's-age'(el) { S().profile.age = el.dataset.v; MG.store.save(); MG.render(); },
    's-goal'(el) { const g = S().profile.goals, id = el.dataset.id; g.includes(id) ? g.splice(g.indexOf(id), 1) : g.push(id); MG.store.save(); MG.render(); },
    's-session'(el) { S().profile.session = +el.dataset.v; MG.store.save(); MG.render(); },
    's-theme'(el) { S().profile.theme = el.dataset.v; MG.store.save(); MG.render(); },
    's-lock'() { MG.lock(); },
    's-pin-clear'() { const st = S(); st.pin = null; st.settings.lockOnHide = false; MG.store.save(); MG.toast('PIN removed'); MG.render(); },
    's-pin'() {
      const sh = MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">Privacy</span><h1 class="mt4">Set a PIN</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
        <label class="field" for="pin1">4–6 digits</label><input type="password" inputmode="numeric" maxlength="6" id="pin1"/>
        <label class="field" for="pin2">Confirm</label><input type="password" inputmode="numeric" maxlength="6" id="pin2"/>
        <p class="small mt8" id="pin-err" style="color:var(--danger)"></p>
        <button class="btn accent block mt12" id="pin-save">Save PIN</button>`, { label: 'Set PIN' });
      sh.querySelector('#pin1').focus();
      sh.querySelector('#pin-save').onclick = () => {
        const a = sh.querySelector('#pin1').value, b = sh.querySelector('#pin2').value;
        if (!/^\d{4,6}$/.test(a)) return (sh.querySelector('#pin-err').textContent = 'Use 4 to 6 digits.');
        if (a !== b) return (sh.querySelector('#pin-err').textContent = 'PINs don\'t match.');
        S().pin = a; MG.sheet.close(true); MG.toast('PIN set'); MG.render();
      };
    },
    's-delete'() {
      if (!confirm('Delete everything MindGym has stored, on this device and in this tab? This can\'t be undone.')) return;
      MG.store.resetAll(); MG.ui.tourStep = null; MG.ui.ob = { step: 0, data: { goals: [] } }; location.hash = '#/today'; MG.render(); MG.toast('All data deleted');
    },
  });
})();
