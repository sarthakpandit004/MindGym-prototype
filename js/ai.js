/* Saathi response layer.
   MG.ai is the only entry point the UI uses. The safety check always runs first, before any
   provider sees the message. To integrate a real model later, implement the same interface
   (open, reply, summarise) on a server-side proxy and call MG.ai.setProvider(). Never put API
   keys in this file or anywhere in the browser. */
window.MG = window.MG || {};

MG.intents = [
  { id: 'vent', label: 'Bas vent karna hai', sub: 'Just listen. No advice.', icon: 'chat' },
  { id: 'understand', label: 'Help me understand my feelings', sub: 'Name what\'s going on inside', icon: 'bulb' },
  { id: 'advice', label: 'I need practical advice', sub: 'Small, doable next steps', icon: 'target' },
  { id: 'decide', label: 'Help me make a decision', sub: 'Untangle the options', icon: 'compass' },
  { id: 'talk', label: 'Help me talk to someone', sub: 'Plan what to say', icon: 'users' },
  { id: 'relax', label: 'I need to relax', sub: 'Slow down for a minute', icon: 'wind' },
];

MG.scriptedProvider = (() => {
  const L = () => MG.data.lexicon;
  const topicPhrase = { exams: 'padhai aur exams', family: 'ghar ki baatein', friends: 'dosti wali baatein', relationship: 'relationship', career: 'career aur future', sleep: 'neend', roommate: 'room aur hostel', money: 'paison ki tension', body: 'body aur looks' };
  const emoPhrase = { stressed: 'bahut pressured', anxious: 'anxious', sad: 'low', angry: 'frustrated', lonely: 'akela sa', tired: 'drained', confused: 'confused', guilty: 'guilty', hopeful: 'thoda better' };
  const pick = (arr, i) => arr[i % arr.length];

  function detect(session, text) {
    Object.entries(L().emotions).forEach(([k, r]) => { if (r.test(text)) session.emotions.add(k); });
    Object.entries(L().topics).forEach(([k, r]) => { if (r.test(text)) session.topics.add(k); });
    const e = Object.entries(L().emotions).find(([, r]) => r.test(text))?.[0];
    const t = Object.entries(L().topics).find(([, r]) => r.test(text))?.[0];
    return { e, t };
  }

  function reflect({ e, t }) {
    if (e && t) return `Sounds like ${topicPhrase[t]} ki wajah se kaafi ${emoPhrase[e]} feel ho raha hai.`;
    if (e) return `Sounds like you're feeling ${emoPhrase[e]} right now. That makes sense.`;
    if (t) return `Okay, toh ${topicPhrase[t]} dimaag mein chal rahi hai.`;
    return 'Got it. Thanks for putting it into words.';
  }

  const listeners = ['Aur batao.', 'Hmm. Phir kya hua?', 'Yeh sab akele carry karna heavy hota hai.', 'Take your time. No rush.', 'I\'m listening.'];

  const flows = {
    vent: {
      open: () => ({ text: 'Okay. Jo mann mein hai, likh do. No advice unless you ask for it.' }),
      reply(s, text) {
        const d = detect(s, text);
        s.data.n = (s.data.n || 0) + 1;
        if (/summar|advice|kya karun|what should i/i.test(text)) return { text: 'Want me to switch to practical mode, or summarise what you\'ve shared?', chips: ['Summarise', 'Practical advice', 'Keep venting'] };
        if (s.data.n % 4 === 0) return { text: reflect(d) + '\n\nWant to keep going, or should I summarise what I\'ve heard?', chips: ['Keep going', 'Summarise'] };
        return { text: reflect(d) + ' ' + pick(listeners, s.data.n) };
      },
    },
    understand: {
      open: () => ({ text: 'Chalo, saath mein samajhte hain. Pehle: kya hua? Short mein bhi chalega.' }),
      reply(s, text) {
        const step = s.step++;
        if (step === 0) { s.data.event = text; const d = detect(s, text); return { text: reflect(d) + '\n\nJab yeh hua, body mein kya feel hua?', chips: ['Tight chest', 'Heavy', 'Restless', 'Numb', 'Not sure'] }; }
        if (step === 1) { s.data.body = text; return { text: 'Inme se kaunsa word sabse close lagta hai?', chips: ['Hurt', 'Anxious', 'Angry', 'Sad', 'Ashamed', 'Lonely', 'Overwhelmed', 'Confused'] }; }
        if (step === 2) { s.data.feeling = text; s.emotions.add(text.toLowerCase()); return { text: `${text}. That\'s a real feeling, and it\'s allowed.\n\nFeelings usually point to a need. Yahan kya chahiye tha?`, chips: ['To be heard', 'Respect', 'Rest', 'Certainty', 'Connection', 'Some control'] }; }
        s.data.need = text;
        const suggestion = { 'To be heard': ['Practise saying it in Ghar Talk', 'ghar'], Respect: ['Practise a boundary in Ghar Talk', 'ghar'], Rest: ['Try the 60-second body scan', 'ex:body-scan'], Certainty: ['Try "Thought or fact?"', 'ex:thought-fact'], Connection: ['Reach out to one person', 'ex:reach-out'], 'Some control': ['Plan just the next 25 minutes', 'ex:tiny-plan'] }[text] || ['Try "Name it to tame it"', 'ex:name-it'];
        return { text: `So, here\'s what I\'m hearing:\n• What happened: ${s.data.event}\n• In your body: ${s.data.body}\n• The feeling: ${s.data.feeling}\n• What you needed: ${text}\n\nNoticing this is a skill in itself.`, actions: [{ label: suggestion[0], to: suggestion[1] }], done: true };
      },
    },
    advice: {
      open: () => ({ text: 'Okay, practical mode. Situation kya hai?' }),
      reply(s, text) {
        const step = s.step++;
        if (step === 0) { s.data.situation = text; const d = detect(s, text); return { text: reflect(d) + '\n\nAb tak kya try kiya hai?' }; }
        if (step === 1) { s.data.tried = text; return { text: 'Isme kya cheez tumhare control mein hai, aur kya nahi?' }; }
        if (step === 2) {
          s.data.control = text;
          const tips = MG.engine.tipsFor([...s.topics]).slice(0, 2);
          s.data.tips = tips;
          return { text: 'Here are two small steps you could try:\n\n1. ' + tips[0] + '\n2. ' + tips[1] + '\n\nWhich feels doable this week?', chips: ['Step 1', 'Step 2', 'Neither'] };
        }
        if (step === 3) {
          if (/neither|none|nahi/i.test(text)) { s.step = 3; return { text: 'Fair. What\'s getting in the way? Time, energy, or something else?', chips: ['Time', 'Energy', 'Fear', 'Something else'] }; }
          s.data.chosen = /2/.test(text) ? s.data.tips[1] : s.data.tips[0];
          return { text: 'Good choice. When will you do it?', chips: ['Today', 'Tomorrow', 'This weekend'] };
        }
        if (!s.data.chosen) { s.data.chosen = 'Do the smallest possible version: five minutes only.'; return { text: `That\'s really common. So let\'s shrink it: "${s.data.chosen}" When?`, chips: ['Today', 'Tomorrow', 'This weekend'] }; }
        s.data.when = text;
        return { text: `Plan: ${s.data.chosen}\nWhen: ${text}\n\nIf it doesn\'t happen, that\'s information, not failure. You can always come back and adjust.`, done: true };
      },
    },
    decide: {
      open: () => ({ text: 'Decision kya hai? You can write it as "A or B".' }),
      reply(s, text) {
        const step = s.step++;
        if (step === 0) {
          s.data.decision = text;
          const parts = text.split(/\s+(?:or|ya|vs\.?|versus)\s+/i);
          if (parts.length === 2) { s.data.a = parts[0].replace(/^(should i|kya main)\s+/i, ''); s.data.b = parts[1].replace(/\?$/, ''); s.step = 3; return { text: `Okay: "${s.data.a}" or "${s.data.b}".\n\nIs decision mein tumhare liye sabse zyada kya matter karta hai?`, chips: ['Peace of mind', 'Family', 'Money', 'Growth', 'Freedom', 'Health', 'Relationships'] }; }
          return { text: 'Option A kya hai?' };
        }
        if (step === 1) { s.data.a = text; return { text: 'Aur option B?' }; }
        if (step === 2) { s.data.b = text; return { text: 'Is decision mein tumhare liye sabse zyada kya matter karta hai?', chips: ['Peace of mind', 'Family', 'Money', 'Growth', 'Freedom', 'Health', 'Relationships'] }; }
        if (step === 3) { s.data.value = text; return { text: `Imagine a close friend has this exact choice, and "${text}" matters most to them. What would you tell them?` }; }
        s.data.friend = text;
        return { text: `Here\'s your decision on one page:\n• Option A: ${s.data.a}\n• Option B: ${s.data.b}\n• What matters most: ${s.data.value}\n• What you\'d tell a friend: ${text}\n\nBig decisions rarely feel 100% certain. It\'s okay to choose a good next step rather than a perfect forever.`, actions: [{ label: 'Try "What matters to me?"', to: 'ex:values-check' }], done: true };
      },
    },
    talk: {
      open: () => ({ text: 'Kisse baat karni hai?', chips: ['Parent', 'Professor', 'Friend', 'Roommate', 'Partner', 'Someone else'] }),
      reply(s, text) {
        const step = s.step++;
        if (step === 0) { s.data.who = text; return { text: `Okay, ${text.toLowerCase()}. Unhe sabse zyada kya samjhana hai?` }; }
        if (step === 1) { s.data.say = text; detect(s, text); return { text: 'Aur unka sabse bada darr ya reaction kya ho sakta hai?' }; }
        s.data.fear = text;
        const rel = { Parent: 'parent', Professor: 'professor', Friend: 'friend', Roommate: 'roommate', Partner: 'partner' }[s.data.who] || 'other';
        s.data.rel = rel;
        return { text: `Here\'s one way to start:\n\n"I want to talk about something important to me, and I\'d really like you to hear me out first. ${s.data.say}"\n\nStarting with what you want them to understand, and asking them to listen first, often makes the rest easier. Want to practise it?`, actions: [{ label: 'Practise in Ghar Talk', to: 'ghar-custom' }], done: true };
      },
    },
    relax: {
      open: () => ({ text: 'Chalo, ek-do minute ke liye slow down karte hain. Kya try karna hai?', chips: ['Box breathing', 'Grounding', 'Body scan', 'Just talk'] }),
      reply(s, text) {
        const step = s.step++;
        if (step === 0) {
          const map = { 'Box breathing': 'box-breath', Grounding: 'ground-54321', 'Body scan': 'body-scan' };
          if (map[text]) return { text: 'Okay. Tap below when you\'re ready. Come back after and tell me how it went.', actions: [{ label: 'Start ' + text.toLowerCase(), to: 'ex:' + map[text] }], chips: ['Better', 'Same', 'Worse'] };
          s.intentSwitch = 'vent';
          return { text: 'Sure. Just talk, I\'ll listen.' };
        }
        if (/better/i.test(text)) return { text: 'Good. Notice what that felt like, so you can come back to it.', done: true };
        if (/worse/i.test(text)) return { text: 'Thanks for telling me. Breathing exercises don\'t work for everyone, and that\'s okay. Would talking to a real person help right now?', actions: [{ label: 'See support options', to: 'support' }], done: true };
        return { text: 'That\'s okay too. Sometimes the body takes a while to catch up. Want to try a different one, or just talk?', chips: ['Grounding', 'Just talk'], done: false };
      },
    },
  };

  return {
    name: 'scripted',
    open(session) { return flows[session.intent].open(session); },
    reply(session, text) {
      if (session.intentSwitch) { session.intent = session.intentSwitch; session.intentSwitch = null; }
      return flows[session.intent].reply(session, text);
    },
    summarise(session) {
      const intent = MG.intents.find((i) => i.id === session.intent);
      const feelings = [...session.emotions].map((e) => emoPhrase[e] || e);
      const topics = [...session.topics].map((t) => topicPhrase[t] || t);
      const lines = [`What you wanted: ${intent.label}`];
      if (topics.length) lines.push(`What came up: ${topics.join(', ')}`);
      if (feelings.length) lines.push(`Feelings you named: ${feelings.join(', ')}`);
      if (session.data.chosen) lines.push(`Your next step: ${session.data.chosen}${session.data.when ? ' (' + session.data.when + ')' : ''}`);
      if (session.data.need) lines.push(`What you needed: ${session.data.need}`);
      if (session.data.value) lines.push(`What matters most in your decision: ${session.data.value}`);
      const ex = MG.engine.pickExercises(MG.store.get(), [...session.topics, ...session.emotions].map((x) => ({ anxious: 'anxiety', sad: 'low', stressed: 'stress', lonely: 'lonely', tired: 'sleep', exams: 'exams' }[x] || x)), 1)[0];
      if (ex) lines.push(`Suggested exercise: ${ex.title}`);
      return lines.join('\n');
    },
  };
})();

MG.ai = {
  provider: MG.scriptedProvider,
  setProvider(p) { this.provider = p; },
  newSession(intent) { return { id: MG.store.uid(), intent, step: 0, data: {}, topics: new Set(), emotions: new Set(), msgs: [], turns: 0, paused: false, startedAt: Date.now() }; },
  open(session) { return this.provider.open(session); },
  reply(session, text) {
    session.turns++;
    const safety = MG.safety.check(text);
    if (safety.level === 'crisis' || safety.level === 'danger') return { safety };
    if (safety.level === 'medical') return { safety, text: safety.template.text };
    const r = this.provider.reply(session, text);
    if (session.turns === 10) r.nudge = 'You\'ve been chatting for a while. A short break, or talking to someone you trust, can help too.';
    return r;
  },
  summarise(session) { return this.provider.summarise(session); },
};
