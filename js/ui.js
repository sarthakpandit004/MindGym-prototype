/* Shared UI helpers: icons, escaping, sheets, toasts, charts */
window.MG = window.MG || {};

MG.icons = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  lifebuoy: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/>',
  eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',
  sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  right: '<polyline points="9 18 15 12 9 6"/>',
  left: '<polyline points="15 18 9 12 15 6"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
  campus: '<path d="M2 10l10-6 10 6-10 6z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  wind: '<path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
};

MG.icon = (name, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${MG.icons[name] || ''}</svg>`;

MG.face = (v) => {
  const mouths = {
    1: 'M8 16.5c1.2-1.6 2.5-2.2 4-2.2s2.8.6 4 2.2',
    2: 'M8.5 16c1-.8 2.2-1.1 3.5-1.1s2.5.3 3.5 1.1',
    3: 'M8.5 15.5h7',
    4: 'M8.5 14.5c1 1 2.2 1.5 3.5 1.5s2.5-.5 3.5-1.5',
    5: 'M8 14c1.2 1.8 2.5 2.6 4 2.6s2.8-.8 4-2.6',
  };
  return `<svg class="face" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/><path d="${mouths[v]}"/></svg>`;
};

MG.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

MG.toast = (msg) => {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), 2200);
};

MG.sheet = {
  open(html, { label = 'Dialog', onClose } = {}) {
    MG.sheet.close(true);
    const back = document.createElement('div');
    back.className = 'sheet-back';
    back.id = 'sheet-back';
    back.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${MG.esc(label)}"><div class="grab"></div>${html}</div>`;
    back.addEventListener('click', (e) => { if (e.target === back) MG.sheet.close(); });
    back._onClose = onClose;
    MG.sheet._prevFocus = document.activeElement;
    document.body.appendChild(back);
    const f = back.querySelector('button, a, input, textarea, select');
    if (f) f.focus({ preventScroll: true });
    return back.querySelector('.sheet');
  },
  close(silent) {
    const b = document.getElementById('sheet-back');
    if (!b) return;
    if (!silent && b._onClose) b._onClose();
    b.remove();
    if (MG.sheet._prevFocus && document.contains(MG.sheet._prevFocus)) MG.sheet._prevFocus.focus({ preventScroll: true });
  },
  el() { return document.querySelector('#sheet-back .sheet'); },
};
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') MG.sheet.close(); });

MG.copy = async (text) => {
  try { await navigator.clipboard.writeText(text); MG.toast('Copied'); }
  catch { MG.toast('Copy not available here. Select and copy manually.'); }
};

/* Dates */
MG.date = {
  key(d = new Date()) { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; },
  addDays(n, from = new Date()) { const d = new Date(from); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; },
  daysUntil(key) { const a = new Date(); a.setHours(0, 0, 0, 0); const b = new Date(key + 'T00:00:00'); return Math.round((b - a) / 864e5); },
  fmt(key, opts = { day: 'numeric', month: 'short' }) { return new Date(key + 'T00:00:00').toLocaleDateString('en-IN', opts); },
  weekday(key) { return new Date(key + 'T00:00:00').getDay(); },
  WD: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
};

/* Charts (inline SVG, no dependencies) */
MG.chart = {
  line({ series, labels, max = 5, min = 1, height = 150, markers = [], step: gstep = 1 }) {
    const W = 320, H = height, pl = 22, pr = 8, pt = 10, pb = 22;
    const n = labels.length;
    const x = (i) => pl + (n <= 1 ? 0 : (i * (W - pl - pr)) / (n - 1));
    const y = (v) => pt + (1 - (v - min) / (max - min)) * (H - pt - pb);
    let out = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart">`;
    for (let v = min; v <= max; v += gstep) out += `<line class="grid" x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}"/><text x="4" y="${y(v) + 3}">${v}</text>`;
    markers.forEach((m) => { if (m.i >= 0 && m.i < n) out += `<line x1="${x(m.i)}" x2="${x(m.i)}" y1="${pt}" y2="${H - pb}" stroke="var(--amber)" stroke-dasharray="3 3"/><text x="${Math.min(x(m.i) + 3, W - 60)}" y="${pt + 8}" style="fill:var(--amber)">${MG.esc(m.label)}</text>`; });
    series.forEach((s) => {
      let d = '', started = false;
      s.data.forEach((v, i) => { if (v == null) { started = false; return; } d += `${started ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)} `; started = true; });
      out += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"${s.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
      s.data.forEach((v, i) => { if (v != null) out += `<circle cx="${x(i)}" cy="${y(v)}" r="2.6" fill="${s.color}"><title>${MG.esc(labels[i])}: ${v}</title></circle>`; });
    });
    const step = Math.ceil(n / 7);
    labels.forEach((l, i) => { if (i % step === 0 || i === n - 1) out += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${MG.esc(l)}</text>`; });
    return out + '</svg>';
  },
  bars({ values, labels, max, height = 130, color = 'var(--accent)', fmt = (v) => v }) {
    const W = 320, H = height, pb = 20, pt = 14;
    const n = values.length, gap = 8;
    const bw = (W - gap * (n + 1)) / n;
    const m = max || Math.max(1, ...values.filter((v) => v != null));
    let out = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart">`;
    values.forEach((v, i) => {
      const bx = gap + i * (bw + gap);
      const bh = v == null ? 0 : ((H - pb - pt) * v) / m;
      out += `<rect x="${bx}" y="${H - pb - bh}" width="${bw}" height="${Math.max(bh, v == null ? 0 : 2)}" rx="5" fill="${v == null ? 'var(--line)' : color}"><title>${MG.esc(labels[i])}: ${v == null ? 'no data' : fmt(v)}</title></rect>`;
      if (v != null) out += `<text x="${bx + bw / 2}" y="${H - pb - bh - 3}" text-anchor="middle">${fmt(v)}</text>`;
      out += `<text x="${bx + bw / 2}" y="${H - 5}" text-anchor="middle">${MG.esc(labels[i])}</text>`;
    });
    return out + '</svg>';
  },
  hbars(items, { max, fmt = (v) => v, color } = {}) {
    const m = max || Math.max(1, ...items.map((i) => i.value));
    return items.map((i) => `<div class="hbar"><span class="lbl">${MG.esc(i.label)}</span><span class="track"><div style="width:${(i.value / m) * 100}%;${color ? 'background:' + color : ''}"></div></span><span class="val">${fmt(i.value)}</span></div>`).join('');
  },
};
