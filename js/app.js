/* App shell: routing, onboarding, shared flows (check-in, exercises, routine, support), tour. */
window.MG = window.MG || {};
MG.screens = MG.screens || {};
MG.actions = MG.actions || {};
MG.ui = { ob: { step: 0, data: { goals: [] } }, timers: [], tourStep: null, journalLang: null };

const S = () => MG.store.get();
const { icon, esc } = MG;

/* ---------- Routing ---------- */
MG.routes = [
  ['today', 'today'], ['saathi', 'saathi'],
  ['ghar', 'gharHome'], ['ghar/prep/:id', 'gharPrep'], ['ghar/custom', 'gharCustom'], ['ghar/play', 'gharPlay'], ['ghar/result', 'gharResult'],
  ['toolkit', 'toolkit'], ['toolkit/exercises', 'exercises'], ['toolkit/journal', 'journal'], ['toolkit/journal/new', 'journalNew'], ['toolkit/journal/:id', 'journalEntry'],
  ['toolkit/events', 'events'], ['toolkit/events/:id', 'eventDetail'], ['toolkit/friend', 'friend'], ['toolkit/friend/:i', 'friendScenario'],
  ['toolkit/parents', 'parents'], ['toolkit/parents/:id', 'parentLesson'], ['toolkit/circle', 'circle'], ['toolkit/campus', 'campus'],
  ['institution', 'institution'], ['progress', 'progress'], ['settings', 'settings'],
];
MG.match = (path) => {
  const seg = path.split('/');
  for (const [pat, name] of MG.routes) {
    const ps = pat.split('/');
    if (ps.length !== seg.length) continue;
    const params = {};
    if (ps.every((p, i) => (p.startsWith(':') ? ((params[p.slice(1)] = decodeURIComponent(seg[i])), true) : p === seg[i]))) return { name, params };
  }
  return { name: 'today', params: {} };
};
MG.path = () => (location.hash.replace(/^#\/?/, '') || 'today');
MG.go = (path) => { if (MG.path() === path) MG.render(); else location.hash = '#/' + path; };
MG.back = (fallback) => { if (history.length > 1 && MG._navCount > 1) history.back(); else MG.go(fallback); };
MG._navCount = 0;

/* ---------- Theme ---------- */
MG.applyTheme = () => {
  const t = S().profile.theme;
  const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
};
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', MG.applyTheme);

/* ---------- Render ---------- */
MG.clearTimers = () => { MG.ui.timers.forEach((t) => clearInterval(t)); MG.ui.timers = []; };

MG.render = () => {
  MG.applyTheme();
  const root = document.getElementById('app');
  if (!S().onboarded) { root.className = ''; root.innerHTML = MG.onboardingHtml(); MG.bindOnboarding(root); return; }
  const path = MG.path();
  const { name, params } = MG.match(path);
  const screen = MG.screens[name] ? MG.screens[name](params) : { html: '<div class="empty">Not found</div>' };
  const tab = path.split('/')[0];
  const wide = name === 'institution';
  root.className = 'app' + (wide ? ' wide' : '');
  const tabs = [['today', 'Today', 'home'], ['saathi', 'Saathi', 'chat'], ['ghar', 'Ghar Talk', 'users'], ['toolkit', 'Toolkit', 'grid'], ['progress', 'Progress', 'chart']];
  root.innerHTML = `
    <header class="topbar">
      <div class="brand"><span class="dot"></span>MindGym</div>
      <div class="top-actions">
        <button class="icon-btn" data-act="privacy" aria-label="Hide screen content">${icon('eyeOff')}</button>
        <button class="icon-btn" data-go="settings" aria-label="Settings and privacy">${icon('sliders')}</button>
        <button class="help-btn" data-act="support" aria-label="Get help from a real person">${icon('lifebuoy', 'sm')}Get help</button>
      </div>
    </header>
    ${S().demo ? `<div class="demo-banner" role="note"><span>Demo mode · all data is synthetic</span><span class="row" style="gap:12px"><button data-act="tour-start">Guided tour</button><button data-act="demo-exit">Exit demo</button></span></div>` : ''}
    <main id="main" tabindex="-1"><div class="screen">${screen.html}</div></main>
    <nav class="tabs" aria-label="Main">${tabs.map(([id, label, ic]) => `<button data-go="${id}" ${tab === id ? 'aria-current="page"' : ''}>${icon(ic)}<span>${label}</span></button>`).join('')}</nav>`;
  if (screen.bind) screen.bind(root);
  MG.renderTour();
};

window.addEventListener('hashchange', () => { MG._navCount++; MG.clearTimers(); MG.sheet.close(true); MG.render(); window.scrollTo(0, 0); });

/* ---------- Global delegated events ---------- */
document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]');
  if (go && !go.disabled) { e.preventDefault(); MG.sheet.close(true); MG.go(go.dataset.go); return; }
  const act = e.target.closest('[data-act]');
  if (act && MG.actions[act.dataset.act] && !act.disabled) { e.preventDefault(); MG.actions[act.dataset.act](act, e); }
});
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-go]:not(button):not(a), [data-act]:not(button):not(a)')) { e.preventDefault(); e.target.click(); }
});

/* ---------- Onboarding ---------- */
MG.onboardingHtml = () => {
  const ob = MG.ui.ob;
  const dots = (n) => `<div class="dots" aria-hidden="true">${[1, 2, 3].map((i) => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</div>`;
  if (ob.step === 0) return `<div class="onboard">
    <div class="brand" style="font-size:22px"><span class="dot"></span>MindGym</div>
    <h1 class="mt24">Train your mind.<br>Thoda thoda, roz.</h1>
    <p class="sub mt12" style="font-size:16px">Three minutes a day to check in, practise small emotional skills, and rehearse the conversations that matter: with parents, professors, friends and roommates.</p>
    <div class="card mt24 flat">
      <div class="row top"><span class="ico-tile sage">${icon('check')}</span><div><b>What it is</b><p class="sub">An emotional fitness app for Indian students, in natural Hinglish.</p></div></div>
      <div class="row top mt12"><span class="ico-tile accent">${icon('x')}</span><div><b>What it isn't</b><p class="sub">Not therapy, not a diagnosis, and not an emergency service. Real people are always one tap away.</p></div></div>
    </div>
    <div class="grow"></div>
    <button class="btn accent block mt24" data-act="ob-next">Get started</button>
    <button class="btn ghost block mt8" data-act="ob-demo">Explore the demo (synthetic data)</button>
  </div>`;
  if (ob.step === 'demo') return `<div class="onboard">
    <button class="back" data-act="ob-to" data-step="0">${icon('left', 'sm')}Back</button>
    <span class="pill lav">Investor demo</span>
    <h1 class="mt8">Pick a demo student</h1>
    <p class="sub mt8">Fictional profiles with generated history, so you can see personalisation without entering anything. Nothing here is real user data.</p>
    <div class="stack mt16">${MG.demo.profiles.map((p) => `<button class="card tap profile-card" data-act="demo-load" data-id="${p.id}"><div class="row"><span class="ico-tile lav">${esc(p.name[0])}</span><div class="grow"><b>${esc(p.name)}</b><p class="sub">${esc(p.blurb)}</p><p class="small ink2 mt4">Goals: ${p.goals.map((g) => MG.data.goals.find((x) => x.id === g).label.toLowerCase()).join(', ')}</p></div>${icon('right')}</div></button>`).join('')}</div>
  </div>`;
  if (ob.step === 1) return `<div class="onboard">
    ${dots(1)}
    <h1>What should we call you?</h1>
    <label class="field" for="ob-name">Name or nickname</label>
    <input type="text" id="ob-name" maxlength="20" value="${esc(ob.data.name || '')}" autocomplete="nickname" />
    <label class="field">Age group</label>
    <div class="seg" role="group" aria-label="Age group">${['13-17', '18-25'].map((a) => `<button data-act="ob-age" data-age="${a}" aria-pressed="${(ob.data.age || '18-25') === a}">${a}</button>`).join('')}</div>
    ${ob.data.age === '13-17' ? `<div class="card tint-amber mt12 small">Because you're under 18, the full version will ask a parent or guardian for consent, as Indian data protection law requires. This prototype doesn't collect anything that leaves your device.</div>` : ''}
    <div class="grow"></div>
    <button class="btn accent block mt24" data-act="ob-next">Continue</button>
  </div>`;
  if (ob.step === 2) return `<div class="onboard">
    ${dots(2)}
    <h1>What would you like help with?</h1>
    <p class="sub mt8">Pick up to three. This shapes your daily routine. You can change it anytime.</p>
    <div class="goal-grid mt12">${MG.data.goals.map((g) => `<button class="chip" data-act="ob-goal" data-id="${g.id}" aria-pressed="${ob.data.goals.includes(g.id)}">${esc(g.label)}</button>`).join('')}</div>
    <div class="grow"></div>
    <button class="btn accent block mt24" data-act="ob-next">Continue</button>
  </div>`;
  return `<div class="onboard">
    ${dots(3)}
    <h1>Your privacy, plainly</h1>
    <ul class="dots-list mt12">
      <li>In this prototype, check-ins, journal entries and chats stay in this browser tab and disappear when you close it.</li>
      <li>Only your name, goals and settings are saved on this device.</li>
      <li>Nothing is shared with parents, friends or your college unless you choose to share it.</li>
      <li>Saathi is an AI-style tool, not a person or a therapist. If something sounds unsafe, it will point you to real people.</li>
    </ul>
    <label class="check mt16"><input type="checkbox" id="ob-ok" /><span>I understand MindGym isn't therapy or an emergency service.</span></label>
    <div class="grow"></div>
    <button class="btn accent block mt16" data-act="ob-finish" id="ob-finish" disabled>Start MindGym</button>
  </div>`;
};
MG.bindOnboarding = (root) => {
  const ok = root.querySelector('#ob-ok');
  if (ok) ok.addEventListener('change', () => { root.querySelector('#ob-finish').disabled = !ok.checked; });
  const name = root.querySelector('#ob-name');
  if (name) { name.focus(); name.addEventListener('input', () => { MG.ui.ob.data.name = name.value; }); name.addEventListener('keydown', (e) => { if (e.key === 'Enter') MG.actions['ob-next'](); }); }
};
Object.assign(MG.actions, {
  'ob-next'() { const ob = MG.ui.ob; ob.step = ob.step === 0 ? 1 : ob.step + 1; MG.render(); },
  'ob-to'(el) { MG.ui.ob.step = el.dataset.step === '0' ? 0 : el.dataset.step; MG.render(); },
  'ob-demo'() { MG.ui.ob.step = 'demo'; MG.render(); },
  'ob-age'(el) { MG.ui.ob.data.age = el.dataset.age; MG.render(); },
  'ob-goal'(el) {
    const g = MG.ui.ob.data.goals; const id = el.dataset.id;
    if (g.includes(id)) g.splice(g.indexOf(id), 1); else if (g.length < 3) g.push(id); else return MG.toast('Pick up to three');
    MG.render();
  },
  'ob-finish'() {
    const d = MG.ui.ob.data, st = S();
    st.profile.name = (d.name || '').trim() || 'friend';
    st.profile.age = d.age || '18-25';
    st.profile.goals = d.goals;
    st.onboarded = true;
    MG.store.save();
    location.hash = '#/today';
    MG.render();
  },
  'demo-load'(el) {
    MG.store.replace(MG.demo.build(el.dataset.id));
    location.hash = '#/today';
    MG.render();
    MG.actions['tour-start']();
  },
  'demo-exit'() {
    MG.ui.tourStep = null;
    MG.store.replace(MG.store.blank());
    MG.store.init();
    MG.ui.ob = { step: 0, data: { goals: [] } };
    location.hash = '#/today';
    MG.render();
  },
});

/* ---------- Tour ---------- */
MG.renderTour = () => {
  document.querySelectorAll('.tour').forEach((t) => t.remove());
  document.querySelectorAll('.tour-hl').forEach((t) => t.classList.remove('tour-hl'));
  const i = MG.ui.tourStep;
  if (i == null) return;
  const step = MG.demo.tour[i];
  const el = document.createElement('div');
  el.className = 'tour';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Guided tour');
  el.innerHTML = `<div class="row between"><span class="eyebrow" style="color:inherit;opacity:.7">Tour · ${i + 1} of ${MG.demo.tour.length}</span><button data-act="tour-end" aria-label="End tour" style="color:inherit">${icon('x', 'sm')}</button></div>
    <h2 class="mt4">${esc(step.title)}</h2><p class="sub mt4">${esc(step.text)}</p>
    <div class="btn-row">${i > 0 ? '<button class="btn ghost sm" data-act="tour-prev">Back</button>' : ''}<button class="btn sm" data-act="tour-next">${i === MG.demo.tour.length - 1 ? 'Finish' : 'Next'}</button></div>`;
  document.body.appendChild(el);
  if (step.target) { const t = document.querySelector(step.target); if (t) { t.classList.add('tour-hl'); t.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }
};
Object.assign(MG.actions, {
  'tour-start'() { MG.ui.tourStep = 0; MG.go(MG.demo.tour[0].go); },
  'tour-next'() { const n = MG.ui.tourStep + 1; if (n >= MG.demo.tour.length) return MG.actions['tour-end'](); MG.ui.tourStep = n; MG.go(MG.demo.tour[n].go); },
  'tour-prev'() { MG.ui.tourStep = Math.max(0, MG.ui.tourStep - 1); MG.go(MG.demo.tour[MG.ui.tourStep].go); },
  'tour-end'() { MG.ui.tourStep = null; MG.renderTour(); },
});

/* ---------- Support (always reachable) ---------- */
MG.actions.support = () => {
  const st = S();
  MG.sheet.open(`
    <div class="sheet-head"><div><span class="eyebrow">Human support</span><h1 class="mt4">Talk to a real person</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
    <p class="sub">MindGym can't keep you safe the way a person can. These are free and confidential.</p>
    <div class="mt12">${MG.safety.resourcesHtml()}</div>
    <div class="card flat mt16">
      <div class="list-item tap" data-go="toolkit/campus" role="link" tabindex="0"><span class="ico-tile lav">${icon('campus')}</span><div class="grow"><b>${st.profile.age === '13-17' ? 'School counsellor' : 'Campus counsellor'}</b><p class="sub small">Book a session (demo)</p></div>${icon('right')}</div>
      <div class="list-item tap" data-go="toolkit/circle" role="link" tabindex="0"><span class="ico-tile sage">${icon('users')}</span><div class="grow"><b>Your Trusted Circle</b><p class="sub small">Reach out to someone you chose</p></div>${icon('right')}</div>
    </div>
    <p class="small sub mt12">Numbers shown in this prototype must be re-verified before launch.</p>`, { label: 'Talk to a real person' });
};
MG.actions['sheet-close'] = () => MG.sheet.close();

/* ---------- Privacy screen & lock ---------- */
MG.actions.privacy = () => {
  document.body.classList.add('privacy');
  const o = document.createElement('div');
  o.className = 'privacy-overlay';
  o.innerHTML = `<span class="ico-tile">${icon('eyeOff')}</span><p class="sub">Screen hidden</p><button class="btn soft" id="unhide">Show</button>`;
  document.body.appendChild(o);
  o.querySelector('#unhide').focus();
  o.querySelector('#unhide').onclick = () => { document.body.classList.remove('privacy'); o.remove(); };
};
MG.lock = () => {
  if (!S().pin || document.querySelector('.lock-screen')) return;
  const l = document.createElement('div');
  l.className = 'lock-screen';
  l.innerHTML = `<span class="ico-tile lav">${icon('lock', 'lg')}</span><h2 class="mt12">MindGym is locked</h2><p class="sub mt4">Enter your PIN</p>
    <input type="password" inputmode="numeric" maxlength="6" id="pin-in" style="max-width:180px;text-align:center;font-size:22px;letter-spacing:8px;margin-top:14px" aria-label="PIN" />
    <p class="small sub mt8" id="pin-msg"></p><button class="btn mt12" id="pin-go">Unlock</button>`;
  document.body.appendChild(l);
  const inp = l.querySelector('#pin-in');
  inp.focus();
  const tryIt = () => { if (inp.value === S().pin) l.remove(); else { l.querySelector('#pin-msg').textContent = 'That PIN didn\'t match.'; inp.value = ''; } };
  l.querySelector('#pin-go').onclick = tryIt;
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') tryIt(); });
};
document.addEventListener('visibilitychange', () => { if (document.hidden && S().settings.lockOnHide) MG.lock(); });

/* ---------- Check-in flow ---------- */
MG.openCheckin = ({ onDone, preset = {}, eventTag } = {}) => {
  const existing = MG.store.todayCheckin();
  const d = { mood: preset.mood || existing?.mood || 0, stress: existing?.stress || 0, tags: [...(existing?.tags || [])], note: existing?.note || '' };
  if (eventTag && !d.tags.includes(eventTag)) d.tags.push(eventTag);
  const draw = () => {
    const el = MG.sheet.el(); if (!el) return;
    el.querySelector('#ci-body').innerHTML = `
      <h3>How are you, honestly?</h3>
      <div class="mood-row" role="group" aria-label="Mood">${MG.data.moods.map((m) => `<button class="mood-btn" data-m="${m.v}" aria-pressed="${d.mood === m.v}" aria-label="${m.label}">${MG.face(m.v)}${m.label}</button>`).join('')}</div>
      <h3 class="mt16">Stress level</h3>
      <div class="scale-row" role="group" aria-label="Stress from 1 to 5">${[1, 2, 3, 4, 5].map((n) => `<button data-s="${n}" aria-pressed="${d.stress === n}">${n}</button>`).join('')}</div>
      <div class="scale-legend"><span>Calm</span><span>Very stressed</span></div>
      <h3 class="mt16">What's on your mind? <span class="sub small">(optional)</span></h3>
      <div class="chips mt8">${MG.data.tags.map((t) => `<button class="chip" data-t="${t}" aria-pressed="${d.tags.includes(t)}">${t}</button>`).join('')}</div>
      <label class="field" for="ci-note">One line, if you want <span class="sub">(stays in this tab only)</span></label>
      <textarea id="ci-note" style="min-height:64px" placeholder="Kya chal raha hai?">${esc(d.note)}</textarea>
      <div id="ci-safety" class="mt12"></div>
      <button class="btn accent block mt16" id="ci-save" ${d.mood && d.stress ? '' : 'disabled'}>Save check-in</button>
      <p class="small sub mt8" style="text-align:center">Every mood is valid. Nothing here is scored as good or bad.</p>`;
    el.querySelectorAll('[data-m]').forEach((b) => b.onclick = () => { d.mood = +b.dataset.m; d.note = el.querySelector('#ci-note').value; draw(); });
    el.querySelectorAll('[data-s]').forEach((b) => b.onclick = () => { d.stress = +b.dataset.s; d.note = el.querySelector('#ci-note').value; draw(); });
    el.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => { const t = b.dataset.t; d.tags.includes(t) ? d.tags.splice(d.tags.indexOf(t), 1) : d.tags.push(t); d.note = el.querySelector('#ci-note').value; draw(); });
    el.querySelector('#ci-save').onclick = () => {
      d.note = el.querySelector('#ci-note').value.trim();
      const st = S();
      const entry = { date: MG.date.key(), mood: d.mood, stress: d.stress, tags: d.tags, note: d.note };
      const idx = st.checkins.findIndex((c) => c.date === entry.date);
      if (idx >= 0) st.checkins[idx] = entry; else st.checkins.push(entry);
      const s1 = MG.safety.check(d.note), s2 = MG.safety.checkState(entry);
      const flagged = ['crisis', 'danger'].includes(s1.level) ? s1 : s2.level !== 'none' ? s2 : null;
      if (flagged) {
        el.querySelector('#ci-body').innerHTML = `<h3>Saved. Thank you for being honest.</h3><div class="mt12">${MG.safety.cardHtml(flagged)}</div><button class="btn block mt16" id="ci-cont">Continue</button>`;
        el.querySelector('#ci-cont').onclick = () => { MG.sheet.close(true); onDone && onDone(entry); MG.render(); };
        return;
      }
      MG.sheet.close(true);
      MG.toast('Check-in saved');
      onDone && onDone(entry);
      MG.render();
    };
  };
  MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">30-second check-in</span></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div><div id="ci-body"></div>`, { label: 'Check-in' });
  draw();
};
MG.actions.checkin = (el) => MG.openCheckin({ preset: { mood: el?.dataset?.mood ? +el.dataset.mood : 0 } });

/* ---------- Exercise player ---------- */
MG.openExercise = (id, { onDone } = {}) => {
  const ex = MG.data.exercises.find((e) => e.id === id);
  if (!ex) return;
  MG.clearTimers();
  const sheet = MG.sheet.open(`
    <div class="sheet-head"><div><span class="eyebrow">${ex.secs}s · ${({ breath: 'Breathing', timer: 'Guided', prompt: 'Reflection', action: 'Real-world action' })[ex.kind]}</span><h1 class="mt4">${esc(ex.title)}</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
    <p class="sub">${esc(ex.why)}</p>
    <div id="ex-body" class="mt12"></div>`, { label: ex.title, onClose: MG.clearTimers });
  const body = sheet.querySelector('#ex-body');
  const finish = (text) => {
    MG.clearTimers();
    const saveOpt = text != null && text.trim();
    body.innerHTML = `<div class="card tint-sage flat"><b>Done.</b> <span class="ink2">That's one rep.</span></div>
      ${saveOpt ? `<label class="check mt12"><input type="checkbox" id="ex-save"/><span>Save what I wrote to my journal (this tab only)</span></label>` : ''}
      <h3 class="mt16">Was this helpful?</h3><p class="sub small">Your answer only changes what we suggest next.</p>
      <div class="btn-row"><button class="btn soft sm" data-fb="up">Yes</button><button class="btn soft sm" data-fb="mid">Somewhat</button><button class="btn soft sm" data-fb="down">Not really</button></div>
      <button class="btn ghost block mt8 sm" data-fb="skip">Skip</button>`;
    body.querySelectorAll('[data-fb]').forEach((b) => b.onclick = () => {
      const st = S(), f = b.dataset.fb;
      const fb = st.exFeedback[ex.id] || (st.exFeedback[ex.id] = { up: 0, down: 0 });
      if (f === 'up') fb.up++; if (f === 'down') fb.down++;
      MG.store.logPractice('exercise', ex.id, { helpful: f });
      const save = body.querySelector('#ex-save');
      if (save?.checked) st.journal.unshift({ id: MG.store.uid(), date: MG.date.key(), mode: 'exercise', text: `${ex.title}: ${text.trim()}` });
      MG.sheet.close(true);
      if (onDone) onDone(); else { MG.toast('Practice logged'); MG.render(); }
    });
  };
  const steps = `<ol class="dots-list">${ex.steps.map((s, i) => `<li data-step="${i}">${esc(s)}</li>`).join('')}</ol>`;
  if (ex.kind === 'breath') {
    body.innerHTML = `${steps}<div class="breath-ring" id="ring" aria-live="polite">Ready</div><div class="progress-bar"><div id="bar" style="width:0%"></div></div><div class="btn-row"><button class="btn accent" id="go">Start</button><button class="btn ghost" id="early">Done early</button></div>`;
    body.querySelector('#early').onclick = () => finish(null);
    body.querySelector('#go').onclick = (e) => {
      e.target.disabled = true; e.target.textContent = 'Breathing…';
      let t = 0, phase = 0, left = ex.pattern[0];
      const ring = body.querySelector('#ring'), bar = body.querySelector('#bar');
      const show = () => { ring.textContent = `${ex.labels[phase]} · ${left}`; ring.classList.toggle('in', phase === 0 || (ex.pattern.length === 4 && phase === 1)); };
      show();
      MG.ui.timers.push(setInterval(() => {
        t++; left--;
        if (left <= 0) { phase = (phase + 1) % ex.pattern.length; left = ex.pattern[phase]; }
        bar.style.width = Math.min(100, (t / ex.secs) * 100) + '%';
        if (t >= ex.secs) return finish(null);
        show();
      }, 1000));
    };
  } else if (ex.kind === 'timer') {
    body.innerHTML = `${steps}<div class="timer" id="tm">${ex.secs}s</div><div class="btn-row"><button class="btn accent" id="go">Start</button><button class="btn ghost" id="early">Done early</button></div>`;
    body.querySelector('#early').onclick = () => finish(null);
    body.querySelector('#go').onclick = (e) => {
      e.target.disabled = true;
      let left = ex.secs; const per = ex.secs / ex.steps.length;
      const tick = () => {
        body.querySelector('#tm').textContent = left + 's';
        const cur = Math.min(ex.steps.length - 1, Math.floor((ex.secs - left) / per));
        body.querySelectorAll('[data-step]').forEach((li, i) => { li.style.fontWeight = i === cur ? '700' : ''; li.style.color = i < cur ? 'var(--muted)' : ''; });
      };
      tick();
      MG.ui.timers.push(setInterval(() => { left--; if (left <= 0) return finish(null); tick(); }, 1000));
    };
  } else if (ex.kind === 'prompt') {
    body.innerHTML = `${steps}<textarea id="ex-text" class="mt8" placeholder="${esc(ex.prompt)}" aria-label="${esc(ex.prompt)}"></textarea><p class="small sub mt4">Not saved unless you choose to at the end.</p><button class="btn accent block mt12" id="done">Done</button>`;
    body.querySelector('#ex-text').focus();
    body.querySelector('#done').onclick = () => {
      const text = body.querySelector('#ex-text').value;
      const s = MG.safety.check(text);
      if (['crisis', 'danger'].includes(s.level)) {
        body.innerHTML = MG.safety.cardHtml(s) + '<button class="btn block mt12" id="cont">Continue</button>';
        body.querySelector('#cont').onclick = () => finish(text);
        return;
      }
      finish(text);
    };
  } else {
    body.innerHTML = `${steps}<div class="btn-row"><button class="btn accent" id="did">I did it</button><button class="btn ghost" id="later">Later</button></div>`;
    body.querySelector('#did').onclick = () => { MG.store.logPractice('reachout', ex.id); finish(null); };
    body.querySelector('#later').onclick = () => MG.sheet.close();
  }
};
MG.actions.exercise = (el) => MG.openExercise(el.dataset.id);

/* ---------- Daily routine runner ---------- */
MG.routineProgress = () => {
  const st = S(); const k = MG.date.key();
  if (!st.routineProgress || st.routineProgress.date !== k) st.routineProgress = { date: k, done: [] };
  return st.routineProgress;
};
MG.runRoutine = (i = 0) => {
  const r = MG.engine.routine(S(), S().profile.session);
  const prog = MG.routineProgress();
  const next = () => { if (!prog.done.includes(i)) prog.done.push(i); MG.runRoutine(i + 1); };
  if (i >= r.steps.length) {
    MG.store.logPractice('routine', 'daily');
    MG.render();
    MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">Today's MindGym</span><h1 class="mt4">That's it for today</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
      <p class="sub">No streak to protect. Come back whenever it helps. The real work happens out there, not in here.</p>
      <button class="btn block mt16" data-act="sheet-close">Close</button>`, { label: 'Routine complete' });
    return;
  }
  const step = r.steps[i];
  if (prog.done.includes(i) && i < r.steps.length) return MG.runRoutine(i + 1);
  if (step.type === 'checkin') { if (MG.store.todayCheckin()) return next(); return MG.openCheckin({ onDone: () => setTimeout(next, 50) }); }
  if (step.type === 'exercise') return MG.openExercise(step.id, { onDone: next });
  if (step.type === 'reflection') {
    const sh = MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">60-second reflection</span><h1 class="mt4">${esc(step.sub)}</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
      <textarea id="rf" placeholder="Write a little, or a lot." aria-label="Reflection"></textarea>
      <label class="check"><input type="checkbox" id="rf-save"/><span>Save to my journal (this tab only)</span></label>
      <div class="btn-row"><button class="btn accent" id="rf-done">Done</button><button class="btn ghost" id="rf-skip">Skip</button></div>`, { label: 'Reflection' });
    sh.querySelector('#rf').focus();
    sh.querySelector('#rf-skip').onclick = () => { MG.sheet.close(true); next(); };
    sh.querySelector('#rf-done').onclick = () => {
      const text = sh.querySelector('#rf').value.trim();
      const s = MG.safety.check(text);
      const proceed = () => {
        if (text && sh.querySelector('#rf-save')?.checked) S().journal.unshift({ id: MG.store.uid(), date: MG.date.key(), mode: 'guided', text: `${step.sub}\n\n${text}` });
        MG.store.logPractice('reflection', step.key);
        MG.sheet.close(true); next();
      };
      if (['crisis', 'danger'].includes(s.level)) { sh.innerHTML = `<div class="grab"></div>${MG.safety.cardHtml(s)}<button class="btn block mt12" id="rf-c">Continue</button>`; sh.querySelector('#rf-c').onclick = proceed; return; }
      proceed();
    };
    return;
  }
  if (step.type === 'action') {
    const sh = MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">Optional · out in the real world</span><h1 class="mt4">${esc(step.sub)}</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
      <p class="sub">The point of MindGym is what you do after you close it.</p>
      <div class="btn-row"><button class="btn accent" id="ac-yes">I'll do it</button><button class="btn ghost" id="ac-no">Not today</button></div>`, { label: 'Action' });
    sh.querySelector('#ac-yes').onclick = () => { MG.store.logPractice('action', step.key); MG.sheet.close(true); next(); };
    sh.querySelector('#ac-no').onclick = () => { MG.sheet.close(true); next(); };
  }
};
MG.actions['routine-start'] = () => MG.runRoutine(0);
MG.actions['routine-why'] = () => {
  const r = MG.engine.routine(S(), S().profile.session);
  MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">Transparent by design</span><h1 class="mt4">Why these exercises?</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
    <ul class="dots-list">${r.reasons.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="sub mt12">Suggestions also use your "was this helpful?" ratings. They're based only on what you choose to tell us, never on guesses about your health.</p>
    <button class="btn block mt16" data-act="sheet-close">Got it</button>`, { label: 'Why these' });
};
MG.actions['session-len'] = (el) => { S().profile.session = +el.dataset.min; MG.store.save(); MG.render(); };

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  MG.store.init();
  MG.render();
});
