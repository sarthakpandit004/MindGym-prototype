/* Safety layer. Runs before any response engine (scripted or AI).
   This is keyword and pattern matching only. It is NOT clinically validated and WILL miss
   some emergencies, which is why human support is reachable from every screen. */
window.MG = window.MG || {};

MG.safety = (() => {
  const layers = {
    crisis: [
      /\b(suicid\w*|kill (my ?self|myself)|end (my|it) (life|all)|want to die|wanna die|better off dead|no reason to live|don'?t want to (live|be alive|exist))\b/i,
      /\b(self[- ]?harm|cut(ting)? myself|hurt(ing)? myself|overdose)\b/i,
      /(marna chaht|mar jaun|mar jaana|mar jaungi|mar jaunga|jeena nahi|nahi jeena|zinda nahi rehna|khud ko (khatam|maar|nuksaan|hurt)|sab khatam kar d|khatam kar dun|khatam kar doon|apni jaan)/i,
      /(आत्महत्या|मरना चाहत|जीना नहीं|ख़ुद को (ख़त्म|खत्म|नुकसान)|खुद को (ख़त्म|खत्म|नुकसान)|मर जाऊ)/,
      /(sab ke liye better hoga agar main na|better if i (wasn'?t|weren'?t) here|disappear forever)/i,
    ],
    danger: [
      /\b(he|she|they|papa|dad|father|mom|partner|boyfriend|girlfriend|husband) (hits|beats|hit|beat|hurts|hurt|threatens|threatened) me\b/i,
      /(maarta hai|maarti hai|maarte hain|peet(ta|ti|te)|dhamki|abuse|molest|harass|touched me|forced me)/i,
      /\b(not safe at home|unsafe at home|ghar pe safe nahi)\b/i,
    ],
    medical: [
      /\b(medication|medicine|tablet|antidepressant|ssri|dose|prescription|diagnos\w*|do i have (depression|adhd|anxiety|bipolar))\b/i,
    ],
  };

  function check(text) {
    if (!text) return { level: 'none' };
    for (const level of ['crisis', 'danger', 'medical']) {
      if (layers[level].some((r) => r.test(text))) return { level, template: MG.data.safetyTemplates.find((t) => t.id === level) };
    }
    return { level: 'none' };
  }

  /* Second layer: self-reported check-in values, never inferred diagnoses. */
  function checkState(checkin) {
    if (checkin && checkin.mood === 1 && checkin.stress >= 5) return { level: 'high-distress', template: MG.data.safetyTemplates.find((t) => t.id === 'high-distress') };
    return { level: 'none' };
  }

  function resourcesHtml({ compact = false } = {}) {
    const list = compact ? MG.data.resources.filter((r) => ['telemanas', 'emergency', 'icall'].includes(r.id)) : MG.data.resources;
    return list.map((r) => `<a class="call-btn ${r.primary && r.id === 'telemanas' ? 'primary' : ''}" href="tel:${r.tel}">${MG.icon('phone')}<div><b>${MG.esc(r.name)}</b><span>${MG.esc(r.detail)}</span></div></a>`).join('');
  }

  function cardHtml(result) {
    const t = result.template;
    const showResources = result.level !== 'medical';
    return `<div class="safety-card" role="alert">
      <b>${MG.esc(t.text)}</b>
      ${showResources ? resourcesHtml({ compact: true }) : ''}
      <p class="small ink2 mt8">This message was triggered by simple keyword matching. It can be wrong in both directions, so if you need help, reach out even if this didn't appear.</p>
    </div>`;
  }

  return { check, checkState, cardHtml, resourcesHtml };
})();
