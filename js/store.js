/* App state and persistence policy.
   Sensitive data (check-ins, journal, chats, rehearsals, bookings) lives in memory only and is
   cleared when the tab closes. Only non-sensitive preferences are written to localStorage. */
window.MG = window.MG || {};

MG.store = (() => {
  const PREF_KEY = 'mindgym.prefs.v2';

  const blank = () => ({
    v: 2,
    onboarded: false,
    demo: null,
    profile: { name: '', age: '18-25', goals: [], session: 3, theme: 'system', pinnedExercise: null },
    settings: { neutralNotifs: true, reminders: 'off', breakMode: false, lockOnHide: false, parentLang: 'hing' },
    pin: null,
    checkins: [],
    practice: [],
    exFeedback: {},
    journal: [],
    events: [],
    circle: { members: [], paused: false, reminder: 'off', log: [] },
    insightFb: {},
    who5: [],
    bookings: [],
    rsvps: {},
    gharHistory: [],
    saathiSessions: [],
    parentViewed: {},
    friendDone: {},
  });

  let state = blank();

  function loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(PREF_KEY));
      if (p) {
        state.onboarded = !!p.onboarded;
        Object.assign(state.profile, p.profile || {});
        Object.assign(state.settings, p.settings || {});
      }
    } catch { /* ignore corrupt prefs */ }
  }

  function savePrefs() {
    if (state.demo) return;
    const { name, age, goals, session, theme, pinnedExercise } = state.profile;
    localStorage.setItem(PREF_KEY, JSON.stringify({ onboarded: state.onboarded, profile: { name, age, goals, session, theme, pinnedExercise }, settings: state.settings }));
  }

  return {
    get: () => state,
    blank,
    init() { loadPrefs(); },
    save: savePrefs,
    replace(next) { state = next; },
    resetAll() {
      localStorage.removeItem(PREF_KEY);
      state = blank();
    },
    uid: () => Math.random().toString(36).slice(2, 9),
    logPractice(kind, id, extra = {}) {
      state.practice.push({ date: MG.date.key(), ts: Date.now(), kind, id, ...extra });
    },
    todayCheckin() { return state.checkins.find((c) => c.date === MG.date.key()); },
  };
})();
