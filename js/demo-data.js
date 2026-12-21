/* Synthetic demo profiles. Fictional people, generated history. Never real user data. */
window.MG = window.MG || {};

MG.demo = (() => {
  const profiles = [
    { id: 'aanya', name: 'Aanya', age: '18-25', blurb: '19 · B.Tech 2nd year · hostel in Pune', goals: ['stress', 'family', 'sleep'],
      events: [{ journey: 'exam', title: 'Semester exams', in: 9 }, { journey: 'family', title: 'Talk to parents about switching to design', in: 20 }],
      pastExam: -18, base: 3.3, tags: ['Exams', 'Family', 'Sleep', 'Hostel life'], weekdayDip: 1 },
    { id: 'rohan', name: 'Rohan', age: '13-17', blurb: '17 · Class 12 · JEE prep in Kota', goals: ['exams', 'focus', 'confidence'],
      events: [{ journey: 'exam', title: 'JEE Main (Session 1)', in: 25 }, { journey: 'homesick', title: 'Three months away from home', in: 0 }],
      pastExam: -12, base: 2.9, tags: ['Exams', 'Loneliness', 'Sleep'], weekdayDip: 0 },
    { id: 'meher', name: 'Meher', age: '18-25', blurb: '21 · final year · campus placements', goals: ['confidence', 'family', 'boundaries'],
      events: [{ journey: 'career', title: 'Placement drive', in: 4 }, { journey: 'result', title: 'Final semester results', in: 40 }],
      pastExam: -15, base: 3.4, tags: ['Career', 'Family', 'Friends'], weekdayDip: 3 },
  ];

  function rng(seed) { let s = seed; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  function build(id) {
    const p = profiles.find((x) => x.id === id) || profiles[0];
    const r = rng(p.name.length * 977);
    const st = MG.store.blank();
    st.onboarded = true;
    st.demo = p.id;
    st.profile = { name: p.name, age: p.age, goals: p.goals, session: 3, theme: MG.store.get().profile.theme, pinnedExercise: null };

    st.events = p.events.map((e) => ({ id: MG.store.uid(), journey: e.journey, title: e.title, date: MG.date.key(MG.date.addDays(e.in)), checklist: { 0: true }, reflection: '' }));
    st.events.push({ id: MG.store.uid(), journey: 'exam', title: 'Mid-semester exams', date: MG.date.key(MG.date.addDays(p.pastExam)), checklist: { 0: true, 1: true, 2: true, 3: true }, reflection: 'Sleeping properly the two nights before helped more than last-minute revision.' });

    for (let i = 27; i >= 1; i--) {
      if (r() < 0.18) continue;
      const d = MG.date.addDays(-i);
      const key = MG.date.key(d);
      const diffToExam = (MG.date.addDays(p.pastExam) - d) / 864e5;
      const preExam = diffToExam >= 0 && diffToExam <= 7;
      let mood = p.base + (r() - 0.5) * 1.6 - (preExam ? 0.9 : 0) - (d.getDay() === p.weekdayDip ? 1 : 0) + (i < 8 ? 0.3 : 0);
      let stress = 2.6 + (r() - 0.5) * 1.4 + (preExam ? 1.6 : 0);
      mood = Math.max(1, Math.min(5, Math.round(mood)));
      stress = Math.max(1, Math.min(5, Math.round(stress)));
      const tags = [];
      if (preExam) tags.push('Exams');
      if (r() < 0.45) tags.push(p.tags[Math.floor(r() * p.tags.length)]);
      st.checkins.push({ date: key, mood, stress, tags: [...new Set(tags)], note: '' });
      if (r() < 0.6) {
        const ex = MG.data.exercises[Math.floor(r() * MG.data.exercises.length)];
        st.practice.push({ date: key, ts: d.getTime(), kind: 'exercise', id: ex.id });
      }
    }
    st.exFeedback = { 'box-breath': { up: 3, down: 0 }, 'thought-fact': { up: 2, down: 1 }, '478': { up: 1, down: 0 }, 'kind-voice': { up: 0, down: 1 } };
    st.who5 = [{ date: MG.date.key(MG.date.addDays(-21)), score: 44 }, { date: MG.date.key(MG.date.addDays(-7)), score: 56 }];
    st.gharHistory = [
      { date: MG.date.key(MG.date.addDays(-10)), scenario: 'marks', style: 'strict', types: ['assert', 'feel', 'boundary'], openness: 61 },
      { date: MG.date.key(MG.date.addDays(-4)), scenario: 'stream', style: 'worried', types: ['ack', 'assert', 'assert'], openness: 78 },
    ];
    st.gharHistory.forEach((g) => st.practice.push({ date: g.date, ts: Date.now(), kind: 'ghar', id: g.scenario }));
    st.journal = [
      { id: MG.store.uid(), date: MG.date.key(MG.date.addDays(-6)), mode: 'free', text: 'Couldn\'t sleep again. I keep thinking about what Papa will say if I bring up design. I\'m worried he\'ll be disappointed. I could show him the course fees and the portfolio first. Maybe I\'ll talk to Didi before that.' },
      { id: MG.store.uid(), date: MG.date.key(MG.date.addDays(-2)), mode: 'gratitude', text: 'Grateful for the chai with Sana after the lab. Grateful that the assignment got extended. Grateful for the walk by the lake.' },
    ];
    st.circle = { members: [{ id: MG.store.uid(), name: 'Sana', status: 'accepted', since: MG.date.key(MG.date.addDays(-20)) }, { id: MG.store.uid(), name: 'Didi', status: 'accepted', since: MG.date.key(MG.date.addDays(-15)) }, { id: MG.store.uid(), name: 'Kabir', status: 'invited', since: MG.date.key(MG.date.addDays(-1)) }], paused: false, reminder: 'weekly', log: [] };
    st.parentViewed = { listen: true };
    st.friendDone = { 0: true };
    st.saathiSessions = [{ date: MG.date.key(MG.date.addDays(-3)), intent: 'decide', summary: 'What you wanted: Help me make a decision\nWhat came up: career aur future\nWhat matters most in your decision: Growth' }];
    return st;
  }

  const tour = [
    { go: 'today', title: 'A personalised 3-minute routine', text: 'Built from voluntary inputs: today\'s mood and stress, goals, past exercise ratings and upcoming exams. "Why these?" shows the exact reasoning.', target: '[data-tour="routine"]' },
    { go: 'ghar', title: 'Ghar Talk, the flagship', text: 'Rehearse hard conversations with parents, professors, friends and roommates. Nine categories, plus your own situation.', target: '[data-tour="ghar-cats"]' },
    { go: 'ghar/prep/stream', title: 'Same scenario, different people', text: 'Pick how the character communicates: strict, overprotective, distant, worried, dismissive or open. Their replies branch on how you respond.', target: '[data-tour="personas"]' },
    { go: 'saathi', title: 'Saathi asks what you need first', text: 'Venting, understanding feelings, advice, a decision, planning a conversation, or relaxing. Each follows a different flow. Clearly labelled as an AI-style tool, with crisis safeguards before any reply.', target: '[data-tour="intents"]' },
    { go: 'progress', title: 'Observations, not diagnoses', text: 'Patterns from self-reported check-ins. Students can confirm, dismiss or correct every insight. No streak punishment, no rewards for "good" moods.', target: '[data-tour="insights"]' },
    { go: 'toolkit/events', title: 'Life Events', text: 'Structured journeys for exams, results, placements, homesickness, backlogs and more, each with a checklist, coping strategies and a linked rehearsal.', target: '[data-tour="events"]' },
    { go: 'toolkit/circle', title: 'Trusted Circle, consent first', text: 'Friends accept an invite and only receive messages the student chooses to send. Inactivity never triggers anything.', target: '[data-tour="circle"]' },
    { go: 'toolkit/campus', title: 'Campus partnerships', text: 'Counsellor booking with an optional, student-controlled prep summary, plus verified resources and workshops.', target: '[data-tour="campus"]' },
    { go: 'institution', title: 'What a university sees', text: 'Only aggregated, anonymous trends. No individual records. Every number here is demonstration data.', target: '[data-tour="dash"]' },
    { go: 'today', title: 'That\'s MindGym', text: 'Everything in demo mode is synthetic. The goal isn\'t screen time, it\'s helping students handle real life better.', target: null },
  ];

  return { profiles, build, tour };
})();
