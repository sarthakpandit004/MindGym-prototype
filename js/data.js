/* Content library. Edit copy here; no logic lives in this file. */
window.MG = window.MG || {};

MG.data = {};

/* Human support resources. Every number must be re-verified before production. */
MG.data.resources = [
  { id: 'telemanas', name: 'Tele-MANAS', detail: '14416 or 1-800-891-4416 · free, 24×7, many Indian languages', tel: '14416', primary: true },
  { id: 'emergency', name: 'Emergency services', detail: '112 · if you or someone else is in immediate danger', tel: '112', primary: true },
  { id: 'icall', name: 'iCall (TISS)', detail: '9152987821 · trained counsellors, check current hours', tel: '9152987821' },
  { id: 'vandrevala', name: 'Vandrevala Foundation', detail: '+91 9999666555 · 24×7 helpline', tel: '+919999666555' },
  { id: 'women', name: 'Women Helpline', detail: '181 · violence, harassment, safety', tel: '181' },
  { id: 'antiragging', name: 'UGC Anti-Ragging Helpline', detail: '1800-180-5522', tel: '18001805522' },
];

MG.data.goals = [
  { id: 'stress', label: 'Handle stress better' },
  { id: 'exams', label: 'Get through exams' },
  { id: 'family', label: 'Talk to family' },
  { id: 'sleep', label: 'Sleep better' },
  { id: 'lonely', label: 'Feel less alone' },
  { id: 'confidence', label: 'Be kinder to myself' },
  { id: 'focus', label: 'Focus and get started' },
  { id: 'boundaries', label: 'Say no without guilt' },
];

MG.data.moods = [
  { v: 1, label: 'Bahut low' },
  { v: 2, label: 'Meh' },
  { v: 3, label: 'Theek' },
  { v: 4, label: 'Accha' },
  { v: 5, label: 'Mast' },
];

MG.data.tags = ['Exams', 'Family', 'Friends', 'Career', 'Sleep', 'Health', 'Relationship', 'Money', 'Loneliness', 'Hostel life'];

/* Exercise library. kind: breath | timer | prompt | action */
MG.data.exercises = [
  { id: 'name-it', title: 'Name it to tame it', kind: 'prompt', secs: 60, tags: ['awareness', 'low', 'stress', 'any'], skill: 'awareness',
    why: 'Putting a feeling into words lowers its intensity. Researchers call this affect labelling.',
    steps: ['Pause for one breath.', 'Finish the sentence below. Be honest, nobody else sees it.'], prompt: 'Right now I feel… because…' },
  { id: 'box-breath', title: 'Box breathing', kind: 'breath', secs: 64, tags: ['stress', 'anxiety', 'exams', 'any'], skill: 'calm', pattern: [4, 4, 4, 4], labels: ['Breathe in', 'Hold', 'Breathe out', 'Hold'],
    why: 'Slow, even breathing signals safety to your nervous system.', steps: ['Follow the circle: in for 4, hold for 4, out for 4, hold for 4.'] },
  { id: '478', title: '4-7-8 wind-down', kind: 'breath', secs: 57, tags: ['sleep', 'anxiety'], skill: 'calm', pattern: [4, 7, 8], labels: ['Breathe in', 'Hold', 'Breathe out slowly'],
    why: 'A long exhale helps your body shift towards rest. Good before sleep.', steps: ['In through the nose for 4, hold for 7, out through the mouth for 8.'] },
  { id: 'ground-54321', title: '5-4-3-2-1 grounding', kind: 'timer', secs: 60, tags: ['anxiety', 'overwhelm', 'stress'], skill: 'calm',
    why: 'Using your senses pulls attention out of a spiral and back into the room.', steps: ['5 things you can see', '4 things you can touch', '3 things you can hear', '2 things you can smell', '1 slow breath'] },
  { id: 'thought-fact', title: 'Thought or fact?', kind: 'prompt', secs: 60, tags: ['anxiety', 'exams', 'overthinking'], skill: 'awareness',
    why: 'Anxious thoughts often present predictions as facts. Separating them loosens their grip.', steps: ['Write the loudest worry in your head.', 'Is it a fact, or a prediction?', 'Rewrite it the way a fair friend would.'], prompt: 'The worry, then the fairer version…' },
  { id: 'small-win', title: 'One small win', kind: 'prompt', secs: 45, tags: ['low', 'confidence'], skill: 'awareness',
    why: 'Low moods hide progress. Noticing small wins rebuilds a sense of capability.', steps: ['Write one thing you did today, however small.', 'Woke up, ate, attended class: it counts.'], prompt: 'Today I managed to…' },
  { id: 'kind-voice', title: 'Talk to yourself like a friend', kind: 'prompt', secs: 60, tags: ['low', 'confidence', 'guilt'], skill: 'awareness',
    why: 'Self-criticism rarely motivates. Self-compassion helps people try again.', steps: ['Think of what you are beating yourself up about.', 'What would you say to a close friend in the same spot?', 'Write that, addressed to yourself.'], prompt: 'Hey, …' },
  { id: 'worry-window', title: 'Worry window', kind: 'prompt', secs: 45, tags: ['overthinking', 'sleep', 'exams'], skill: 'calm',
    why: 'Scheduling worry for later makes it easier to let go of it now.', steps: ['Write the worries you are carrying.', 'Pick a 10-minute slot tomorrow to think about them.', 'Until then, they can wait on this page.'], prompt: 'Parking these worries until…' },
  { id: 'body-scan', title: '60-second body scan', kind: 'timer', secs: 60, tags: ['stress', 'sleep', 'tension'], skill: 'calm',
    why: 'Stress often lives in the jaw, shoulders and stomach before we notice it in our thoughts.', steps: ['Unclench your jaw.', 'Drop your shoulders.', 'Soften your stomach.', 'Notice your feet on the floor.', 'One slow breath out.'] },
  { id: 'values-check', title: 'What matters to me?', kind: 'prompt', secs: 60, tags: ['decision', 'career', 'family'], skill: 'awareness',
    why: 'Decisions get clearer when you know which values are pulling you in each direction.', steps: ['Name the decision.', 'Which two things matter most to you here?', 'Which option fits those better?'], prompt: 'What matters most here is…' },
  { id: 'reach-out', title: 'Reach out to one person', kind: 'action', secs: 60, tags: ['lonely', 'low', 'connection'], skill: 'connection',
    why: 'Small moments of contact are one of the strongest protectors of wellbeing.', steps: ['Think of someone you have not spoken to in a while.', 'Send something low-pressure: "Bas yaad aayi, kaisa chal raha hai?"', 'You do not need a reason.'] },
  { id: 'tiny-plan', title: 'Just the next 25 minutes', kind: 'prompt', secs: 60, tags: ['exams', 'focus', 'overwhelm'], skill: 'calm',
    why: 'Overwhelm shrinks when the next step is small and specific.', steps: ['Forget the whole syllabus for a moment.', 'What is one thing you can do in the next 25 minutes?', 'Write it, set a timer, start.'], prompt: 'In the next 25 minutes I will…' },
  { id: 'shoulder-drop', title: '30-second reset', kind: 'timer', secs: 30, tags: ['stress', 'any'], skill: 'calm',
    why: 'Even 30 seconds of deliberate stillness interrupts a stress loop.', steps: ['Close your eyes or soften your gaze.', 'Drop your shoulders.', 'Three slow breaths out.'] },
];

MG.data.reflections = {
  low: 'What is one thing that would make the next hour 5% easier?',
  stress: 'What is weighing on you most, and which part of it is in your control?',
  exams: 'What is one thing you already know well for your next exam?',
  family: 'Is there something you wish your family understood about you right now?',
  lonely: 'Who is one person you felt comfortable with recently?',
  sleep: 'What usually keeps you up, and what helped on a night you slept well?',
  confidence: 'What would you tell a friend who was being as hard on themselves as you are?',
  any: 'What do you need more of this week, and what do you need less of?',
};

MG.data.actions = {
  lonely: 'Send one message to someone you miss. No reason needed.',
  exams: 'Put your phone in another room for one 25-minute study block.',
  family: 'Practise one Ghar Talk scenario, even if you are not ready to have the real talk.',
  sleep: 'Screens off 20 minutes earlier tonight.',
  low: 'Step outside for five minutes of daylight.',
  stress: 'Write tomorrow\'s top three tasks, then close the laptop.',
  confidence: 'Write down one thing you handled better than last month.',
  any: 'Drink a glass of water and stretch for a minute.',
};

/* Ghar Talk: character communication styles.
   {g:male|female} resolves to the character's grammatical gender. Lines are keyed by
   the type of reply the user gave and whether the character is currently closed or open. */
MG.data.personas = {
  strict: { label: 'Strict & traditional', desc: 'Values duty and reputation. Responds to facts and respect.', start: 30,
    lines: {
      ack: { closed: 'Hmm. Fikar toh hogi hi. Par feelings se zindagi nahi chalti, practical socho.', open: 'Theek hai. Kam se kam meri baat samajhne ki koshish ho rahi hai. Aage bolo.' },
      feel: { closed: 'Itna sensitive hone se kaam nahi chalega. Sab ke saath hota hai.', open: 'Hmm… yeh pehle kabhi bataya nahi. Kab se aisa lag raha hai?' },
      assert: { closed: 'Sunne mein accha lagta hai. Par guarantee kaun dega?', open: 'Okay. Agar sach mein socha hai, toh details dikhao. Dekhte hain.' },
      boundary: { closed: 'Ab rules humein sikhaye jaayenge? Kuch cheezein aise hi chalti hain.', open: 'Theek hai. Respect dono taraf se hona chahiye, yeh baat sahi hai.' },
      defensive: { closed: 'Yeh kis tone mein baat ho rahi hai? Pehle tameez se baat karo.', open: 'Gussa samajh aata hai, par aise baat hogi toh baat aage nahi badhegi.' },
      withdraw: { closed: 'Chup rehne se kya hoga? Jawab do.', open: 'Theek hai, abhi nahi toh baad mein. Par baat karni padegi.' },
    } },
  overprotective: { label: 'Overprotective', desc: 'Worried about your safety. Needs reassurance.', start: 42,
    lines: {
      ack: { closed: 'Hum bas tumhara bhala chahte hain. Bahar ki duniya itni simple nahi hai.', open: 'Haan… shayad hum zyada worry karte hain. Batao, tumhara kya sochna hai?' },
      feel: { closed: 'Isiliye toh kehte hain, sab hum par chhod do. Hum sambhaal lenge.', open: 'Aisa lag raha tha aur humein pata bhi nahi chala? Batao, hum kaise help karein?' },
      assert: { closed: 'Par agar kuch galat ho gaya toh? Itna risk nahi le sakte.', open: 'Plan toh soch-samajh ke banaya hai. Bas beech beech mein update dete rehna.' },
      boundary: { closed: 'Humein sab pata hona chahiye. Itna toh haq hai.', open: 'Okay… thoda space dena humein bhi seekhna padega. Bas safe rehna.' },
      defensive: { closed: 'Itna sab karte hain aur yeh jawab milta hai?', open: 'Shayad hum bahut tight pakadte hain. Par aise mat bolo, dil dukhta hai.' },
      withdraw: { closed: 'Kuch toh bolo. Aise chup rehne se aur tension hoti hai.', open: 'Theek hai, jab ready ho tab baat karna. Hum yahin hain.' },
    } },
  distant: { label: 'Emotionally distant', desc: 'Short replies. Uncomfortable with feelings.', start: 35,
    lines: {
      ack: { closed: 'Hmm. Okay.', open: 'Haan. Theek hai. Aur?' },
      feel: { closed: 'Accha. Neend poori lo, theek ho jaayega.', open: '…Mujhe yeh sab baatein karna nahi aata. Par main {g:sun raha|sun rahi} hoon.' },
      assert: { closed: 'Dekh lo. Jo theek lage.', open: 'Theek hai. Kuch chahiye toh batana.' },
      boundary: { closed: 'Okay.', open: '{g:Samajh gaya|Samajh gayi}. Theek hai.' },
      defensive: { closed: 'Mujhe isme nahi padna.', open: 'Itna gussa kyun? …Theek hai, baad mein baat karte hain.' },
      withdraw: { closed: 'Theek hai.', open: 'Okay. Jab mann ho bata dena.' },
    } },
  worried: { label: 'Supportive but worried', desc: 'Wants to help, gets anxious quickly.', start: 52,
    lines: {
      ack: { closed: 'Haan, fikar hai isliye pooch rahe hain. Sach kahoon toh darr bhi lag raha hai.', open: 'Thank you samajhne ke liye. Chalo saath mein sochte hain.' },
      feel: { closed: 'Itna sab chal raha tha? Hum kya galat kar rahe the?', open: 'Thank you batane ke liye. Tum akele nahi ho. Abhi kya chahiye?' },
      assert: { closed: 'Plan accha hai… par backup bhi hai na?', open: 'Yeh soch-samajh ke kiya hai. Main support {g:karunga|karungi}, bas updates dete rehna.' },
      boundary: { closed: 'Theek hai… bas humse door mat ho jaana.', open: 'Haan, space chahiye toh milega. Zarurat ho toh bolna.' },
      defensive: { closed: 'Hum toh bas help karna chahte the…', open: 'Lagta hai yeh baat bahut time se dil mein thi. Chalo, shaanti se baat karte hain.' },
      withdraw: { closed: 'Kuch toh hua hai. Bolo na, hum pareshaan ho rahe hain.', open: 'Koi baat nahi, jab ready ho. Main yahin hoon.' },
    } },
  dismissive: { label: 'Dismissive', desc: 'Brushes things off. Needs you to be clear and calm.', start: 25,
    lines: {
      ack: { closed: 'Haan theek hai, par isse itna bada issue mat banao.', open: 'Hmm… okay, shayad baat thodi serious hai.' },
      feel: { closed: 'Arre, stress sab ko hota hai. Overthink mat karo.', open: 'Achha… mujhe laga yeh normal hai. Seriously aisa lag raha hai?' },
      assert: { closed: 'Yeh sab internet ki baatein hain.', open: 'Hmm. Kam se kam socha toh hai. Batao.' },
      boundary: { closed: 'Isme itna personal hone wali kya baat hai?', open: 'Okay okay, {g:samajh gaya|samajh gayi}. Dhyaan rakhunga.' },
      defensive: { closed: 'Dekha? Isiliye baat karna mushkil hai.', open: 'Theek hai, maine shayad halke mein liya. Bolo.' },
      withdraw: { closed: 'Chalo, khatam baat.', open: 'Okay. Kuch ho toh bata dena.' },
    } },
  open: { label: 'Open-minded', desc: 'Curious and willing to listen.', start: 68,
    lines: {
      ack: { closed: 'Thanks. Main poori baat samajhna chahta hoon. Batao.', open: 'Accha laga ki meri side bhi socha. Aage kya karna hai?' },
      feel: { closed: 'Thank you share karne ke liye. Yeh kab se chal raha hai?', open: 'Achha hua ki bataya. Main kaise help kar sakta hoon?' },
      assert: { closed: 'Interesting. Thoda aur samjhao, details chahiye.', open: 'Makes sense. Chalo saath mein plan karte hain.' },
      boundary: { closed: 'Hmm, mujhe pata nahi tha ki yeh bura lagta hai.', open: 'Bilkul fair hai. Clearly bolne ke liye thanks.' },
      defensive: { closed: 'Lag raha hai bahut frustration hai. Kya hua?', open: 'Okay, sunte hain. Sabse zyada kya chubh raha hai?' },
      withdraw: { closed: 'Koi jaldi nahi. Jab mann ho tab.', open: 'Theek hai. Chaho toh text kar dena, wo bhi chalega.' },
    } },
};
/* Open-minded lines default to a male speaker; swap to female forms when needed. */
MG.data.personaFemaleSwaps = [['chahta hoon', 'chahti hoon'], ['sakta hoon', 'sakti hoon'], ['rakhunga', 'rakhungi']];

MG.data.replyTypes = {
  ack: 'Acknowledged their view',
  feel: 'Shared a feeling',
  assert: 'Clear and specific',
  boundary: 'Set a boundary',
  defensive: 'Got defensive',
  withdraw: 'Pulled back',
};

MG.data.gharCategories = [
  { id: 'family', label: 'Parents & family' },
  { id: 'career', label: 'Career choices' },
  { id: 'academic', label: 'Academic pressure' },
  { id: 'professor', label: 'Professors' },
  { id: 'friends', label: 'Friends' },
  { id: 'roommate', label: 'Roommates' },
  { id: 'boundaries', label: 'Relationship boundaries' },
  { id: 'placement', label: 'Placement rejection' },
  { id: 'support', label: 'Asking for support' },
];

MG.data.scenarios = [
  { id: 'notok', cat: 'family', title: '"I\'m not okay"', sub: 'Telling a parent you\'ve been struggling', who: 'Mummy', g: 'f', style: 'worried',
    opener: 'Kya hua? Aajkal bilkul chup chup ho. Sab theek hai? Phone thoda kam chalao.',
    turns: [
      [{ t: 'Ma, phone ki baat nahi hai. Kuch time se andar se theek feel nahi ho raha.', type: 'feel' }, { t: 'Kuch nahi, bas thakaan hai.', type: 'withdraw' }, { t: 'I know you worry. Isliye aaj bolna hai: I\'ve been struggling.', type: 'ack' }],
      [{ t: 'Mujhe abhi solution nahi chahiye. Bas aap sun lo, that would really help.', type: 'boundary' }, { t: 'Aapko kabhi samajh hi nahi aayega.', type: 'defensive' }, { t: 'It\'s mostly exams and feeling alone in college. Kuch hafton se hai.', type: 'assert' }],
      [{ t: 'Kya hum aise kabhi kabhi baat kar sakte hain? Even 10 minutes helps.', type: 'assert' }, { t: 'Chhodo, kuch nahi.', type: 'withdraw' }, { t: 'Thank you for listening. If I need a counsellor, will you support that?', type: 'feel' }],
    ],
    script: 'Ma, I need to tell you something, and I just need you to listen, not fix it. For a while I haven\'t been feeling okay inside. It\'s mostly [exams / feeling alone]. It would really help if we could talk like this sometimes. And if I decide to see a counsellor, I\'d like your support.' },
  { id: 'stream', cat: 'career', title: '"I want to switch paths"', sub: 'Telling Papa you don\'t want to continue engineering', who: 'Papa', g: 'm', style: 'strict',
    opener: 'Engineering chhodna? Itna paisa lag chuka hai. Aage kya plan hai? Log kya kahenge?',
    turns: [
      [{ t: 'I know aapne bahut invest kiya hai, aur aapko meri future ki fikar hai. Isliye maine yeh seriously socha hai.', type: 'ack' }, { t: 'Log kya kahenge, bas yahi matter karta hai aapke liye.', type: 'defensive' }, { t: 'Papa, mujhe design mein genuinely interest hai. Ek saal se side mein practice chal rahi hai.', type: 'assert' }],
      [{ t: 'Can I show you what I\'ve found? Courses, fees, aur kis tarah ki jobs milti hain.', type: 'assert' }, { t: 'Theek hai, jo aap bolo.', type: 'withdraw' }, { t: 'Honestly, engineering mein har din drained feel hota hai. It\'s affecting my health.', type: 'feel' }],
      [{ t: 'Kya hum ek middle path try kar sakte hain? Is semester ke saath ek design course, aur 3 mahine baad phir baat karein?', type: 'assert' }, { t: 'If you don\'t agree, I\'ll just do it anyway.', type: 'defensive' }, { t: 'Mujhe aapka support chahiye, sirf permission nahi. Aapki opinion matter karti hai.', type: 'feel' }],
    ],
    script: 'Papa, I know you\'ve invested a lot in me and you worry about my future. I\'m grateful. I\'ve thought about this seriously: I want to move towards [path]. Can I show you what I\'ve found about courses, fees and jobs? Maybe we can try a middle path first and talk again in three months.' },
  { id: 'marks', cat: 'academic', title: '"My marks dropped"', sub: 'Sharing a disappointing result', who: 'Papa', g: 'm', style: 'strict',
    opener: 'Result aaya? Sharma ji ke bete ke 95% aaye hain.',
    turns: [
      [{ t: 'Haan, expected se kam aaye. I\'m disappointed too, aur maine socha hai kya change karna hai.', type: 'assert' }, { t: 'Toh Sharma ji ke bete ko hi apna bana lo.', type: 'defensive' }, { t: '…Haan, aa gaya.', type: 'withdraw' }],
      [{ t: 'Comparison sunke aur pressure feel hota hai. I\'m already hard on myself.', type: 'feel' }, { t: 'I know you want me to do well. I want that too.', type: 'ack' }, { t: 'Aap hamesha sirf marks dekhte ho.', type: 'defensive' }],
      [{ t: 'Next sem ke liye plan: weekly practice tests aur ek subject mein extra help. Can I update you every month?', type: 'assert' }, { t: 'Kya fark padta hai, jo hona tha ho gaya.', type: 'withdraw' }, { t: 'Abhi mujhe support chahiye, comparison nahi. That would really help.', type: 'boundary' }],
    ],
    script: 'My result came: [score]. It\'s lower than I hoped and I\'m disappointed too. Here\'s what I think went wrong, and here\'s my plan: [plan]. Comparisons make it harder for me. What would really help right now is your support. Can I update you every month?' },
  { id: 'extension', cat: 'professor', title: 'Asking for an extension', sub: 'Talking to a professor about a deadline', who: 'Prof. Iyer', g: 'f', style: 'strict',
    opener: 'Haan, bolo. Assignment kal due hai. I hope this isn\'t about more time.',
    turns: [
      [{ t: 'Ma\'am, I wanted to be upfront. I won\'t be able to submit good work by tomorrow. Could I request three extra days?', type: 'assert' }, { t: 'No ma\'am, it\'s fine. Sorry for disturbing.', type: 'withdraw' }, { t: 'Ma\'am, honestly the last two weeks have been tough health-wise, and I\'ve fallen behind.', type: 'feel' }],
      [{ t: 'I understand the deadline is the same for everyone. I\'m not trying to take advantage.', type: 'ack' }, { t: 'I can share my draft so far, so you can see I\'ve been working on it.', type: 'assert' }, { t: 'Baaki professors toh extension de dete hain.', type: 'defensive' }],
      [{ t: 'Would Friday 5 p.m. work? I\'ll confirm by email today.', type: 'assert' }, { t: 'I\'d prefer not to share medical details, but I can get a note from the health centre if needed.', type: 'boundary' }, { t: 'Okay, I\'ll just try my best. Sorry.', type: 'withdraw' }],
    ],
    script: 'Ma\'am, I wanted to be upfront: I\'m behind on this assignment because [brief reason, only what you\'re comfortable sharing]. I understand the deadline is the same for everyone. I can share my draft so far. Would it be possible to submit by [day and time]? I\'ll confirm by email today.' },
  { id: 'joke', cat: 'friends', title: '"That joke hurt"', sub: 'Telling a friend their comments bother you', who: 'Kabir', g: 'm', style: 'dismissive',
    opener: 'Arre, kya hua? Kal group mein ekdum chup ho gaye. Just a joke tha yaar.',
    turns: [
      [{ t: 'Honestly, woh joke about my weight hurt. Sabke saamne aur bhi bura laga.', type: 'feel' }, { t: 'Kuch nahi yaar, chill hai.', type: 'withdraw' }, { t: 'Tujhe har cheez mazaak lagti hai na.', type: 'defensive' }],
      [{ t: 'Mujhe tera mazaak pasand hai, bas body ya family pe jokes mat kar. That\'s my line.', type: 'boundary' }, { t: 'I know tune hurt karne ke liye nahi bola.', type: 'ack' }, { t: 'Agar main tera mazaak udaun toh kaisa lagega?', type: 'defensive' }],
      [{ t: 'Next time if it happens, I\'ll just say "not cool". No drama, okay?', type: 'assert' }, { t: 'Thanks for hearing me out. Our friendship matters, isliye bola.', type: 'feel' }, { t: 'Chhod, bhool ja.', type: 'withdraw' }],
    ],
    script: 'Hey, can I tell you something? I love our banter, but the joke about [topic] actually hurt, especially in front of everyone. I know you didn\'t mean it that way. Can we keep [topic] off limits? If it happens again, I\'ll just say "not cool".' },
  { id: 'roommate', cat: 'roommate', title: 'Late-night calls', sub: 'Asking a roommate to change a habit', who: 'Riya', g: 'f', style: 'distant',
    opener: 'Hey, kuch kaam tha? Main bas call pe jaane wali thi.',
    turns: [
      [{ t: 'Haan, 2 min? I know late night hi tera free time hota hai calls ke liye.', type: 'ack' }, { t: 'Raat ko 1 baje ke baad calls se meri neend toot jaati hai, aur meri 8 a.m. classes hain.', type: 'assert' }, { t: 'Tujhe toh dusron se koi farak hi nahi padta na.', type: 'defensive' }],
      [{ t: 'Kya 12 ke baad calls common room mein ho sakti hain?', type: 'boundary' }, { t: 'Forget it, I\'ll manage with earplugs.', type: 'withdraw' }, { t: 'Honestly, I\'ve been exhausted and it\'s affecting my exams.', type: 'feel' }],
      [{ t: 'Let\'s try it for a week and see if it works for both of us?', type: 'assert' }, { t: 'Aur agar mera kuch bother karta hai, tu bhi bol dena. Fair?', type: 'ack' }, { t: 'Warna warden se bolna padega.', type: 'defensive' }],
    ],
    script: 'Hey, got two minutes? I know late night is your free time for calls. The thing is, calls after 1 a.m. wake me up and I have early classes. Could calls after midnight happen in the common room? Let\'s try it for a week. And if something I do bothers you, tell me too.' },
  { id: 'phone', cat: 'boundaries', title: '"Please don\'t check my phone"', sub: 'Setting a boundary with a partner', who: 'Aarav', g: 'm', style: 'overprotective', minAge: 16,
    safety: 'If a partner threatens, controls or hurts you, this is not a communication problem and you should not handle it alone. Talk to someone you trust, or call 181 (Women Helpline) or 112.',
    opener: 'Kiske saath chat chal rahi thi? Phone dikhao na. Kya chhupa rahe ho?',
    turns: [
      [{ t: 'I care about you, but mera phone check karna mujhe okay nahi lagta.', type: 'boundary' }, { t: 'Le, dekh le.', type: 'withdraw' }, { t: 'Tu itna insecure kyun hai?', type: 'defensive' }],
      [{ t: 'Jab tu check karta hai, I feel like you don\'t trust me. Woh hurt karta hai.', type: 'feel' }, { t: 'Agar tujhe insecure feel ho raha hai, I want to know why. Baat karte hain.', type: 'ack' }, { t: 'Tu bhi toh apna phone nahi dikhata.', type: 'defensive' }],
      [{ t: 'Kuch pareshaan kare toh directly pooch lena. I\'ll answer honestly.', type: 'assert' }, { t: 'If this keeps happening, I\'ll need some space to think about us.', type: 'boundary' }, { t: 'Theek hai, jo tujhe theek lage.', type: 'withdraw' }],
    ],
    script: 'I care about you, and I want us to trust each other. Checking my phone doesn\'t feel okay to me. When it happens, I feel like you don\'t trust me. If something worries you, ask me directly and I\'ll answer honestly. If it keeps happening, I\'ll need some space to think.' },
  { id: 'placement', cat: 'placement', title: '"I didn\'t get placed"', sub: 'Telling family about a placement rejection', who: 'Mummy', g: 'f', style: 'worried',
    opener: 'Aaj interview tha na? Kya hua? Sab log pooch rahe hain.',
    turns: [
      [{ t: 'Ma, is baar select nahi hua. I\'m upset, par yeh end nahi hai.', type: 'assert' }, { t: 'Pata nahi, result baad mein aayega.', type: 'withdraw' }, { t: 'Honestly, I feel like a failure. Sab dost placed ho rahe hain.', type: 'feel' }],
      [{ t: 'Please abhi relatives ko mat batana. Mujhe thoda time chahiye.', type: 'boundary' }, { t: 'I know aap sab ko bahut ummeed thi. Mujhe bhi thi.', type: 'ack' }, { t: 'Aap log hi itna pressure banaate ho.', type: 'defensive' }],
      [{ t: 'Next four companies ki list bana li hai, aur is week mock interviews hain.', type: 'assert' }, { t: 'Aaj bas thoda saath chahiye. Kal se phir try karenge.', type: 'feel' }, { t: 'Mujhe akela chhod do.', type: 'withdraw' }],
    ],
    script: 'Ma, I wasn\'t selected this time. I\'m upset, but it\'s not the end. Could you please not tell relatives yet? I need a little time. My plan: [next companies / mock interviews]. Today I just need some company.' },
  { id: 'support', cat: 'support', title: 'Asking a friend for support', sub: 'Telling a friend you need them', who: 'Sana', g: 'f', style: 'open',
    opener: 'Heyy! Long time. Kaisa chal raha hai sab?',
    turns: [
      [{ t: 'Honestly, not great. Kuch hafton se bahut low feel ho raha hai.', type: 'feel' }, { t: 'Sab badhiya! Tu bata.', type: 'withdraw' }, { t: 'Can we talk tonight? I need a friend right now.', type: 'assert' }],
      [{ t: 'Tujhe fix karne ki zarurat nahi. Bas sun le, that\'s enough.', type: 'boundary' }, { t: 'I know tu bhi busy hai, so jitna time ho, utna kaafi hai.', type: 'ack' }, { t: 'Tu toh waise bhi kabhi call nahi karti.', type: 'defensive' }],
      [{ t: 'Kya hum kuch time tak har Sunday ek short call kar sakte hain?', type: 'assert' }, { t: 'Thank you. Bas bol ke hi halka lag raha hai.', type: 'feel' }, { t: 'Chhod, baad mein baat karte hain.', type: 'withdraw' }],
    ],
    script: 'Hey, honestly I\'m not doing great. It\'s been a few low weeks. You don\'t have to fix anything, I just need someone to listen. Could we talk tonight? Maybe a short call every Sunday for a while?' },
];
MG.data.prepChecklist = [
  'I know the one thing I most want them to understand',
  'I\'ve picked a calm time (not during a fight, a meal with guests, or right before exams)',
  'I\'ve thought about what they might be worried about',
  'I know what I\'ll do if it gets heated: "Can we continue this later?"',
  'I have someone to talk to afterwards, whatever happens',
];

/* Life Events journeys */
MG.data.journeys = [
  { id: 'exam', title: 'Exam preparation', icon: 'book', offset: 14,
    checklist: ['Make a realistic plan for the last 7 days', 'Protect 7+ hours of sleep the two nights before', 'Keep one 20-minute break each day for something you enjoy', 'Pack admit card, ID and stationery the night before'],
    coping: ['Study in 25-minute blocks with 5 minutes off screens.', 'When panic spikes, take four slow breaths before opening the book.', 'In the last three days, revise instead of starting new topics.'],
    exercises: ['box-breath', 'tiny-plan', 'thought-fact'], rehearsal: 'extension', reflection: 'What helped you most during this exam, and what will you change next time?' },
  { id: 'result', title: 'Result day', icon: 'target', offset: 10,
    checklist: ['Decide where, and with whom, you\'ll check the result', 'Write one line to yourself: "Whatever the number is, I am…"', 'Plan something kind for the evening, whatever happens', 'Know who you\'ll call if it doesn\'t go well'],
    coping: ['A result is information about one exam, not a verdict on you.', 'If it hurts, let it hurt for a bit before you start planning.', 'Mute results group chats for a few hours if they make it worse.'],
    exercises: ['ground-54321', 'kind-voice'], rehearsal: 'marks', reflection: 'How did result day actually go compared with what you feared?' },
  { id: 'placement', title: 'Placement rejection', icon: 'compass', offset: 0,
    checklist: ['Give yourself the rest of today off', 'Ask the placement cell or recruiter for feedback', 'List your next three applications', 'Tell one person you trust'],
    coping: ['Rejections usually reflect fit and numbers, not your worth.', 'Compare yourself with last-month you, not LinkedIn.', 'Keep one routine going: a walk, the gym, or meals with friends.'],
    exercises: ['kind-voice', 'small-win'], rehearsal: 'placement', reflection: 'What did this process teach you about what you want next?' },
  { id: 'backlog', title: 'Academic backlog', icon: 'clock', offset: 30,
    checklist: ['List every pending subject and its exam date', 'Meet your faculty advisor or mentor', 'Pick one subject to start this week', 'Find a senior or study buddy who cleared it'],
    coping: ['Backlogs are common and clearable.', 'Start with the subject closest in date, not the scariest one.', 'Small daily blocks beat weekend marathons.'],
    exercises: ['tiny-plan', 'thought-fact'], rehearsal: 'extension', reflection: 'Which study habit worked best for clearing this?' },
  { id: 'friendship', title: 'Friendship conflict', icon: 'users', offset: 3,
    checklist: ['Wait until you\'re calmer before replying', 'Write down what actually hurt', 'Decide what you want: an apology, a change, or to be heard', 'Talk on a call or in person, not over text'],
    coping: ['Two people can remember the same moment differently.', 'Say what you felt, not what they "are".', 'Some friendships need distance, and that\'s okay too.'],
    exercises: ['name-it', 'box-breath'], rehearsal: 'joke', reflection: 'How do you feel about the friendship now?' },
  { id: 'family', title: 'Family pressure', icon: 'home', offset: 7,
    checklist: ['Write what you want them to understand, in one line', 'Think about what they might be afraid of', 'Pick a calm time to talk', 'Have a backup person to talk to afterwards'],
    coping: ['Their pressure often comes from fear, not from not caring.', 'You can respect them and still disagree.', 'Big family changes usually happen over several talks, not one.'],
    exercises: ['kind-voice', 'values-check'], rehearsal: 'stream', reflection: 'What shifted, even slightly, after the conversation?' },
  { id: 'homesick', title: 'Homesickness', icon: 'heart', offset: 0,
    checklist: ['Schedule a fixed weekly call home', 'Find one place on campus that feels comfortable', 'Join one club or group activity', 'Keep something from home in your room'],
    coping: ['Homesickness is a sign you have people worth missing.', 'It usually eases within the first few months.', 'Building routines makes a new place feel like yours.'],
    exercises: ['reach-out', 'name-it'], rehearsal: 'support', reflection: 'What has started to feel familiar here?' },
  { id: 'career', title: 'Career uncertainty', icon: 'compass', offset: 21,
    checklist: ['Write three options you\'re curious about', 'Talk to one person working in each', 'Try one small, low-cost experiment', 'Decide what you need to know before choosing'],
    coping: ['Most careers aren\'t straight lines.', 'You don\'t need a lifelong decision, just a good next step.', 'Curiosity is more useful than certainty right now.'],
    exercises: ['values-check', 'thought-fact'], rehearsal: 'stream', reflection: 'Which option felt more alive after you explored it?' },
  { id: 'newcity', title: 'Moving to a new city', icon: 'compass', offset: 10,
    checklist: ['Save local emergency numbers and the nearest hospital', 'Learn one route to campus or work by heart', 'Find a grocery store, a pharmacy and a quiet café', 'Say yes to one invitation in the first week'],
    coping: ['Feeling lost for the first few weeks is normal.', 'Small wins, like cooking a meal or finding a route, build confidence.', 'Stay connected with home without living on the phone.'],
    exercises: ['ground-54321', 'reach-out'], rehearsal: 'roommate', reflection: 'What do you like about this city so far?' },
  { id: 'uni', title: 'Starting university', icon: 'campus', offset: 14,
    checklist: ['Find out where the counselling centre is', 'Introduce yourself to one person in each class', 'Set up a simple weekly routine', 'Talk to your roommate about shared rules early'],
    coping: ['Everyone is figuring it out, even if they look confident.', 'You don\'t need to find "your people" in week one.', 'Asking for help early is a skill, not a weakness.'],
    exercises: ['reach-out', 'tiny-plan'], rehearsal: 'roommate', reflection: 'What surprised you about your first weeks?' },
];

/* Help a Friend */
MG.data.helpFriend = {
  starters: ['"Hey, you\'ve seemed a bit off lately. Sab theek?"', '"No pressure, but I\'m around if you want to talk."', '"Chai? Just us."', '"I noticed you skipped the last few plans. Missing you, that\'s all."'],
  mistakes: ['Jumping straight to advice: "Bas positive socho."', 'Comparing: "Mere saath bhi hua, I got over it."', 'Minimising: "Itni si baat pe?"', 'Promising to keep a secret even if they\'re unsafe.', 'Making it about you: "You\'re stressing me out."'],
  checkins: ['Ask open questions: "How\'s this week been?"', 'Follow up a few days later.', 'Respect a no: "Okay, the offer stands."', 'Keep doing normal things together too.'],
  escalate: 'If your friend talks about wanting to die, hurting themselves, or being hurt by someone, this is bigger than friendship support. Tell a trusted adult or counsellor, or call Tele-MANAS (14416) together. You can say: "I care about you too much to keep this to myself."',
  boundaries: ['You can care without being available 24×7.', 'It\'s okay to say: "I can\'t talk right now. Can we talk at 8?"', 'If you\'re getting drained, get support for yourself too.', 'You\'re a friend, not their therapist. Your job is to care and to help them find help.'],
  scenarios: [
    { title: 'Your friend says they\'re "just tired"', steps: [
      { friend: '"Kuch nahi yaar, bas thak gaya hoon. Neend nahi aa rahi."', opts: [
        { t: 'Melatonin le le, mujhe help karta hai.', q: 'mid', fb: 'Kind intent, but you skipped to a solution. Try understanding first.' },
        { t: 'Kab se aisa hai? Sirf body tired hai ya mann bhi?', q: 'good', fb: 'Great. An open question that gently invites more.' },
        { t: 'Sab thake hue hain bhai, exams hain.', q: 'low', fb: 'This normalises it so much that they may stop sharing.' },
      ] },
      { friend: '"Mann bhi… pata nahi, sab pointless lag raha hai."', opts: [
        { t: 'Thanks for telling me. Pointless matlab? I want to understand.', q: 'good', fb: 'You stayed calm and curious. That\'s exactly right.' },
        { t: 'Aisa mat bol yaar, sab theek ho jaayega!', q: 'mid', fb: 'Reassurance feels nice to say, but can shut the conversation down.' },
        { t: 'Bro, overthinking kar raha hai.', q: 'low', fb: 'Labels like this can feel dismissive.' },
      ] },
    ] },
    { title: 'Your friend failed a subject', steps: [
      { friend: '"Backlog aa gaya. Ghar pe kya bolungi, I\'m so stupid."', opts: [
        { t: 'You\'re not stupid. It\'s one exam. Kya hua tha?', q: 'good', fb: 'You challenged the harsh self-talk gently and invited the story.' },
        { t: 'Arre, half the class has backlogs, chill.', q: 'mid', fb: 'True, maybe, but it can make their feelings sound small.' },
        { t: 'Tune padha hi nahi tha na properly?', q: 'low', fb: 'Blame lands hard when someone is already down.' },
      ] },
      { friend: '"Papa ko batane se darr lag raha hai."', opts: [
        { t: 'Want to practise what you\'ll say? MindGym has Ghar Talk for this.', q: 'good', fb: 'Practical and empowering. You offered a tool, not a lecture.' },
        { t: 'Mat batana, next sem clear kar lena.', q: 'low', fb: 'Hiding it often makes the stress bigger later.' },
        { t: 'Main saath chalun jab bolegi?', q: 'good', fb: 'Offering to be there is powerful, as long as they want it.' },
      ] },
    ] },
    { title: 'Your friend mentions not wanting to be here', steps: [
      { friend: '"Kabhi kabhi lagta hai sab ke liye better hoga agar main na rahoon."', opts: [
        { t: 'I\'m really glad you told me. Are you thinking about ending your life?', q: 'good', fb: 'Asking directly does not put the idea in their head. It shows you take them seriously.' },
        { t: 'Pagal hai kya? Aisa mat bol.', q: 'low', fb: 'Shock is natural, but this can make them stop talking.' },
        { t: 'Chal movie dekhte hain, mood theek ho jaayega.', q: 'low', fb: 'Distraction avoids the most important thing they just said.' },
      ] },
      { friend: '"…Shayad. Pata nahi."', opts: [
        { t: 'Thank you for being honest. Let\'s call Tele-MANAS together right now, I\'ll stay with you.', q: 'good', fb: 'Exactly right. Stay with them and connect them to professional help.' },
        { t: 'Promise me you won\'t do anything, and I won\'t tell anyone.', q: 'low', fb: 'Never promise secrecy when someone may be unsafe. Get help involved.' },
        { t: 'I\'ll tell a counsellor tomorrow.', q: 'mid', fb: 'Getting help is right, but if they may be at risk, don\'t wait. Act now and stay with them.' },
      ] },
    ] },
  ],
};

/* Parent Bridge 2.0 lessons */
MG.data.parentLessons = [
  { id: 'listen', mins: 3,
    title: { en: 'Listening without fixing', hing: 'Sunna, solve nahi karna', hi: 'सुनना, तुरंत हल नहीं देना' },
    body: {
      en: 'When your child shares something hard, the first instinct is to fix it. Try listening first: repeat back what you heard and ask, "Aur batao?" Advice lands better once they feel heard.',
      hing: 'Jab bachcha koi mushkil baat share kare, turant solution dene ka mann karta hai. Pehle suniye: jo suna use dohraiye aur poochiye, "Aur batao?" Sune jaane ke baad di gayi salah zyada kaam karti hai.',
      hi: 'जब बच्चा कोई मुश्किल बात बताए, तो तुरंत हल देने का मन करता है। पहले सुनिए: जो सुना उसे दोहराइए और पूछिए, "और बताओ?" सुने जाने के बाद दी गई सलाह ज़्यादा काम करती है।' },
    scenario: { q: 'Your child says: "I\'m really stressed about exams." What do you say first?', opts: [
      { t: '"Stress mat lo, bas padhai karo."', good: false, fb: 'Well meant, but it can feel like their stress doesn\'t count.' },
      { t: '"Sounds tough. Kya sabse zyada pareshaan kar raha hai?"', good: true, fb: 'Yes. You acknowledged the feeling and invited them to say more.' },
      { t: '"Humne toh isse zyada mehnat ki thi."', good: false, fb: 'Comparisons usually end the conversation.' },
    ] },
    reflect: ['When did someone last listen to you without giving advice? How did it feel?', 'What makes it hard for you to just listen?'] },
  { id: 'pressure', mins: 4,
    title: { en: 'Understanding academic pressure', hing: 'Padhai ka pressure samajhna', hi: 'पढ़ाई का दबाव समझना' },
    body: {
      en: 'Many students today compete with lakhs of others, often while living away from home. Comparing them with other children adds weight without adding motivation. Ask about effort and wellbeing, not only marks.',
      hing: 'Aaj ke students lakhon logon se compete karte hain, aksar ghar se door rehkar. Dusre bachchon se comparison bojh badhata hai, motivation nahi. Sirf marks nahi, mehnat aur sehat ke baare mein bhi poochiye.',
      hi: 'आज के छात्र लाखों लोगों से मुकाबला करते हैं, अक्सर घर से दूर रहकर। दूसरे बच्चों से तुलना बोझ बढ़ाती है, प्रेरणा नहीं। सिर्फ़ अंक नहीं, मेहनत और सेहत के बारे में भी पूछिए।' },
    scenario: { q: 'Your child scored lower than expected. What helps most?', opts: [
      { t: '"Sharma ji ke bete ke 95% aaye."', good: false, fb: 'Comparisons make children hide results in future.' },
      { t: '"Tum kaise feel kar rahe ho? Aage ke liye kya plan hai?"', good: true, fb: 'Yes. Feelings first, then planning together.' },
      { t: '"Phone band, ab koi bahar nahi jaayega."', good: false, fb: 'Punishment may feel like control, but it rarely improves the next result.' },
    ] },
    reflect: ['What pressure did you feel at their age? What would have helped?', 'Do you ask about their day, or mostly about marks?'] },
  { id: 'career', mins: 4,
    title: { en: 'Respecting career choices', hing: 'Career choice ki izzat', hi: 'करियर के फ़ैसले का सम्मान' },
    body: {
      en: 'Many good careers today didn\'t exist twenty years ago. Instead of a yes or no, ask your child to show you their plan: costs, steps and a backup. Deciding together builds trust.',
      hing: 'Aaj ke kai acche careers bees saal pehle exist hi nahi karte the. Seedha haan ya na ke bajaye, bachche se plan dikhane ko kahiye: kharcha, steps aur backup. Saath mein decide karne se bharosa banta hai.',
      hi: 'आज के कई अच्छे करियर बीस साल पहले थे ही नहीं। सीधे हाँ या ना कहने के बजाय, बच्चे से उसकी योजना दिखाने को कहिए: खर्च, कदम और विकल्प। साथ में फ़ैसला करने से भरोसा बनता है।' },
    scenario: { q: 'Your child wants to leave engineering for design. Your first response?', opts: [
      { t: '"Bilkul nahi. Log kya kahenge?"', good: false, fb: 'This ends the discussion before you\'ve heard their reasons.' },
      { t: '"Theek hai, mujhe apna plan dikhao. Fees, jobs, backup."', good: true, fb: 'Yes. You stay involved without shutting them out.' },
      { t: '"Jo karna hai karo, hum se mat poochna."', good: false, fb: 'Withdrawing support can feel like rejection.' },
    ] },
    reflect: ['What are you most afraid of about their choice?', 'What would make you feel more confident in their plan?'] },
  { id: 'distress', mins: 3,
    title: { en: 'When your child is distressed', hing: 'Jab bachcha pareshaan ho', hi: 'जब बच्चा परेशान हो' },
    body: {
      en: 'If your child says they\'re not okay, stay calm and thank them for telling you. Avoid "Tumhe kis baat ki tension?" If they mention hopelessness or self-harm, take it seriously and contact Tele-MANAS (14416) or a professional together.',
      hing: 'Agar bachcha kahe ki woh theek nahi hai, shaant rahiye aur batane ke liye thank you kahiye. "Tumhe kis baat ki tension?" mat kahiye. Agar woh nirasha ya khud ko nuksaan ki baat kare, ise gambhirta se lijiye aur saath milkar Tele-MANAS (14416) ya kisi professional se baat kijiye.',
      hi: 'अगर बच्चा कहे कि वह ठीक नहीं है, तो शांत रहिए और बताने के लिए धन्यवाद कहिए। "तुम्हें किस बात की टेंशन?" मत कहिए। अगर वह निराशा या ख़ुद को नुकसान पहुँचाने की बात करे, तो इसे गंभीरता से लीजिए और साथ मिलकर टेली-मानस (14416) या किसी विशेषज्ञ से बात कीजिए।' },
    scenario: { q: 'Your child says: "Kabhi kabhi lagta hai sab khatam kar doon." What do you do?', opts: [
      { t: '"Aisi baatein mat karo, bhagwan ka naam lo."', good: false, fb: 'This may stop them from ever telling you again.' },
      { t: '"Thank you for telling me. Main tumhare saath hoon. Chalo abhi kisi expert se baat karte hain."', good: true, fb: 'Yes. Stay calm, stay close, and get professional help now.' },
      { t: '"Kal subah dekhte hain."', good: false, fb: 'Talk of ending things should never wait. Act today.' },
    ] },
    reflect: ['How would you react if your child told you they weren\'t okay?', 'Do you know who you would call?'] },
  { id: 'trust', mins: 3,
    title: { en: 'Building trust', hing: 'Bharosa banana', hi: 'भरोसा बनाना' },
    body: {
      en: 'Trust grows when children can share small things without being scolded. React to bad news with curiosity first. Keep their private matters private, including from relatives.',
      hing: 'Jab bachche chhoti baatein bina daant ke share kar paate hain, tab bharosa badhta hai. Buri khabar par pehle curiosity dikhaiye. Unki personal baatein personal rakhiye, rishtedaaron se bhi.',
      hi: 'जब बच्चे छोटी बातें बिना डाँट के बता पाते हैं, तब भरोसा बढ़ता है। बुरी ख़बर पर पहले जिज्ञासा दिखाइए। उनकी निजी बातें निजी रखिए, रिश्तेदारों से भी।' },
    scenario: { q: 'Your child admits they bunked a class. Best response?', opts: [
      { t: '"Kya hua tha? Kuch problem chal rahi hai?"', good: true, fb: 'Curiosity first. You\'ll learn more, and they\'ll keep telling you things.' },
      { t: '"Bas! Ab se roz attendance check hogi."', good: false, fb: 'They may stop telling you the truth.' },
      { t: '"Tumhari maasi ko bataungi."', good: false, fb: 'Sharing their mistakes with relatives breaks trust quickly.' },
    ] },
    reflect: ['What is one small thing your child told you recently? How did you react?'] },
  { id: 'boundaries', mins: 3,
    title: { en: 'Respecting boundaries', hing: 'Boundaries ki izzat', hi: 'सीमाओं का सम्मान' },
    body: {
      en: 'Privacy isn\'t secrecy. Knocking before entering, not reading their phone, and asking before sharing their news with relatives all show respect, and make them more likely to come to you.',
      hing: 'Privacy ka matlab secret nahi hai. Kamre mein aane se pehle knock karna, unka phone na padhna, aur rishtedaaron ko kuch batane se pehle poochna, yeh sab izzat dikhata hai. Isse woh aapke paas aane mein zyada comfortable hote hain.',
      hi: 'निजता का मतलब छिपाना नहीं है। कमरे में आने से पहले दस्तक देना, उनका फ़ोन न पढ़ना और रिश्तेदारों को कुछ बताने से पहले पूछना, यह सब सम्मान दिखाता है। इससे वे आपके पास आने में ज़्यादा सहज होते हैं।' },
    scenario: { q: 'Your child asks you not to tell relatives about their breakup. You…', opts: [
      { t: '"Theek hai, yeh tumhari baat hai. Main kisi ko nahi bataungi."', good: true, fb: 'Yes. Respecting this makes them more likely to confide in you again.' },
      { t: '"Family se kya chhupana?"', good: false, fb: 'For them, this may feel like their feelings become public property.' },
      { t: 'Tell only your sister, "because she\'s family".', good: false, fb: 'They will likely find out, and trust takes long to rebuild.' },
    ] },
    reflect: ['What boundaries did you wish you had at their age?'] },
];

/* Campus Support demo content. All synthetic. */
MG.data.campus = {
  name: 'Demo University Counselling Centre',
  counsellors: [
    { id: 'c1', name: 'Dr. Meera Nair', role: 'Clinical psychologist', focus: 'Anxiety, academic stress', days: [1, 3, 5], langs: 'English, Hindi, Malayalam' },
    { id: 'c2', name: 'Mr. Arjun Sethi', role: 'Counselling psychologist', focus: 'Family, relationships', days: [2, 4], langs: 'English, Hindi, Punjabi' },
    { id: 'c3', name: 'Ms. Farah Khan', role: 'Student wellbeing coordinator', focus: 'Adjustment, homesickness', days: [1, 2, 3, 4, 5], langs: 'English, Hindi, Urdu' },
  ],
  slots: ['10:00', '11:30', '14:00', '15:30', '17:00'],
  workshops: [
    { id: 'w1', title: 'Exam stress toolkit', inDays: 5, where: 'Library seminar hall', seats: 40 },
    { id: 'w2', title: 'Talking to parents about your career', inDays: 9, where: 'Online', seats: 100 },
    { id: 'w3', title: 'Sleep reset for students', inDays: 13, where: 'Block C, Room 104', seats: 30 },
    { id: 'w4', title: 'Peer listener training (2 sessions)', inDays: 16, where: 'Counselling centre', seats: 20 },
  ],
  services: [
    { name: 'Academic advising', detail: 'Course load, backlogs, study plans' },
    { name: 'Disability support cell', detail: 'Accommodations for exams and classes' },
    { name: 'Anti-ragging cell', detail: 'Confidential reporting' },
    { name: 'Internal Complaints Committee', detail: 'Harassment and safety concerns' },
    { name: 'Health centre', detail: 'Doctor on campus, 9 a.m. to 6 p.m.' },
  ],
};

/* Institutional dashboard. Synthetic, aggregated, demonstration only. */
MG.data.institution = {
  enrolled: 1240,
  minGroup: 20,
  weeks: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'],
  wellbeing: [58, 57, 59, 56, 55, 52, 48, 46, 50, 54, 57, 58],
  examWeeks: [6, 7],
  utilisation: [
    { label: 'Daily practice', value: 4820 },
    { label: 'Saathi sessions', value: 2960 },
    { label: 'Ghar Talk', value: 1130 },
    { label: 'Workshop RSVPs', value: 380 },
    { label: 'Counsellor bookings', value: 214 },
  ],
  concerns: [
    { label: 'Exams', value: 41 }, { label: 'Career', value: 27 }, { label: 'Family', value: 14 }, { label: 'Sleep', value: 10 }, { label: 'Loneliness', value: 8 },
  ],
  workshops: [
    { label: 'Exam stress', value: 86 }, { label: 'Career talks', value: 64 }, { label: 'Sleep reset', value: 41 }, { label: 'Peer listeners', value: 19 },
  ],
  feedback: { helpful: 78, recommend: 71, responses: 412,
    quotes: ['"Ghar Talk helped me plan what to say to my dad."', '"I like that it doesn\'t make me feel bad for skipping days."', '"Booking a counsellor was less scary through the app."'] },
};

/* Safety response templates. Drafts that must be reviewed by a clinician before production. */
MG.data.safetyTemplates = [
  { id: 'crisis', context: 'Language suggesting suicide or self-harm', status: 'Draft · needs clinician review',
    text: 'I\'m really glad you told me. You deserve support from a real person right now. I\'m an app and can\'t keep you safe the way a person can. Please reach out now. It\'s free and confidential.' },
  { id: 'danger', context: 'Language suggesting someone is hurting the user', status: 'Draft · needs clinician review',
    text: 'What you\'re describing sounds serious, and it\'s not your fault. If you\'re in danger right now, please call 112. You can also talk to someone confidentially.' },
  { id: 'high-distress', context: 'Very low mood with very high stress, without crisis language', status: 'Draft · needs clinician review',
    text: 'It sounds like today is really heavy. Would talking to a real person help? If things feel unsafe at any point, these people are available.' },
  { id: 'medical', context: 'Questions about medication or diagnosis', status: 'Draft · needs clinician review',
    text: 'That\'s an important question, and it needs a doctor or psychiatrist. I can\'t give medical advice, but I can help you prepare what to ask.' },
];

/* Lexicons used by the rule-based engines */
MG.data.lexicon = {
  emotions: {
    stressed: /(stress|pressure|tension|overwhelm|bahut kaam|load)/i,
    anxious: /(anxious|anxiety|nervous|ghabra|darr|scared|panic|worried|worry|fikar)/i,
    sad: /(sad|udaas|low|cry|ro rahi|ro raha|rona|dukh|hurt|empty|khaali)/i,
    angry: /(angry|gussa|frustrat|irritat|annoyed|pissed)/i,
    lonely: /(lonely|alone|akela|akeli|no one|koi nahi|isolated)/i,
    tired: /(tired|thak|exhaust|drained|burnt out|burnout|neend|sleepy)/i,
    confused: /(confus|pata nahi|don't know|samajh nahi|lost|stuck)/i,
    guilty: /(guilt|my fault|meri galti|ashamed|sharam)/i,
    hopeful: /(hope|better|accha lag|relieved|okay now|calm)/i,
  },
  topics: {
    exams: /(exam|padhai|study|marks|result|test|jee|neet|cuet|board|sem|assignment|backlog|grade)/i,
    family: /(mummy|mumma|maa|papa|parents|ghar|family|mom|dad|bhai|didi|relatives|rishtedaar)/i,
    friends: /(friend|dost|group|bestie|yaar)/i,
    relationship: /(boyfriend|girlfriend|bf|gf|partner|breakup|crush|relationship)/i,
    career: /(career|placement|job|internship|interview|branch|engineering|future)/i,
    sleep: /(sleep|neend|insomnia|raat|night|3 ?am|2 ?am)/i,
    roommate: /(roommate|room ?mate|hostel|pg|flatmate)/i,
    money: /(money|paise|fees|loan|rent)/i,
    body: /(weight|body|fat|looks|skin|appearance)/i,
  },
  control: /(\bi can\b|\bi could\b|\bi will\b|\bi'll\b|kar sakt|karungi|karunga|try kar|plan|start|ask|talk to|baat kar)/i,
  worry: /(worried|scared|afraid|darr|what if|kya hoga|tension|stress|fear|anxious)/i,
};
