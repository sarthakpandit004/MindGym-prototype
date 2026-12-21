/* Toolkit screens */
(() => {
  const S = () => MG.store.get();
  const { icon, esc } = MG;
  const back = (to, label = 'Toolkit') => `<button class="back" data-go="${to}">${icon('left', 'sm')}${label}</button>`;
  const head = (title, sub) => `<h1>${esc(title)}</h1>${sub ? `<p class="sub mt4">${esc(sub)}</p>` : ''}`;

  /* ================= HUB ================= */
  MG.screens.toolkit = () => {
    const items = [
      ['toolkit/exercises', 'wind', 'sage', 'Exercises', '60-second skills for calm and clarity'],
      ['toolkit/journal', 'pen', 'accent', 'Thought Dump', 'Private journal, optionally organised'],
      ['toolkit/events', 'calendar', 'amber', 'Life Events', 'Exams, results, placements, moving…'],
      ['toolkit/friend', 'heart', 'accent', 'Help a Friend', 'How to support someone who\'s struggling'],
      ['toolkit/parents', 'home', 'lav', 'Parent Bridge', 'Lessons you can share with parents'],
      ['toolkit/circle', 'users', 'sage', 'Trusted Circle', 'People you choose, with consent'],
      ['toolkit/campus', 'campus', 'lav', S().profile.age === '13-17' ? 'School Support' : 'Campus Support', 'Counsellors, booking and workshops'],
    ];
    return { html: `${head('Toolkit', 'Everything beyond your daily routine.')}
      <div class="stack mt16">${items.map(([go, ic, tint, t, s]) => `<div class="card tap row" data-go="${go}" role="link" tabindex="0"><span class="ico-tile ${tint}">${icon(ic)}</span><div class="grow"><b>${t}</b><p class="sub small">${s}</p></div>${icon('right')}</div>`).join('')}</div>` };
  };

  /* ================= EXERCISES ================= */
  MG.screens.exercises = () => {
    const st = S();
    return { html: `${back('toolkit')}${head('Exercises', 'Short, evidence-informed practices. Rate them and your routine adapts.')}
      <div class="stack mt16">${MG.data.exercises.map((e) => {
        const fb = st.exFeedback[e.id];
        return `<div class="card row"><span class="ico-tile ${e.skill === 'calm' ? 'sage' : e.skill === 'connection' ? 'accent' : 'lav'}">${icon(e.kind === 'breath' ? 'wind' : e.kind === 'prompt' ? 'pen' : e.kind === 'action' ? 'heart' : 'clock')}</span>
          <div class="grow"><b>${esc(e.title)}</b><p class="sub small">${e.secs}s${fb?.up ? ` · rated helpful ${fb.up}×` : ''}${st.profile.pinnedExercise === e.id ? ' · pinned' : ''}</p></div>
          <button class="btn soft sm" data-act="exercise" data-id="${e.id}" aria-label="Start ${esc(e.title)}">${icon('play', 'sm')}</button></div>`;
      }).join('')}</div>` };
  };

  /* ================= THOUGHT DUMP ================= */
  const MODES = [
    { id: 'free', label: 'Free writing', prompt: 'Just write. No structure needed.' },
    { id: 'guided', label: 'Guided reflection', prompt: 'What happened today that\'s still on your mind? How did it make you feel?' },
    { id: 'gratitude', label: 'Gratitude', prompt: 'Three small things you\'re grateful for today, and why.' },
    { id: 'problem', label: 'Problem solving', prompt: 'What\'s the problem? What have you tried? What\'s one small next step?' },
    { id: 'emotion', label: 'Emotional processing', prompt: 'What are you feeling? Where do you feel it in your body? What does it need?' },
  ];
  MG.screens.journal = () => {
    const st = S();
    return { html: `${back('toolkit')}${head('Thought Dump', 'Write without needing to make sense. Private to this tab.')}
      <button class="btn accent block mt16" data-go="toolkit/journal/new">${icon('plus', 'sm')}New entry</button>
      <div class="mt16">${st.journal.length ? st.journal.map((j) => `<div class="card tap" data-go="toolkit/journal/${j.id}" role="link" tabindex="0"><div class="row between"><span class="pill">${esc(MODES.find((m) => m.id === j.mode)?.label || ({ exercise: 'From an exercise', script: 'Ghar Talk script', guided: 'Reflection' })[j.mode] || j.mode)}</span><span class="sub small">${MG.date.fmt(j.date)}</span></div><p class="mt8 small ink2">${esc(j.text.slice(0, 120))}${j.text.length > 120 ? '…' : ''}</p>${j.organised ? '<span class="pill sage mt8">Organised</span>' : ''}</div>`).join('') : '<div class="empty">No entries yet. Your thoughts are safe here.</div>'}</div>
      ${st.journal.length ? '<button class="btn ghost block mt16" data-act="journal-delete-all">' + icon('trash', 'sm') + 'Delete all journal entries</button>' : ''}` };
  };
  MG.ui.jmode = 'free';
  MG.screens.journalNew = () => {
    const m = MODES.find((x) => x.id === MG.ui.jmode);
    return { html: `${back('toolkit/journal', 'Thought Dump')}<h1>New entry</h1>
      <div class="chips mt12" role="group" aria-label="Writing mode">${MODES.map((x) => `<button class="chip" data-act="jmode" data-id="${x.id}" aria-pressed="${x.id === MG.ui.jmode}">${x.label}</button>`).join('')}</div>
      <p class="sub mt12">${esc(m.prompt)}</p>
      <textarea id="jtext" class="mt8" style="min-height:220px" aria-label="Journal entry">${esc(MG.ui.jdraft || '')}</textarea>
      <div id="jmsg"></div>
      <button class="btn accent block mt12" id="jsave">Save entry</button>
      <p class="small sub mt8">Nothing is analysed unless you ask. Entries disappear when you close this tab.</p>`,
      bind(root) {
        const ta = root.querySelector('#jtext');
        ta.focus();
        ta.addEventListener('input', () => { MG.ui.jdraft = ta.value; });
        root.querySelector('#jsave').onclick = () => {
          const text = ta.value.trim();
          if (!text) return MG.toast('Write something first');
          const entry = { id: MG.store.uid(), date: MG.date.key(), mode: MG.ui.jmode, text };
          S().journal.unshift(entry);
          MG.store.logPractice('reflection', 'journal');
          MG.ui.jdraft = '';
          const s = MG.safety.check(text);
          if (['crisis', 'danger'].includes(s.level)) MG.ui.journalSafety = { id: entry.id, result: s };
          MG.go('toolkit/journal/' + entry.id);
        };
      } };
  };
  MG.actions.jmode = (el) => { MG.ui.jdraft = document.getElementById('jtext')?.value || ''; MG.ui.jmode = el.dataset.id; MG.render(); };
  MG.screens.journalEntry = ({ id }) => {
    const j = S().journal.find((x) => x.id === id);
    if (!j) return { html: back('toolkit/journal', 'Thought Dump') + '<div class="empty">Entry not found.</div>' };
    const safety = MG.ui.journalSafety?.id === id ? MG.ui.journalSafety.result : null;
    const o = j.organised;
    const sec = (title, items, empty) => `<div class="mt12"><h3>${title}</h3>${items.length ? `<ul class="dots-list">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p class="sub small">${empty}</p>`}</div>`;
    return { html: `${back('toolkit/journal', 'Thought Dump')}
      <div class="row between"><span class="pill">${MG.date.fmt(j.date, { day: 'numeric', month: 'long' })}</span><button class="btn ghost sm" data-act="journal-delete" data-id="${j.id}">${icon('trash', 'sm')}Delete</button></div>
      ${safety ? `<div class="mt12">${MG.safety.cardHtml(safety)}</div>` : ''}
      <div class="card mt12"><p style="white-space:pre-wrap">${esc(j.text)}</p></div>
      ${o ? `<div class="card mt12"><div class="row between"><h2>Organised</h2><span class="pill">Rule-based</span></div>
          ${sec('Feelings expressed', o.feelings, 'No feeling words found. That\'s fine.')}
          ${sec('Main concerns', o.concerns, 'Nothing stood out as a worry.')}
          ${sec('Things within your control', o.control, 'No "I can / I will" sentences found. What\'s one small thing you could do?')}
          ${sec('Possible next steps', o.next, '')}
          <p class="small sub mt12">How this works: MindGym looks for feeling words, worry words, topics and "I can / I will" phrases in your entry, on this device. It doesn't understand context, so it can be wrong.</p>
          <button class="btn ghost sm mt8" data-act="journal-unorganise" data-id="${j.id}">Remove organised view</button></div>`
      : `<div class="card tint-sage mt12"><h3>Organise this entry?</h3><p class="sub small mt4">Sort it into feelings, concerns, what's in your control, and possible next steps. Runs on this device using simple keyword rules. Nothing is sent anywhere.</p>
          <label class="check mt8"><input type="checkbox" id="org-ok"/><span>Yes, I'm okay with MindGym organising this entry</span></label>
          <button class="btn mt8" id="org-go" disabled>Organise</button></div>`}`,
      bind(root) {
        const ok = root.querySelector('#org-ok');
        if (ok) { ok.onchange = () => { root.querySelector('#org-go').disabled = !ok.checked; }; root.querySelector('#org-go').onclick = () => { j.organised = MG.engine.organise(j.text); MG.render(); }; }
      } };
  };
  Object.assign(MG.actions, {
    'journal-delete'(el) { if (!confirm('Delete this entry? This can\'t be undone.')) return; const st = S(); st.journal = st.journal.filter((j) => j.id !== el.dataset.id); MG.toast('Entry deleted'); MG.go('toolkit/journal'); },
    'journal-delete-all'() { if (!confirm('Delete all journal entries? This can\'t be undone.')) return; S().journal = []; MG.toast('All entries deleted'); MG.render(); },
    'journal-unorganise'(el) { const j = S().journal.find((x) => x.id === el.dataset.id); delete j.organised; MG.render(); },
  });

  /* ================= LIFE EVENTS ================= */
  MG.screens.events = () => {
    const st = S();
    const mine = st.events.map((e) => ({ ...e, days: MG.date.daysUntil(e.date) })).sort((a, b) => a.days - b.days);
    const upcoming = mine.filter((e) => e.days >= 0), past = mine.filter((e) => e.days < 0);
    const card = (e) => { const j = MG.data.journeys.find((x) => x.id === e.journey); return `<div class="card tap row" data-go="toolkit/events/${e.id}" role="link" tabindex="0"><span class="ico-tile amber">${icon(j?.icon || 'calendar')}</span><div class="grow"><b>${esc(e.title)}</b><p class="sub small">${esc(j?.title || 'Custom event')} · ${MG.date.fmt(e.date)}</p></div><span class="pill ${e.days <= 7 && e.days >= 0 ? 'amber' : ''}">${e.days === 0 ? 'Today' : e.days > 0 ? e.days + 'd' : 'Past'}</span></div>`; };
    return { html: `${back('toolkit')}${head('Life Events', 'Structured support for the big moments.')}
      <div data-tour="events">
      <div class="section-title"><h2>Your events</h2><button class="link" data-act="event-new">+ Add</button></div>
      ${upcoming.length ? `<div class="stack">${upcoming.map(card).join('')}</div>` : '<div class="empty">No upcoming events. Add one below.</div>'}
      ${past.length ? `<div class="section-title"><h2>Past</h2></div><div class="stack">${past.map(card).join('')}</div>` : ''}
      </div>
      <div class="section-title"><h2>Support journeys</h2></div>
      <div class="grid2">${MG.data.journeys.map((j) => `<button class="card tap" style="text-align:left" data-act="event-new" data-journey="${j.id}"><span class="ico-tile amber">${icon(j.icon)}</span><h3 class="mt8">${esc(j.title)}</h3></button>`).join('')}</div>` };
  };
  MG.actions['event-new'] = (el) => {
    const jid = el.dataset.journey || 'exam';
    const j = MG.data.journeys.find((x) => x.id === jid);
    const sh = MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">New life event</span><h1 class="mt4">Add an event</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
      <label class="field" for="ev-type">Type</label>
      <select id="ev-type">${MG.data.journeys.map((x) => `<option value="${x.id}" ${x.id === jid ? 'selected' : ''}>${x.title}</option>`).join('')}<option value="custom">Something else</option></select>
      <label class="field" for="ev-title">Name</label>
      <input type="text" id="ev-title" value="${esc(j.title)}" maxlength="50" />
      <label class="field" for="ev-date">Date</label>
      <input type="date" id="ev-date" value="${MG.date.key(MG.date.addDays(j.offset))}" />
      <button class="btn accent block mt16" id="ev-save">Add event</button>`, { label: 'Add event' });
    sh.querySelector('#ev-type').onchange = (e) => { const x = MG.data.journeys.find((y) => y.id === e.target.value); sh.querySelector('#ev-title').value = x ? x.title : ''; if (x) sh.querySelector('#ev-date').value = MG.date.key(MG.date.addDays(x.offset)); };
    sh.querySelector('#ev-save').onclick = () => {
      const title = sh.querySelector('#ev-title').value.trim(), date = sh.querySelector('#ev-date').value;
      if (!title || !date) return MG.toast('Add a name and date');
      const ev = { id: MG.store.uid(), journey: sh.querySelector('#ev-type').value, title, date, checklist: {}, reflection: '' };
      S().events.push(ev);
      MG.sheet.close(true);
      MG.go('toolkit/events/' + ev.id);
    };
  };
  MG.screens.eventDetail = ({ id }) => {
    const ev = S().events.find((e) => e.id === id);
    if (!ev) return { html: back('toolkit/events', 'Life Events') + '<div class="empty">Event not found.</div>' };
    const j = MG.data.journeys.find((x) => x.id === ev.journey) || { title: 'Custom event', checklist: ['Write down what you\'re worried about', 'Plan one thing to look forward to', 'Tell someone you trust about it'], coping: ['Take it one day at a time.', 'Notice what is in your control.'], exercises: ['name-it', 'box-breath'], reflection: 'How did it go, compared with what you expected?' };
    const days = MG.date.daysUntil(ev.date);
    const sc = j.rehearsal && MG.data.scenarios.find((s) => s.id === j.rehearsal);
    const doneN = j.checklist.filter((_, i) => ev.checklist[i]).length;
    return { html: `${back('toolkit/events', 'Life Events')}
      <span class="eyebrow">${esc(j.title)}</span>
      <h1 class="mt4">${esc(ev.title)}</h1>
      <div class="card hero mt12 row between"><div><p class="sub small">${MG.date.fmt(ev.date, { weekday: 'long', day: 'numeric', month: 'long' })}</p><h2 class="mt4">${days === 0 ? 'Today' : days > 0 ? `${days} day${days === 1 ? '' : 's'} to go` : `${-days} day${days === -1 ? '' : 's'} ago`}</h2></div><button class="btn soft sm" data-act="event-checkin" data-tag="${ev.journey === 'exam' || ev.journey === 'result' ? 'Exams' : ''}">Check in</button></div>
      <div class="card mt12"><div class="row between"><h2>Preparation checklist</h2><span class="pill sage">${doneN}/${j.checklist.length}</span></div>
        ${j.checklist.map((c, i) => `<label class="check ${ev.checklist[i] ? 'done' : ''}"><input type="checkbox" data-ci="${i}" ${ev.checklist[i] ? 'checked' : ''}/><span>${esc(c)}</span></label>`).join('')}</div>
      <div class="card mt12"><h2>Coping strategies</h2><ul class="dots-list mt8">${j.coping.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
      <div class="card mt12"><h2>Recommended exercises</h2>${j.exercises.map((x) => { const e = MG.data.exercises.find((y) => y.id === x); return `<div class="list-item"><div class="grow"><b>${esc(e.title)}</b><p class="sub small">${e.secs}s</p></div><button class="btn soft sm" data-act="exercise" data-id="${e.id}">Start</button></div>`; }).join('')}</div>
      ${sc ? `<div class="card tint-lav tap mt12" data-go="ghar/prep/${sc.id}" role="link" tabindex="0"><span class="pill lav">Optional rehearsal</span><h3 class="mt8">${esc(sc.title)}</h3><p class="sub small">${esc(sc.sub)}</p></div>` : ''}
      <div class="card mt12"><h2>Follow-up reflection</h2><p class="sub small mt4">${esc(j.reflection)}${days > 0 ? ' (for after the event)' : ''}</p><textarea id="ev-ref" class="mt8" aria-label="Reflection">${esc(ev.reflection || '')}</textarea><button class="btn soft sm mt8" id="ev-ref-save">Save reflection</button></div>
      <div class="card mt12 row tap" data-act="support" role="button" tabindex="0"><span class="ico-tile danger">${icon('lifebuoy')}</span><div class="grow"><b>Human support</b><p class="sub small">Counsellors and helplines, if this gets heavy</p></div>${icon('right')}</div>
      <button class="btn ghost block mt16" data-act="event-delete" data-id="${ev.id}">${icon('trash', 'sm')}Remove event</button>`,
      bind(root) {
        root.querySelectorAll('[data-ci]').forEach((c) => c.onchange = () => { ev.checklist[c.dataset.ci] = c.checked; MG.render(); });
        root.querySelector('#ev-ref-save').onclick = () => { ev.reflection = root.querySelector('#ev-ref').value; if (ev.reflection.trim()) MG.store.logPractice('reflection', 'event'); MG.toast('Reflection saved'); };
      } };
  };
  MG.actions['event-checkin'] = (el) => MG.openCheckin({ eventTag: el.dataset.tag || undefined });
  MG.actions['event-delete'] = (el) => { if (!confirm('Remove this event?')) return; const st = S(); st.events = st.events.filter((e) => e.id !== el.dataset.id); MG.go('toolkit/events'); };

  /* ================= HELP A FRIEND ================= */
  MG.screens.friend = () => {
    const H = MG.data.helpFriend, st = S();
    const block = (title, items) => `<div class="card mt12"><h2>${title}</h2><ul class="dots-list mt8">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
    return { html: `${back('toolkit')}${head('Help a Friend', 'How to show up for someone who\'s struggling, without carrying it all yourself.')}
      <div class="card tint-sage mt16"><b>You're not responsible for treating or rescuing your friend.</b><p class="ink2 small mt4">Your job is to care, listen, and help them reach people who can help. That's enough.</p></div>
      <div class="section-title"><h2>Practise</h2></div>
      <div class="stack">${H.scenarios.map((s, i) => `<div class="card tap row" data-go="toolkit/friend/${i}" role="link" tabindex="0"><span class="ico-tile accent">${icon('heart')}</span><div class="grow"><b>${esc(s.title)}</b><p class="sub small">${s.steps.length} moments · choose how you respond</p></div>${st.friendDone[i] ? `<span class="pill sage">${icon('check', 'sm')}</span>` : icon('right')}</div>`).join('')}</div>
      ${block('Conversation starters', H.starters)}
      <div class="card mt12"><h2>Active listening, in 3 moves</h2><ol class="dots-list mt8"><li><b>Reflect:</b> "Sounds like exams have been crushing you."</li><li><b>Ask open questions:</b> "What's been the hardest part?"</li><li><b>Hold the advice</b> until they ask, or until you ask "Want ideas, or just to vent?"</li></ol></div>
      ${block('Common mistakes', H.mistakes)}
      ${block('Respectful ways to check in', H.checkins)}
      <div class="card tint-danger mt12"><h2>When to involve an adult or professional</h2><p class="small mt8">${esc(H.escalate)}</p><button class="btn sm mt8" data-act="support">See helplines</button></div>
      ${block('Your boundaries matter too', H.boundaries)}` };
  };
  MG.ui.friendState = {};
  MG.screens.friendScenario = ({ i }) => {
    const sc = MG.data.helpFriend.scenarios[+i];
    if (!sc) return { html: back('toolkit/friend', 'Help a Friend') };
    const fs = MG.ui.friendState[i] || (MG.ui.friendState[i] = { step: 0, picks: [] });
    const done = fs.step >= sc.steps.length;
    const cur = sc.steps[Math.min(fs.step, sc.steps.length - 1)];
    const pick = fs.picks[fs.step];
    return { html: `${back('toolkit/friend', 'Help a Friend')}<h1>${esc(sc.title)}</h1>
      ${sc.steps.slice(0, Math.min(fs.step + 1, sc.steps.length)).map((st, si) => `<div class="char-line"><span class="who">Your friend</span>${esc(st.friend)}</div>${fs.picks[si] != null ? `<div class="user-line">${esc(st.opts[fs.picks[si]].t)}</div><div class="feedback ${st.opts[fs.picks[si]].q === 'good' ? 'good' : st.opts[fs.picks[si]].q === 'mid' ? 'mid' : 'low'}">${esc(st.opts[fs.picks[si]].fb)}</div>` : ''}`).join('')}
      ${done ? `<div class="card tint-sage mt16"><b>Scenario complete.</b><p class="small ink2 mt4">Real conversations are messier, and that's okay. Showing up imperfectly still matters.</p></div>
        <div class="btn-row"><button class="btn soft" data-act="friend-reset" data-i="${i}">Try again</button><button class="btn" data-go="toolkit/friend">Done</button></div>`
      : pick == null ? `<p class="sub mt12">How do you respond?</p>${cur.opts.map((o, oi) => `<button class="opt" data-act="friend-pick" data-i="${i}" data-o="${oi}">${esc(o.t)}</button>`).join('')}`
      : `<button class="btn block mt12" data-act="friend-next" data-i="${i}">Continue</button>`}` };
  };
  Object.assign(MG.actions, {
    'friend-pick'(el) { const fs = MG.ui.friendState[el.dataset.i]; fs.picks[fs.step] = +el.dataset.o; MG.render(); },
    'friend-next'(el) { const i = el.dataset.i; const fs = MG.ui.friendState[i]; fs.step++; if (fs.step >= MG.data.helpFriend.scenarios[+i].steps.length) { S().friendDone[i] = true; MG.store.logPractice('friend', 'scenario-' + i); } MG.render(); },
    'friend-reset'(el) { MG.ui.friendState[el.dataset.i] = { step: 0, picks: [] }; MG.render(); },
  });

  /* ================= PARENT BRIDGE ================= */
  const LANGS = [['hi', 'हिंदी'], ['hing', 'Hinglish'], ['en', 'English']];
  const langSeg = () => `<div class="seg" role="group" aria-label="Language">${LANGS.map(([k, l]) => `<button data-act="plang" data-l="${k}" aria-pressed="${S().settings.parentLang === k}">${l}</button>`).join('')}</div>`;
  MG.actions.plang = (el) => { S().settings.parentLang = el.dataset.l; MG.store.save(); MG.render(); };
  MG.screens.parents = () => {
    const st = S(), L = st.settings.parentLang;
    return { html: `${back('toolkit')}${head('Parent Bridge', 'Short lessons for Indian parents. Preview them, then share if you choose.')}
      <div class="card tint-lav mt12 small">${icon('shield', 'sm')} Sharing a lesson never includes your moods, journal, chats or anything about you. It's just the lesson.</div>
      <div class="row between mt16"><h2>Lessons</h2>${langSeg()}</div>
      <div class="stack mt12">${MG.data.parentLessons.map((l) => `<div class="card tap row" data-go="toolkit/parents/${l.id}" role="link" tabindex="0"><span class="ico-tile lav">${icon('home')}</span><div class="grow"><b>${esc(l.title[L])}</b><p class="sub small">${l.mins} min · interactive</p></div>${st.parentViewed[l.id] ? `<span class="pill sage">${icon('check', 'sm')}</span>` : icon('right')}</div>`).join('')}</div>` };
  };
  MG.ui.parentPick = {};
  MG.screens.parentLesson = ({ id }) => {
    const st = S(), L = st.settings.parentLang;
    const l = MG.data.parentLessons.find((x) => x.id === id);
    if (!l) return { html: back('toolkit/parents', 'Parent Bridge') };
    if (!st.parentViewed[id]) { st.parentViewed[id] = true; MG.store.logPractice('parent', id); }
    const pk = MG.ui.parentPick[id];
    const msg = `${l.title[L]}\n\n${l.body[L]}\n\n— MindGym Parent Bridge (${l.mins}-minute lesson for parents)`;
    return { html: `${back('toolkit/parents', 'Parent Bridge')}
      <div class="row between"><span class="eyebrow">${l.mins}-minute lesson</span>${langSeg()}</div>
      <h1 class="mt8">${esc(l.title[L])}</h1>
      <div class="card mt12"><p style="font-size:16px;line-height:1.6">${esc(l.body[L])}</p></div>
      <div class="card mt12"><h2>Try it: what would a parent say?</h2><p class="sub mt4">${esc(l.scenario.q)}</p>
        ${l.scenario.opts.map((o, i) => `<button class="opt" data-act="ppick" data-id="${id}" data-i="${i}" ${pk != null ? 'disabled' : ''} style="${pk === i ? 'border-color:var(--lav)' : ''}">${esc(o.t)}</button>${pk === i ? `<div class="feedback ${o.good ? 'good' : 'low'}">${esc(o.fb)}</div>` : ''}`).join('')}
        ${pk != null ? `<button class="link mt8" data-act="ppick-reset" data-id="${id}">Try another answer</button>` : ''}</div>
      <div class="card mt12"><h2>Reflection questions for parents</h2><ul class="dots-list mt8">${l.reflect.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>
      <div class="card mt12"><h2>Share this lesson</h2><p class="sub small mt4">Preview exactly what will be sent. Nothing about you is included.</p>
        <div class="char-line" style="background:var(--sage-soft);white-space:pre-wrap"><span class="who" style="color:var(--sage)">WhatsApp preview</span>${esc(msg)}</div>
        <a class="btn accent block" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">Open in WhatsApp</a>
        <p class="small sub mt8">Opens WhatsApp with this text. You choose who to send it to, or not to send it at all.</p></div>` };
  };
  MG.actions.ppick = (el) => { MG.ui.parentPick[el.dataset.id] = +el.dataset.i; MG.render(); };
  MG.actions['ppick-reset'] = (el) => { delete MG.ui.parentPick[el.dataset.id]; MG.render(); };

  /* ================= TRUSTED CIRCLE ================= */
  const TEMPLATES = [
    'Hey, I\'m having a rough week. Could we talk sometime soon?',
    'No need to fix anything. Could I just vent for 10 minutes?',
    'Would you be up for a walk or chai this week? Could use the company.',
    'Just letting you know things are a bit heavy right now. A message would mean a lot.',
  ];
  MG.screens.circle = () => {
    const c = S().circle;
    const accepted = c.members.filter((m) => m.status === 'accepted');
    return { html: `${back('toolkit')}${head('Trusted Circle', 'A few people you choose, who agree to be there. Everything is consent-based.')}
      <div class="card mt16" data-tour="circle"><h2>What's shared, and what never is</h2>
        <div class="row top mt8"><span class="ico-tile sage">${icon('check', 'sm')}</span><p class="small">Only messages <b>you</b> choose to send, when you choose to send them.</p></div>
        <div class="row top mt8"><span class="ico-tile accent">${icon('x', 'sm')}</span><p class="small">Never your moods, check-ins, journal, chats, scores or app activity.</p></div>
        <div class="row top mt8"><span class="ico-tile lav">${icon('info', 'sm')}</span><p class="small">MindGym never messages your circle because you've been inactive. Not opening an app doesn't mean something is wrong.</p></div>
      </div>
      <div class="section-title"><h2>Your circle</h2><span class="sub small">${c.members.length}/3</span></div>
      <div class="card">
        ${c.members.length ? c.members.map((m) => `<div class="list-item"><span class="ico-tile ${m.status === 'accepted' ? 'sage' : 'amber'}">${esc(m.name[0].toUpperCase())}</span><div class="grow"><b>${esc(m.name)}</b><p class="sub small">${m.status === 'accepted' ? 'Accepted' : m.status === 'declined' ? 'Declined, and that\'s okay' : 'Invite sent (demo)'}</p></div>
          ${m.status === 'invited' ? `<button class="btn soft sm" data-act="circle-sim" data-id="${m.id}" data-r="accepted">Simulate accept</button>` : ''}
          <button class="icon-btn" data-act="circle-remove" data-id="${m.id}" aria-label="Remove ${esc(m.name)}">${icon('trash', 'sm')}</button></div>`).join('') : '<div class="empty">No one yet.</div>'}
        ${c.members.length < 3 ? `<div class="row mt12"><input type="text" id="circle-name" placeholder="Friend's name" maxlength="20" aria-label="Friend's name"/><button class="btn sm" data-act="circle-invite">Invite</button></div>` : ''}
      </div>
      <div class="card mt12"><h2>Reach out</h2><p class="sub small mt4">Pick a message, edit it if you like, and choose who gets it.</p>
        ${accepted.length ? `<div class="chips mt8">${TEMPLATES.map((t, i) => `<button class="chip" data-act="circle-tpl" data-i="${i}">${esc(t.split(/[.?]/)[0])}…</button>`).join('')}</div>
          <textarea id="circle-msg" class="mt8" style="min-height:80px" aria-label="Message">${esc(MG.ui.circleMsg || TEMPLATES[0])}</textarea>
          <div class="chips mt8">${accepted.map((m) => `<label class="chip" style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" data-to="${m.id}" checked/>${esc(m.name)}</label>`).join('')}</div>
          <button class="btn accent block mt12" data-act="circle-send" ${c.paused ? 'disabled' : ''}>Send (demo)</button>${c.paused ? '<p class="small sub mt4">Your circle is paused.</p>' : ''}`
        : '<p class="sub small mt8">Once someone accepts your invite, you can reach out here.</p>'}
      </div>
      ${c.log.length ? `<div class="card mt12"><h2>Sent (demo)</h2>${c.log.slice(0, 3).map((l) => `<div class="char-line" style="background:var(--sage-soft)"><span class="who" style="color:var(--sage)">To ${esc(l.to)} · simulated, not actually sent</span>${esc(l.text)}</div>`).join('')}</div>` : ''}
      <div class="card mt12"><h2>Settings</h2>
        <div class="list-item"><div class="grow"><b>Remind me to check in with my circle</b><p class="sub small">A gentle reminder to you, never to them</p></div>
          <select id="circle-rem" style="width:auto">${[['off', 'Off'], ['weekly', 'Weekly'], ['fortnightly', 'Every 2 weeks']].map(([v, l]) => `<option value="${v}" ${c.reminder === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="list-item"><div class="grow"><b>Pause my circle</b><p class="sub small">Nothing can be sent while paused</p></div><label class="toggle"><input type="checkbox" id="circle-pause" ${c.paused ? 'checked' : ''} aria-label="Pause circle"/><span></span></label></div>
        <p class="small sub mt8">Friends can leave your circle anytime from their invite link, no questions asked.</p>
      </div>`,
      bind(root) {
        root.querySelector('#circle-rem').onchange = (e) => { c.reminder = e.target.value; MG.toast(e.target.value === 'off' ? 'Reminders off' : 'Reminder set (demo)'); };
        root.querySelector('#circle-pause').onchange = (e) => { c.paused = e.target.checked; MG.render(); };
        const ta = root.querySelector('#circle-msg'); if (ta) ta.oninput = () => { MG.ui.circleMsg = ta.value; };
        const nm = root.querySelector('#circle-name'); if (nm) nm.addEventListener('keydown', (e) => { if (e.key === 'Enter') MG.actions['circle-invite'](); });
      } };
  };
  Object.assign(MG.actions, {
    'circle-invite'() {
      const name = document.getElementById('circle-name').value.trim();
      if (!name) return MG.toast('Add a name');
      const c = S().circle;
      const preview = `${S().profile.name} has invited you to their MindGym Trusted Circle. Being in it means they may sometimes reach out when they need support. You'll never see their moods, journal or chats, and you can leave anytime.`;
      const sh = MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">Consent-based invite</span><h1 class="mt4">Invite ${esc(name)}</h1></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div>
        <p class="sub">${esc(name)} will receive this and can accept or decline:</p>
        <div class="char-line" style="background:var(--sage-soft)"><span class="who" style="color:var(--sage)">Invite preview</span>${esc(preview)}<br><br>[Accept] [No thanks]</div>
        <button class="btn accent block mt12" id="inv-send">Send invite (demo)</button><p class="small sub mt8">In this prototype nothing is actually sent.</p>`, { label: 'Invite' });
      sh.querySelector('#inv-send').onclick = () => { c.members.push({ id: MG.store.uid(), name, status: 'invited', since: MG.date.key() }); MG.sheet.close(true); MG.toast('Invite sent (simulated)'); MG.render(); };
    },
    'circle-sim'(el) { const m = S().circle.members.find((x) => x.id === el.dataset.id); m.status = el.dataset.r; MG.toast(`${m.name} accepted (simulated)`); MG.render(); },
    'circle-remove'(el) { const c = S().circle; c.members = c.members.filter((m) => m.id !== el.dataset.id); MG.render(); },
    'circle-tpl'(el) { MG.ui.circleMsg = TEMPLATES[+el.dataset.i]; MG.render(); },
    'circle-send'() {
      const c = S().circle;
      const text = document.getElementById('circle-msg').value.trim();
      const to = [...document.querySelectorAll('[data-to]:checked')].map((x) => c.members.find((m) => m.id === x.dataset.to)?.name).filter(Boolean);
      if (!text || !to.length) return MG.toast('Write a message and pick someone');
      c.log.unshift({ to: to.join(', '), text, date: MG.date.key() });
      MG.store.logPractice('reachout', 'circle');
      MG.toast('Message simulated. Nothing was actually sent.');
      MG.render();
    },
  });

  /* ================= CAMPUS SUPPORT ================= */
  MG.screens.campus = () => {
    const st = S(), C = MG.data.campus;
    const upcoming = st.bookings.filter((b) => MG.date.daysUntil(b.date) >= 0);
    return { html: `${back('toolkit')}
      <span class="pill amber">Demo partner university</span>
      <h1 class="mt8">${st.profile.age === '13-17' ? 'School Support' : 'Campus Support'}</h1>
      <p class="sub mt4">${esc(C.name)}. All names, slots and workshops are demonstration data.</p>
      ${upcoming.length ? `<div class="section-title"><h2>Your appointments</h2></div>${upcoming.map((b) => { const co = C.counsellors.find((x) => x.id === b.counsellor); return `<div class="card row"><span class="ico-tile sage">${icon('calendar')}</span><div class="grow"><b>${esc(co.name)}</b><p class="sub small">${MG.date.fmt(b.date, { weekday: 'short', day: 'numeric', month: 'short' })} · ${b.slot} · ${b.mode}${b.prep ? ' · prep summary attached' : ''}</p></div><button class="btn ghost sm" data-act="booking-cancel" data-id="${b.id}">Cancel</button></div>`; }).join('')}` : ''}
      <div class="section-title" data-tour="campus"><h2>Counsellors</h2></div>
      <div class="stack">${C.counsellors.map((c) => `<div class="card"><div class="row"><span class="ico-tile lav">${esc(c.name.split(' ').slice(-1)[0][0])}</span><div class="grow"><b>${esc(c.name)}</b><p class="sub small">${esc(c.role)} · ${esc(c.focus)}</p><p class="small ink2">${c.days.map((d) => MG.date.WD[d]).join(', ')} · ${esc(c.langs)}</p></div></div><button class="btn soft block mt12 sm" data-act="book" data-id="${c.id}">Book a session</button></div>`).join('')}</div>
      <div class="section-title"><h2>Verified helplines</h2><span class="pill amber">Verify before launch</span></div>
      <div>${MG.safety.resourcesHtml()}</div>
      <div class="section-title"><h2>Upcoming workshops</h2></div>
      <div class="card">${C.workshops.map((w) => `<div class="list-item"><div class="grow"><b>${esc(w.title)}</b><p class="sub small">${MG.date.fmt(MG.date.key(MG.date.addDays(w.inDays)), { weekday: 'short', day: 'numeric', month: 'short' })} · ${esc(w.where)}</p></div><button class="btn ${st.rsvps[w.id] ? 'accent' : 'soft'} sm" data-act="rsvp" data-id="${w.id}" aria-pressed="${!!st.rsvps[w.id]}">${st.rsvps[w.id] ? 'Going' : 'RSVP'}</button></div>`).join('')}</div>
      <div class="section-title"><h2>Student support services</h2></div>
      <div class="card">${C.services.map((s) => `<div class="list-item"><div class="grow"><b>${esc(s.name)}</b><p class="sub small">${esc(s.detail)}</p></div></div>`).join('')}</div>
      <div class="card tint-amber tap mt16 row" data-go="institution" role="link" tabindex="0"><span class="ico-tile" style="background:var(--surface)">${icon('chart')}</span><div class="grow"><b>For universities: dashboard demo</b><p class="sub small">What a partner institution would see (aggregated, synthetic)</p></div>${icon('right')}</div>` };
  };
  MG.actions.rsvp = (el) => { const r = S().rsvps; r[el.dataset.id] = !r[el.dataset.id]; MG.toast(r[el.dataset.id] ? 'RSVP saved (demo)' : 'RSVP removed'); MG.render(); };
  MG.actions['booking-cancel'] = (el) => { const st = S(); st.bookings = st.bookings.filter((b) => b.id !== el.dataset.id); MG.toast('Appointment cancelled'); MG.render(); };
  MG.actions.book = (el) => {
    const C = MG.data.campus, co = C.counsellors.find((c) => c.id === el.dataset.id);
    const dates = []; for (let i = 1; dates.length < 5 && i < 21; i++) { const d = MG.date.addDays(i); if (co.days.includes(d.getDay())) dates.push(MG.date.key(d)); }
    const b = { date: dates[0], slot: null, mode: 'In person', prep: '' };
    const prepTopics = ['Exams or studies', 'Family', 'Relationships', 'Sleep', 'Feeling low', 'Anxiety', 'Something else'];
    const prep = { topics: [], duration: '', want: '', include: false };
    const draw = () => {
      const sh = MG.sheet.el(); if (!sh) return;
      const summary = `Things I'd like to talk about: ${prep.topics.join(', ') || '—'}\nHow long it's been going on: ${prep.duration || '—'}\nWhat I'd like from this session: ${prep.want || '—'}`;
      sh.querySelector('#bk').innerHTML = `
        <h3>Date</h3><div class="chips mt8">${dates.map((d) => `<button class="chip" data-d="${d}" aria-pressed="${b.date === d}">${MG.date.fmt(d, { weekday: 'short', day: 'numeric' })}</button>`).join('')}</div>
        <h3 class="mt16">Time</h3><div class="chips mt8">${C.slots.map((s) => `<button class="chip" data-s="${s}" aria-pressed="${b.slot === s}">${s}</button>`).join('')}</div>
        <h3 class="mt16">Mode</h3><div class="seg mt8" role="group" aria-label="Mode">${['In person', 'Online'].map((m) => `<button data-m="${m}" aria-pressed="${b.mode === m}">${m}</button>`).join('')}</div>
        <div class="card flat mt16"><label class="check" style="padding:0"><input type="checkbox" id="pr-inc" ${prep.include ? 'checked' : ''}/><span><b>Add an appointment prep summary</b> <span class="sub small">(optional, only shared with this counsellor)</span></span></label>
          ${prep.include ? `<p class="small sub mt8">What would you like to talk about?</p><div class="chips mt4">${prepTopics.map((t) => `<button class="chip" data-t="${t}" aria-pressed="${prep.topics.includes(t)}">${t}</button>`).join('')}</div>
            <label class="field" for="pr-dur">How long has it been going on?</label><input type="text" id="pr-dur" value="${esc(prep.duration)}" placeholder="e.g. a few weeks"/>
            <label class="field" for="pr-want">What would you like from the session?</label><input type="text" id="pr-want" value="${esc(prep.want)}" placeholder="e.g. ways to manage exam anxiety"/>
            <p class="small sub mt12">Preview of what ${esc(co.name)} will see:</p><div class="script-box small" style="min-height:0;white-space:pre-wrap">${esc(summary)}</div>` : ''}</div>
        <button class="btn accent block mt16" id="bk-go" ${b.slot ? '' : 'disabled'}>Confirm booking (demo)</button>`;
      sh.querySelectorAll('[data-d]').forEach((x) => x.onclick = () => { b.date = x.dataset.d; draw(); });
      sh.querySelectorAll('[data-s]').forEach((x) => x.onclick = () => { b.slot = x.dataset.s; draw(); });
      sh.querySelectorAll('[data-m]').forEach((x) => x.onclick = () => { b.mode = x.dataset.m; draw(); });
      sh.querySelectorAll('[data-t]').forEach((x) => x.onclick = () => { const t = x.dataset.t; prep.topics.includes(t) ? prep.topics.splice(prep.topics.indexOf(t), 1) : prep.topics.push(t); draw(); });
      sh.querySelector('#pr-inc').onchange = (e) => { prep.include = e.target.checked; draw(); };
      const dur = sh.querySelector('#pr-dur'); if (dur) dur.onchange = () => { prep.duration = dur.value; draw(); };
      const want = sh.querySelector('#pr-want'); if (want) want.onchange = () => { prep.want = want.value; draw(); };
      sh.querySelector('#bk-go').onclick = () => {
        S().bookings.push({ id: MG.store.uid(), counsellor: co.id, date: b.date, slot: b.slot, mode: b.mode, prep: prep.include ? summary : '' });
        MG.sheet.close(true); MG.toast('Booked (demo). No real appointment was made.'); MG.render();
      };
    };
    MG.sheet.open(`<div class="sheet-head"><div><span class="eyebrow">Book a session · demo</span><h1 class="mt4">${esc(co.name)}</h1><p class="sub small">${esc(co.role)}</p></div><button class="icon-btn" data-act="sheet-close" aria-label="Close">${icon('x')}</button></div><div id="bk"></div>`, { label: 'Book a session' });
    draw();
  };

  /* ================= INSTITUTION DASHBOARD ================= */
  MG.screens.institution = () => {
    const D = MG.data.institution;
    const avgWB = Math.round(D.wellbeing.reduce((a, b) => a + b, 0) / D.wellbeing.length);
    return { html: `
      <button class="back" data-go="toolkit/campus">${icon('left', 'sm')}Back to student app</button>
      <div class="demo-stamp" data-tour="dash">DEMONSTRATION DATA · Synthetic numbers for a fictional university. Not real users, outcomes or partnerships.</div>
      <div class="row between wrap mt16"><div><span class="eyebrow">Partner dashboard</span><h1 class="mt4">Demo University · Student wellbeing</h1><p class="sub">Last 12 weeks · aggregated and anonymous</p></div></div>
      <div class="dash-grid mt16">
        <div class="card kpi"><b>${D.enrolled.toLocaleString('en-IN')}</b><span>Students opted in (demo)</span></div>
        <div class="card kpi"><b>${avgWB}</b><span>Avg. wellbeing index (WHO-5, 0–100)</span></div>
        <div class="card kpi"><b>${D.utilisation.find((u) => u.label === 'Counsellor bookings').value}</b><span>Counsellor bookings via app</span></div>
        <div class="card kpi"><b>${D.feedback.helpful}%</b><span>Rated MindGym helpful (n=${D.feedback.responses})</span></div>
      </div>
      <div class="dash-2">
        <div class="card"><h2>Wellbeing trend</h2><p class="sub small">Average self-reported WHO-5 score among students who opted in. Exam weeks marked.</p>
          ${MG.chart.line({ series: [{ data: D.wellbeing, color: 'var(--sage)' }], labels: D.weeks, min: 40, max: 65, step: 5, height: 170, markers: [{ i: D.examWeeks[0], label: 'Exams' }] })}</div>
        <div class="card"><h2>Common anonymous concerns</h2><p class="sub small">Share of check-in tags</p>${MG.chart.hbars(D.concerns, { max: 50, fmt: (v) => v + '%' })}</div>
      </div>
      <div class="dash-2b">
        <div class="card"><h2>Resource utilisation</h2>${MG.chart.hbars(D.utilisation, { fmt: (v) => v.toLocaleString('en-IN'), color: 'var(--lav)' })}</div>
        <div class="card"><h2>Workshop participation</h2>${MG.chart.bars({ values: D.workshops.map((w) => w.value), labels: D.workshops.map((w) => w.label), color: 'var(--amber)' })}</div>
      </div>
      <div class="dash-2b">
        <div class="card"><h2>Aggregate feedback</h2><div class="grid2 mt8"><div class="kpi" style="padding:0"><b>${D.feedback.helpful}%</b><span>Found it helpful</span></div><div class="kpi" style="padding:0"><b>${D.feedback.recommend}%</b><span>Would recommend</span></div></div>
          <div class="mt12">${D.feedback.quotes.map((q) => `<p class="quote mt8">${esc(q)} <span class="sub small">(synthetic)</span></p>`).join('')}</div></div>
        <div class="card tint-sage"><h2>Privacy principles</h2><ul class="dots-list mt8">
          <li>No individual student records, ever.</li><li>Groups smaller than ${D.minGroup} students are hidden.</li><li>Students opt in to anonymous aggregation and can opt out anytime.</li><li>No journal text, chats or Ghar Talk content leaves the student's device.</li><li>Concern data comes only from tags students choose.</li></ul></div>
      </div>` };
  };
})();
