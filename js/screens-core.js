/* Core screens: Today, Saathi, Ghar Talk */
(() => {
  const S = () => MG.store.get();
  const { icon, esc } = MG;
  const back = (to, label = 'Back') => `<button class="back" data-go="${to}">${icon('left', 'sm')}${label}</button>`;

  /* ================= TODAY ================= */
  MG.screens.today = () => {
    const st = S();
    const h = new Date().getHours();
    const hello = h < 5 ? 'Still up' : h < 12 ? 'Good morning' : h < 17 ? 'Hey' : 'Good evening';
    const ci = MG.store.todayCheckin();
    const r = MG.engine.routine(st, st.profile.session);
    const prog = MG.routineProgress();
    const doneCount = r.steps.filter((s, i) => prog.done.includes(i) || (s.type === 'checkin' && ci)).length;
    const ev = MG.engine.nextEvent(st);
    const week = MG.engine.practiceDays(st, 7);
    const journey = ev && MG.data.journeys.find((j) => j.id === ev.journey);
    const recScenario = (() => {
      const g = st.profile.goals;
      if (journey?.rehearsal) return MG.data.scenarios.find((s) => s.id === journey.rehearsal);
      if (g.includes('family')) return MG.data.scenarios.find((s) => s.id === 'notok');
      if (g.includes('boundaries')) return MG.data.scenarios.find((s) => s.id === 'roommate');
      return MG.data.scenarios.find((s) => s.id === 'support');
    })();
    const rec = (() => {
      if (ci && ci.mood <= 2) return { title: 'Talk it through with Saathi', sub: 'You said today feels low. Venting can help, no advice unless you want it.', go: 'saathi', icon: 'chat', tint: 'lav' };
      if (ev && ev.days <= 7 && ev.days >= 0) return { title: `Prepare for ${ev.title}`, sub: `${ev.days === 0 ? 'Today' : ev.days + ' days away'}. Checklist, coping strategies and a rehearsal are ready.`, go: 'toolkit/events/' + ev.id, icon: 'calendar', tint: 'amber' };
      if (!st.journal.length) return { title: 'Try a Thought Dump', sub: 'Write without organising anything. It stays private.', go: 'toolkit/journal/new', icon: 'pen', tint: 'sage' };
      return { title: 'Learn how to help a friend', sub: 'Five-minute interactive practice for when someone you care about is struggling.', go: 'toolkit/friend', icon: 'heart', tint: 'accent' };
    })();
    const stepLabel = (s) => (s.secs ? `${s.secs < 60 ? s.secs + 's' : Math.round(s.secs / 60) + ' min'}` : 'optional');

    return { html: `
      <p class="eyebrow">${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <h1 class="mt4">${hello}, ${esc(st.profile.name)}</h1>

      <div class="card mt16">
        ${ci ? `<div class="row between"><div class="row"><span style="color:var(--accent)">${MG.face(ci.mood)}</span><div><b>${MG.data.moods[ci.mood - 1].label}</b><p class="sub small">Stress ${ci.stress}/5${ci.tags.length ? ' · ' + esc(ci.tags.join(', ')) : ''}</p></div></div><button class="btn soft sm" data-act="checkin">Edit</button></div>`
        : `<h2>Aaj kaisa feel ho raha hai?</h2><div class="mood-row" role="group" aria-label="Quick mood check-in">${MG.data.moods.map((m) => `<button class="mood-btn" data-act="checkin" data-mood="${m.v}" aria-label="${m.label}">${MG.face(m.v)}${m.label}</button>`).join('')}</div>`}
      </div>

      <div class="card mt12" data-tour="routine">
        <div class="row between"><div><span class="eyebrow">Today's MindGym</span><h2 class="mt4">${doneCount >= r.steps.length - (r.steps.at(-1).optional ? 1 : 0) ? 'Done for today' : 'Your routine'}</h2></div>
          <div class="seg" role="group" aria-label="Session length">${[1, 3, 5].map((m) => `<button data-act="session-len" data-min="${m}" aria-pressed="${st.profile.session === m}">${m} min</button>`).join('')}</div></div>
        <div class="mt8">${r.steps.map((s, i) => `<div class="step ${(prog.done.includes(i) || (s.type === 'checkin' && ci)) ? 'done' : ''}"><span class="step-dot">${icon('check', 'sm')}</span><div class="grow"><div class="step-title">${esc(s.title)}</div><div class="sub small">${esc(s.sub)}</div></div><span class="pill">${stepLabel(s)}</span></div>`).join('')}</div>
        <div class="btn-row"><button class="btn accent" data-act="routine-start">${icon('play', 'sm')}${doneCount ? 'Continue' : 'Start'}</button><button class="btn ghost" data-act="routine-why">Why these?</button></div>
      </div>

      <div class="section-title"><h2>Recommended for you</h2></div>
      <div class="card tap" data-go="${rec.go}" role="link" tabindex="0"><div class="row"><span class="ico-tile ${rec.tint}">${icon(rec.icon)}</span><div class="grow"><b>${esc(rec.title)}</b><p class="sub small">${esc(rec.sub)}</p></div>${icon('right')}</div></div>

      <div class="grid2 mt12">
        <div class="card tap" data-go="${ev ? 'toolkit/events/' + ev.id : 'toolkit/events'}" role="link" tabindex="0">
          <span class="eyebrow">Coming up</span>
          ${ev ? `<h3 class="mt4">${esc(ev.title)}</h3><p class="sub small">${ev.days === 0 ? 'Today' : ev.days < 0 ? 'Yesterday' : 'in ' + ev.days + ' days'}</p>` : `<h3 class="mt4">No events yet</h3><p class="sub small">Add exams, results, a move…</p>`}
        </div>
        <div class="card tap" data-go="progress" role="link" tabindex="0">
          <span class="eyebrow">This week</span>
          <h3 class="mt4">${week.filter((d) => d.on).length} of 7 days</h3>
          <div class="row mt8" style="gap:4px" aria-label="Days practised this week">${week.map((d) => `<span title="${d.key}" style="flex:1;height:8px;border-radius:4px;background:${d.on ? 'var(--sage)' : 'var(--line)'}"></span>`).join('')}</div>
        </div>
      </div>

      <div class="card tint-lav tap mt12" data-go="ghar/prep/${recScenario.id}" role="link" tabindex="0">
        <span class="pill lav">Ghar Talk</span>
        <h2 class="mt8">Practise: ${esc(recScenario.title)}</h2>
        <p class="sub small mt4">${esc(recScenario.sub)}. Rehearse it with a character before the real thing.</p>
      </div>

      <div class="card mt12 row tap" data-act="support" role="button" tabindex="0">
        <span class="ico-tile danger">${icon('lifebuoy')}</span><div class="grow"><b>Need a real person?</b><p class="sub small">Counsellors, helplines and your Trusted Circle</p></div>${icon('right')}
      </div>` };
  };

  /* ================= SAATHI ================= */
  MG.ui.saathi = null;
  const saathiMsgs = () => MG.ui.saathi?.msgs || [];

  MG.screens.saathi = () => {
    const st = S();
    const s = MG.ui.saathi;
    if (!s) {
      return { html: `
        <h1>Saathi</h1>
        <p class="sub mt4">A Hinglish wellbeing companion that adapts to what you need right now.</p>
        <div class="ai-note mt12" role="note">${icon('info', 'sm')}<span>Saathi is an AI-style tool, not a human, therapist or emergency service. In this prototype, replies are scripted. If you mention being unsafe, it will point you to real people.</span></div>
        <div class="section-title"><h2>What do you need right now?</h2></div>
        <div class="stack" data-tour="intents">${MG.intents.map((i) => `<button class="card tap row" style="width:100%;text-align:left" data-act="saathi-start" data-intent="${i.id}"><span class="ico-tile lav">${icon(i.icon)}</span><div class="grow"><b>${esc(i.label)}</b><p class="sub small">${esc(i.sub)}</p></div>${icon('right')}</button>`).join('')}</div>
        ${st.saathiSessions.length ? `<div class="section-title"><h2>Saved summaries</h2></div>${st.saathiSessions.slice(0, 3).map((x) => `<div class="card flat"><p class="sub small">${MG.date.fmt(x.date)}</p><p class="small mt4" style="white-space:pre-wrap">${esc(x.summary)}</p></div>`).join('')}` : ''}` };
    }
    const intent = MG.intents.find((i) => i.id === s.intent);
    return { html: `
      <div class="row between"><button class="back" data-act="saathi-end">${icon('left', 'sm')}End</button><button class="btn soft sm" data-act="saathi-summary">Summarise</button></div>
      <div class="row"><span class="ico-tile lav">${icon(intent.icon)}</span><div><b>${esc(intent.label)}</b><p class="sub small">AI-style tool · scripted prototype</p></div></div>
      <div class="chat mt12" id="chat" aria-live="polite">${saathiMsgs().map(renderMsg).join('')}</div>
      <div class="chat-pad"></div>
      <div class="composer"><input type="text" id="chat-in" placeholder="${s.paused ? 'Paused. See support options above.' : 'Jo mann mein hai, likh do…'}" aria-label="Message Saathi" ${s.paused ? 'disabled' : ''} /><button class="btn accent sm" data-act="saathi-send" aria-label="Send" ${s.paused ? 'disabled' : ''}>${icon('send', 'sm')}</button></div>`,
      bind(root) {
        const inp = root.querySelector('#chat-in');
        if (inp) { inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') MG.actions['saathi-send'](); }); if (!s.paused) inp.focus({ preventScroll: true }); }
        window.scrollTo(0, document.body.scrollHeight);
      } };
  };
  function renderMsg(m, idx) {
    if (m.who === 'safety') return `<div style="align-self:stretch">${MG.safety.cardHtml(m.result)}${m.active ? `<div class="btn-row"><button class="btn soft sm" data-act="support">More support options</button><button class="btn ghost sm" data-act="saathi-resume">I'm safe to continue</button></div>` : ''}</div>`;
    if (m.who === 'sys') return `<div class="msg sys">${esc(m.text)}</div>`;
    const last = idx === saathiMsgs().length - 1;
    return `<div class="msg ${m.who}">${esc(m.text)}</div>
      ${m.actions ? `<div class="chips" style="align-self:flex-start">${m.actions.map((a) => `<button class="chip on" data-act="saathi-action" data-to="${esc(a.to)}">${esc(a.label)}</button>`).join('')}</div>` : ''}
      ${m.chips && last ? `<div class="chips" style="align-self:flex-start">${m.chips.map((c) => `<button class="chip" data-act="saathi-chip" data-text="${esc(c)}">${esc(c)}</button>`).join('')}</div>` : ''}
      ${m.done && last ? `<div class="msg sys">You can keep chatting, summarise, or end here.</div>` : ''}`;
  }
  function saathiSay(text) {
    const s = MG.ui.saathi;
    if (!s || s.paused || !text.trim()) return;
    s.msgs.push({ who: 'me', text: text.trim() });
    MG.render();
    const chat = document.getElementById('chat');
    const typing = document.createElement('div'); typing.className = 'typing'; typing.textContent = 'Saathi is typing…';
    chat.appendChild(typing);
    setTimeout(() => {
      const r = MG.ai.reply(s, text.trim());
      if (r.safety && ['crisis', 'danger'].includes(r.safety.level)) { s.msgs.forEach((m) => { if (m.who === 'safety') m.active = false; }); s.msgs.push({ who: 'safety', result: r.safety, active: true }); s.paused = true; }
      else {
        if (r.text) s.msgs.push({ who: 'bot', text: r.text, chips: r.chips, actions: r.actions, done: r.done });
        if (r.nudge) s.msgs.push({ who: 'sys', text: r.nudge });
      }
      if (location.hash.includes('saathi')) MG.render();
    }, 500 + Math.random() * 400);
  }
  Object.assign(MG.actions, {
    'saathi-start'(el) {
      const s = MG.ai.newSession(el.dataset.intent);
      const o = MG.ai.open(s);
      s.msgs.push({ who: 'sys', text: 'Saathi is an AI-style tool, not a person. Replies here are scripted for this prototype.' });
      s.msgs.push({ who: 'bot', text: o.text, chips: o.chips });
      MG.ui.saathi = s;
      MG.store.logPractice('saathi', s.intent);
      MG.render();
    },
    'saathi-send'() { const inp = document.getElementById('chat-in'); if (inp) saathiSay(inp.value); },
    'saathi-chip'(el) { saathiSay(el.dataset.text); },
    'saathi-resume'() { const s = MG.ui.saathi; s.paused = false; s.msgs.forEach((m) => { if (m.who === 'safety') m.active = false; }); s.msgs.push({ who: 'sys', text: 'Okay. Support stays one tap away under "Get help".' }); MG.render(); },
    'saathi-end'() { MG.ui.saathi = null; MG.render(); },
    'saathi-action'(el) {
      const to = el.dataset.to;
      if (to.startsWith('ex:')) return MG.openExercise(to.slice(3), { onDone: () => { MG.toast('Practice logged'); MG.render(); } });
      if (to === 'support') return MG.actions.support();
      if (to === 'ghar-custom') { const d = MG.ui.saathi.data; MG.ui.customPrefill = { who: d.who === 'Someone else' ? '' : d.who, relation: d.rel, say: d.say, fear: d.fear }; return MG.go('ghar/custom'); }
      MG.go(to);
    },
    'saathi-summary'() {
      const s = MG.ui.saathi;
      const summary = MG.ai.summarise(s);
      const sh = MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">Optional</span><h1 class="mt4">Session summary</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
        <textarea id="sum" style="min-height:160px" aria-label="Summary">${esc(summary)}</textarea>
        <p class="small sub mt4">Edit it however you like. It is only kept if you choose to save it, and only for this session.</p>
        <div class="btn-row"><button class="btn accent" id="sum-save">Save summary</button><button class="btn ghost" id="sum-copy">${icon('copy', 'sm')}Copy</button></div>
        <button class="btn ghost block mt8" data-act="sheet-close">Discard</button>`, { label: 'Session summary' });
      sh.querySelector('#sum-copy').onclick = () => MG.copy(sh.querySelector('#sum').value);
      sh.querySelector('#sum-save').onclick = () => { S().saathiSessions.unshift({ date: MG.date.key(), intent: s.intent, summary: sh.querySelector('#sum').value }); MG.sheet.close(true); MG.toast('Summary saved for this session'); };
    },
  });

  /* ================= GHAR TALK ================= */
  MG.ui.gharCat = 'all';
  MG.screens.gharHome = () => {
    const st = S();
    const minor = st.profile.age === '13-17';
    const list = MG.data.scenarios.filter((s) => (MG.ui.gharCat === 'all' || s.cat === MG.ui.gharCat) && !(minor && s.minAge && s.minAge > 16));
    return { html: `
      <span class="pill lav">Flagship</span>
      <h1 class="mt8">Ghar Talk</h1>
      <p class="sub mt4">Rehearse the conversations you're dreading. Characters respond differently depending on how you speak, and you leave with a script you can actually use.</p>
      <div class="card tint-lav tap mt16 row" data-go="ghar/custom" role="link" tabindex="0"><span class="ico-tile" style="background:var(--surface)">${icon('pen')}</span><div class="grow"><b>Describe your own situation</b><p class="sub small">Anyone, any topic. Build a custom rehearsal.</p></div>${icon('right')}</div>
      <div class="chips mt16" data-tour="ghar-cats" role="group" aria-label="Filter by category">
        <button class="chip" data-act="ghar-cat" data-cat="all" aria-pressed="${MG.ui.gharCat === 'all'}">All</button>
        ${MG.data.gharCategories.map((c) => `<button class="chip" data-act="ghar-cat" data-cat="${c.id}" aria-pressed="${MG.ui.gharCat === c.id}">${esc(c.label)}</button>`).join('')}
      </div>
      <div class="stack mt12">${list.map((s) => {
        const done = st.gharHistory.filter((g) => g.scenario === s.id).length;
        return `<div class="card tap" data-go="ghar/prep/${s.id}" role="link" tabindex="0"><div class="row between"><span class="eyebrow">${esc(MG.data.gharCategories.find((c) => c.id === s.cat)?.label || '')}</span>${done ? `<span class="pill sage">${icon('check', 'sm')}Practised ${done}×</span>` : ''}</div><h3 class="mt4">${esc(s.title)}</h3><p class="sub small">${esc(s.sub)} · with ${esc(s.who)}</p></div>`;
      }).join('')}</div>
      <p class="small sub mt16">Simulated characters can't predict how real people will respond. Practice builds confidence and words, not certainty.</p>` };
  };
  MG.actions['ghar-cat'] = (el) => { MG.ui.gharCat = el.dataset.cat; MG.render(); };

  MG.ui.gharPrep = {};
  MG.screens.gharPrep = ({ id }) => {
    const sc = id === 'custom' ? MG.ui.customScenario : MG.data.scenarios.find((s) => s.id === id);
    if (!sc) return { html: back('ghar') + '<div class="empty">Scenario not found.</div>' };
    const prep = MG.ui.gharPrep[id] || (MG.ui.gharPrep[id] = { style: sc.style, checks: {}, showChecklist: false });
    return { html: `
      ${back('ghar', 'Ghar Talk')}
      <span class="eyebrow">${esc(MG.data.gharCategories.find((c) => c.id === sc.cat)?.label || 'Your situation')}</span>
      <h1 class="mt4">${esc(sc.title)}</h1>
      <p class="sub mt4">${esc(sc.sub)}</p>
      <div class="section-title"><h2>How does ${esc(sc.who)} usually communicate?</h2></div>
      <div class="grid2" data-tour="personas" role="group" aria-label="Character style">${Object.entries(MG.data.personas).map(([k, p]) => `<button class="persona" data-act="ghar-style" data-id="${esc(id)}" data-style="${k}" aria-pressed="${prep.style === k}"><b>${esc(p.label)}</b><span>${esc(p.desc)}</span></button>`).join('')}</div>
      <div class="card mt16">
        <button class="row between" style="width:100%" data-act="ghar-checklist" data-id="${esc(id)}" aria-expanded="${prep.showChecklist}"><b>Preparation checklist <span class="sub small">(optional)</span></b>${icon(prep.showChecklist ? 'x' : 'plus', 'sm')}</button>
        ${prep.showChecklist ? `<div class="mt8">${MG.data.prepChecklist.map((c, i) => `<label class="check ${prep.checks[i] ? 'done' : ''}"><input type="checkbox" data-check="${i}" ${prep.checks[i] ? 'checked' : ''}/><span>${esc(c)}</span></label>`).join('')}</div>` : ''}
      </div>
      <div class="card tint-amber mt12 small">
        <b>If a real conversation could be unsafe</b>
        <p class="mt4">${esc(sc.safety || 'If you think talking could lead to violence, threats or being thrown out, don\'t have this conversation alone. Talk to a counsellor or helpline first, and have a safe person nearby.')}</p>
        <button class="link mt8" data-act="support">See support options</button>
      </div>
      <p class="small sub mt12">This is a simulation. It can't predict how ${esc(sc.who)} will actually react.</p>
      <button class="btn accent block mt16" data-act="ghar-start" data-id="${esc(id)}">${icon('play', 'sm')}Start rehearsal</button>`,
      bind(root) {
        root.querySelectorAll('[data-check]').forEach((c) => c.addEventListener('change', () => { prep.checks[c.dataset.check] = c.checked; c.closest('.check').classList.toggle('done', c.checked); }));
      } };
  };
  Object.assign(MG.actions, {
    'ghar-style'(el) { MG.ui.gharPrep[el.dataset.id].style = el.dataset.style; MG.render(); },
    'ghar-checklist'(el) { const p = MG.ui.gharPrep[el.dataset.id]; p.showChecklist = !p.showChecklist; MG.render(); },
    'ghar-start'(el) {
      const id = el.dataset.id;
      const sc = id === 'custom' ? MG.ui.customScenario : MG.data.scenarios.find((s) => s.id === id);
      MG.ui.gharSession = MG.engine.ghar.start(sc, MG.ui.gharPrep[id].style);
      MG.go('ghar/play');
    },
  });

  MG.screens.gharCustom = () => {
    const p = MG.ui.customPrefill || {};
    return { html: `
      ${back('ghar', 'Ghar Talk')}
      <h1>Describe your situation</h1>
      <p class="sub mt4">We'll build a rehearsal around it. Nothing here leaves this tab.</p>
      <label class="field" for="cu-who">Who do you need to talk to?</label>
      <input type="text" id="cu-who" placeholder="e.g. Papa, Prof. Rao, Riya" value="${esc(p.who || '')}" maxlength="30" />
      <label class="field" for="cu-rel">Your relationship</label>
      <select id="cu-rel">${[['parent', 'Parent or family'], ['professor', 'Professor or teacher'], ['friend', 'Friend'], ['roommate', 'Roommate'], ['partner', 'Partner'], ['other', 'Someone else']].map(([v, l]) => `<option value="${v}" ${p.relation === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <label class="field" for="cu-say">What do you want them to understand?</label>
      <textarea id="cu-say" placeholder="e.g. I want to take a gap year to prepare properly.">${esc(p.say || '')}</textarea>
      <label class="field" for="cu-fear">What are you afraid they'll say first? <span class="sub">(optional)</span></label>
      <input type="text" id="cu-fear" placeholder="e.g. Gap year? Log kya kahenge?" value="${esc(p.fear || '')}" />
      <div id="cu-msg" class="mt12"></div>
      <button class="btn accent block mt16" id="cu-go">Continue</button>`,
      bind(root) {
        root.querySelector('#cu-go').onclick = () => {
          const who = root.querySelector('#cu-who').value.trim(), say = root.querySelector('#cu-say').value.trim();
          if (!who || !say) { root.querySelector('#cu-msg').innerHTML = '<p class="small" style="color:var(--danger)">Add who it is and what you want to say.</p>'; return; }
          const all = say + ' ' + root.querySelector('#cu-fear').value;
          const s = MG.safety.check(all);
          if (['crisis', 'danger'].includes(s.level)) { root.querySelector('#cu-msg').innerHTML = MG.safety.cardHtml(s); return; }
          MG.ui.customScenario = MG.engine.ghar.customScenario({ who, relation: root.querySelector('#cu-rel').value, say, fear: root.querySelector('#cu-fear').value });
          delete MG.ui.gharPrep.custom;
          MG.ui.customPrefill = null;
          MG.go('ghar/prep/custom');
        };
      } };
  };

  MG.screens.gharPlay = () => {
    const ses = MG.ui.gharSession;
    if (!ses) return { html: back('ghar') + '<div class="empty">No rehearsal in progress.</div>' };
    const sc = ses.scenario;
    const persona = MG.data.personas[ses.style];
    const turn = sc.turns[ses.turn];
    const pending = MG.ui.gharPending;
    return { html: `
      <div class="row between"><button class="back" data-go="ghar">${icon('left', 'sm')}Leave</button><span class="pill lav">Round ${Math.min(ses.turn + 1, sc.turns.length)} of ${sc.turns.length}</span></div>
      <h2>${esc(sc.title)}</h2>
      <p class="sub small">${esc(sc.who)} · ${esc(persona.label)}</p>
      <div class="openness mt8"><span>How open they seem</span><div class="progress-bar"><div style="width:${ses.openness}%"></div></div><span>${ses.openness >= 65 ? 'Open' : ses.openness >= 40 ? 'Unsure' : 'Guarded'}</span></div>
      <div class="mt12" aria-live="polite">${ses.log.map((l) => l.who === 'char' ? `<div class="char-line"><span class="who">${esc(sc.who)}</span>${esc(l.text)}</div>` : `<div class="user-line">${esc(l.text)}</div>`).join('')}</div>
      ${pending ? `<div class="feedback ${['defensive', 'withdraw'].includes(pending.type) ? 'low' : 'good'}"><b>${esc(MG.data.replyTypes[pending.type])}.</b> ${pending.type === 'defensive' ? 'Understandable, but it usually makes people defend themselves.' : pending.type === 'withdraw' ? 'Pulling back is okay. You can also say "Can we continue later?"' : 'This tends to keep the conversation open.'}</div>
        <button class="btn block mt12" data-act="ghar-continue">${MG.engine.ghar.done(ses) ? 'See feedback' : 'Continue'}</button>`
      : turn ? `<p class="sub mt12">How would you respond?</p>
        ${turn.map((o, i) => `<button class="opt" data-act="ghar-pick" data-i="${i}">${esc(o.t)}</button>`).join('')}
        <label class="field" for="own">…or say it your way</label>
        <textarea id="own" style="min-height:70px" placeholder="Type what you'd actually say"></textarea>
        <button class="btn soft block mt8" data-act="ghar-own">Use my words</button>` : ''}
      <p class="small sub mt16">Simulation only. Real people may respond differently.</p>`,
      bind() { if (pending) window.scrollTo(0, document.body.scrollHeight); } };
  };
  Object.assign(MG.actions, {
    'ghar-pick'(el) {
      const ses = MG.ui.gharSession; const turn = ses.scenario.turns[ses.turn]; const o = turn[+el.dataset.i];
      MG.engine.ghar.choose(ses, { text: o.t, type: o.type, alternatives: turn });
      MG.ui.gharPending = { type: o.type };
      MG.render();
    },
    'ghar-own'() {
      const v = document.getElementById('own').value.trim();
      if (!v) return MG.toast('Type a reply first');
      const s = MG.safety.check(v);
      if (['crisis', 'danger'].includes(s.level)) { MG.sheet.open(MG.safety.cardHtml(s) + '<button class="btn block mt12" data-act="sheet-close">Close</button>', { label: 'Support' }); return; }
      const ses = MG.ui.gharSession; const turn = ses.scenario.turns[ses.turn];
      const type = MG.engine.ghar.classify(v);
      MG.engine.ghar.choose(ses, { text: v, type, alternatives: turn, free: true });
      MG.ui.gharPending = { type };
      MG.render();
    },
    'ghar-continue'() {
      MG.ui.gharPending = null;
      const ses = MG.ui.gharSession;
      if (MG.engine.ghar.done(ses)) {
        const fb = MG.engine.ghar.feedback(ses);
        MG.ui.gharResult = { fb, script: MG.engine.ghar.script(ses) };
        S().gharHistory.push({ date: MG.date.key(), scenario: ses.scenario.id, style: ses.style, types: ses.choices.map((c) => c.type), openness: ses.openness });
        MG.store.logPractice('ghar', ses.scenario.id);
        MG.go('ghar/result');
      } else MG.render();
    },
  });

  MG.screens.gharResult = () => {
    const ses = MG.ui.gharSession, res = MG.ui.gharResult;
    if (!ses || !res) return { html: back('ghar') + '<div class="empty">No results yet.</div>' };
    const { fb } = res;
    const lbl = (v) => (v == null ? 'Not needed' : v >= 70 ? 'Strong' : v >= 45 ? 'Developing' : 'Try next time');
    const otherStyles = Object.keys(MG.data.personas).filter((k) => k !== ses.style).slice(0, 3);
    return { html: `
      ${back('ghar', 'Ghar Talk')}
      <span class="eyebrow">Rehearsal complete</span>
      <h1 class="mt4">${esc(fb.outcome.title)}</h1>
      <p class="sub mt4">${esc(fb.outcome.text)}</p>
      <div class="card mt16">
        <h2>Your communication</h2>
        ${fb.dims.map((d) => `<div class="score-row"><span class="lbl">${esc(d.label)}</span><span class="bar"><div style="width:${d.score ?? 0}%"></div></span><span class="val">${lbl(d.score)}</span></div><p class="sub small" style="margin:-2px 0 6px">${esc(d.tip)}</p>`).join('')}
      </div>
      ${fb.alternatives.length ? `<div class="card mt12"><h2>Other ways you could say it</h2>${fb.alternatives.map((a) => `<div class="mt12"><p class="quote">You said: "${esc(a.said)}"</p><p class="small mt8"><b>Try instead:</b></p><ul class="dots-list">${a.tryInstead.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>`
      : `<div class="card tint-sage mt12"><b>No defensive or shut-down replies this time.</b> <span class="ink2">That's hard to do under pressure.</span></div>`}
      <div class="card mt12">
        <h2>Your script</h2>
        <p class="sub small mt4">Edit it into your own words. Practise it out loud, or copy it.</p>
        <textarea class="script-box mt8" id="script" aria-label="Your conversation script">${esc(res.script)}</textarea>
        <div class="btn-row"><button class="btn soft" data-act="ghar-copy">${icon('copy', 'sm')}Copy</button><button class="btn soft" data-act="ghar-save">${icon('pen', 'sm')}Save to journal</button></div>
      </div>
      <div class="card mt12">
        <h2>Practise again</h2>
        <p class="sub small mt4">Same conversation, different kind of person:</p>
        <div class="chips mt8">${otherStyles.map((k) => `<button class="chip" data-act="ghar-again" data-style="${k}">${esc(MG.data.personas[k].label)}</button>`).join('')}</div>
      </div>
      <div class="card tint-amber mt12 small"><b>Remember:</b> this was a simulation. Real people can react better or worse. If the real conversation might be unsafe, talk to a counsellor first. <button class="link" data-act="support">Support options</button></div>` };
  };
  Object.assign(MG.actions, {
    'ghar-copy'() { MG.copy(document.getElementById('script').value); },
    'ghar-save'() { S().journal.unshift({ id: MG.store.uid(), date: MG.date.key(), mode: 'script', text: document.getElementById('script').value }); MG.store.logPractice('reflection', 'ghar-script'); MG.toast('Saved to journal (this session)'); },
    'ghar-again'(el) { const sc = MG.ui.gharSession.scenario; MG.ui.gharSession = MG.engine.ghar.start(sc, el.dataset.style); MG.go('ghar/play'); },
  });
})();
