/* Kleine Boote (Jetski, Tender, Beiboot): Lotse durch schmale Kanäle und eigene Karte.
   x = -Ost, z = Nord (wie im übrigen Spiel). Eingehängt in index-*.js über Qe.klein und UC(). */
const klemme = (a, b, v) => Math.min(b, Math.max(a, v));
const winkel = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const VOLL = 60;                       /* Uferabstand in Zellen, darüber zählt alles als offen */

class BootNetz {
  constructor(karte, halb, anker) {
    const { breite: B, hoehe: H, aufloesung: A, ostMin, nordMax } = karte.meta;
    Object.assign(this, { B, H, A, ostMin, nordMax });
    const n = B * H, d = this.d = new Uint8Array(n);        /* Abstand in Viertelzellen */
    const max = VOLL * 4;
    for (let r = 0, i = 0; r < H; r++) {
      const z = nordMax - (r + 0.5) * A;
      for (let c = 0; c < B; c++, i++) d[i] = karte.istWasser(-(ostMin + (c + 0.5) * A), z) ? max : 0;
    }
    if (anker) {                                            /* die ankernde Seawolf ist ein Hindernis */
      const co = Math.cos(anker.kurs), si = -Math.sin(anker.kurs), m = this.zelle(anker.x, anker.z), w = Math.ceil(25 / A);
      for (let r = m.r - w; r <= m.r + w; r++) for (let c = m.c - w; c <= m.c + w; c++) {
        if (c < 0 || r < 0 || c >= B || r >= H) continue;
        const p = this.ort(r * B + c), x = p.x - anker.x, z = p.z - anker.z;
        if (Math.abs(x * co + z * si) < 22.4 && Math.abs(-x * si + z * co) < 8.5) d[r * B + c] = 0;
      }
    }
    for (let r = 0, i = 0; r < H; r++) for (let c = 0; c < B; c++, i++) {
      let v = d[i]; if (!v) continue;
      if (c && d[i - 1] + 4 < v) v = d[i - 1] + 4;
      if (r) { if (d[i - B] + 4 < v) v = d[i - B] + 4; if (c && d[i - B - 1] + 6 < v) v = d[i - B - 1] + 6; if (c < B - 1 && d[i - B + 1] + 6 < v) v = d[i - B + 1] + 6; }
      d[i] = v;
    }
    for (let r = H - 1, i = n - 1; r >= 0; r--) for (let c = B - 1; c >= 0; c--, i--) {
      let v = d[i]; if (!v) continue;
      if (c < B - 1 && d[i + 1] + 4 < v) v = d[i + 1] + 4;
      if (r < H - 1) { if (d[i + B] + 4 < v) v = d[i + B] + 4; if (c < B - 1 && d[i + B + 1] + 6 < v) v = d[i + B + 1] + 6; if (c && d[i + B - 1] + 6 < v) v = d[i + B - 1] + 6; }
      d[i] = v;
    }
    this.min = Math.max(5, Math.ceil(((halb + (halb > 1.5 ? 1 : 0.35)) / A + 0.5) * 4));
    this.erreicht = null;
  }
  zelle(x, z) { return { c: Math.floor((-x - this.ostMin) / this.A), r: Math.floor((this.nordMax - z) / this.A) }; }
  ort(i) { return { x: -(this.ostMin + (i % this.B + 0.5) * this.A), z: this.nordMax - (Math.floor(i / this.B) + 0.5) * this.A }; }
  ufer(x, z) {                                              /* Meter bis zum Ufer */
    const { c, r } = this.zelle(x, z);
    return c < 0 || r < 0 || c >= this.B || r >= this.H ? 0 : Math.max(0, (this.d[r * this.B + c] / 4 - 0.5) * this.A);
  }
  naechste(x, z, weit, gut) {
    const { c, r } = this.zelle(x, z), max = Math.ceil(weit / this.A);
    let best = -1, b2 = Infinity;
    for (let k = 0; k <= max && k * k <= b2; k++) for (let o = -k; o <= k; o++) for (const [cc, rr] of [[c + o, r - k], [c + o, r + k], [c - k, r + o], [c + k, r + o]]) {
      if (cc < 0 || rr < 0 || cc >= this.B || rr >= this.H) continue;
      const i = rr * this.B + cc, q = (cc - c) ** 2 + (rr - r) ** 2;
      if (q < b2 && gut(i)) { b2 = q; best = i; }
    }
    return best;
  }
  /* alles Wasser, das man von hier aus erreicht */
  fluten(start) {
    const { B, H, d, min } = this, e = new Uint8Array(B * H);
    let rand = new Int32Array(1 << 16), n = 1;
    rand[0] = start; e[start] = 1;
    while (n) {
      const i = rand[--n], c = i % B;
      if (n + 4 > rand.length) { const g = new Int32Array(rand.length * 2); g.set(rand); rand = g; }
      if (c && !e[i - 1] && d[i - 1] >= min) { e[i - 1] = 1; rand[n++] = i - 1; }
      if (c < B - 1 && !e[i + 1] && d[i + 1] >= min) { e[i + 1] = 1; rand[n++] = i + 1; }
      if (i >= B && !e[i - B] && d[i - B] >= min) { e[i - B] = 1; rand[n++] = i - B; }
      if (i < B * (H - 1) && !e[i + B] && d[i + B] >= min) { e[i + B] = 1; rand[n++] = i + B; }
    }
    this.erreicht = e;
  }
  /* befahrbares Wasser samt Uferstreifen, für die Karte */
  befahrbar(von) {
    const { B, d, min } = this, s = this.naechste(von.x, von.z, 40, (i) => d[i] >= min);
    if (s < 0) return null;
    if (!this.erreicht || !this.erreicht[s]) this.fluten(s);
    if (this.breitVon === this.erreicht) return this.breit;
    let e = this.erreicht; this.breitVon = e;
    for (let k = 0; k < 2; k++) { const a = e.slice(); for (let i = B; i < a.length - B; i++) if (!a[i] && d[i] && (e[i - 1] || e[i + 1] || e[i - B] || e[i + B])) a[i] = 1; e = a; }
    return this.breit = e;
  }
  suche(von, nach, weit = 60) {
    const { B, H, d, min, A } = this;
    const s = this.naechste(von.x, von.z, 40, (i) => d[i] >= min);
    if (s < 0) return null;
    if (!this.erreicht || !this.erreicht[s]) this.fluten(s);
    const t = this.naechste(nach.x, nach.z, weit, (i) => this.erreicht[i] === 1);
    if (t < 0) return null;
    /* A* von s nach t; Kosten nur in den besuchten Kacheln anlegen, das spart Speicher auf dem Handy */
    const KB = (B >> 6) + 1, g = new Array(KB * ((H >> 6) + 1)), tc = t % B, tr = Math.floor(t / B);
    const holen = (k) => g[k] = { g: new Float32Array(4096).fill(Infinity), v: new Int8Array(4096).fill(-1), zu: new Uint8Array(4096) };
    const h = (c, r) => { const a = Math.abs(c - tc), b = Math.abs(r - tr); return (Math.max(a, b) + 0.4142 * Math.min(a, b)) * 1.25; };
    let hk = new Float32Array(1 << 14), hi = new Int32Array(1 << 14), n = 0;
    const rein = (k, i) => {
      if (n === hk.length) { const a = new Float32Array(n * 2), b = new Int32Array(n * 2); a.set(hk); b.set(hi); hk = a; hi = b; }
      let p = n++; for (; p > 0;) { const q = (p - 1) >> 1; if (hk[q] <= k) break; hk[p] = hk[q]; hi[p] = hi[q]; p = q; } hk[p] = k; hi[p] = i;
    };
    const raus = () => {
      const o = hi[0], k = hk[--n], i = hi[n]; let p = 0;
      for (;;) { let q = 2 * p + 1; if (q >= n) break; if (q + 1 < n && hk[q + 1] < hk[q]) q++; if (hk[q] >= k) break; hk[p] = hk[q]; hi[p] = hi[q]; p = q; }
      hk[p] = k; hi[p] = i; return o;
    };
    const R = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    { const c = s % B, r = (s - c) / B; holen((r >> 6) * KB + (c >> 6)).g[(r & 63) << 6 | c & 63] = 0; } rein(0, s);
    while (n) {
      const i = raus(); if (i === t) break;
      const c = i % B, r = (i - c) / B, K = g[(r >> 6) * KB + (c >> 6)], ii = (r & 63) << 6 | c & 63; if (K.zu[ii]) continue; K.zu[ii] = 1;
      const gi = K.g[ii];
      for (let k = 0; k < 8; k++) {
        const cc = c + R[k][0], rr = r + R[k][1];
        if (cc < 0 || rr < 0 || cc >= B || rr >= H) continue;
        const j = rr * B + cc, w = d[j]; if (w < min) continue;
        if (k > 3 && (d[r * B + cc] < min || d[rr * B + c] < min)) continue;
        const jk = (rr >> 6) * KB + (cc >> 6), J = g[jk] || holen(jk), jj = (rr & 63) << 6 | cc & 63; if (J.zu[jj]) continue;
        const neu = gi + (k > 3 ? 1.4142 : 1) * (1 + (w < 16 ? 0.06 * (16 - w) : 0));
        if (neu < J.g[jj]) { J.g[jj] = neu; J.v[jj] = k; rein(neu + h(cc, rr), j); }
      }
    }
    const z = [t];
    for (let i = t; i !== s;) { const c = i % B, r = (i - c) / B, k = g[(r >> 6) * KB + (c >> 6)].v[(r & 63) << 6 | c & 63]; if (k < 0) return null; i -= R[k][0] + R[k][1] * B; z.push(i); }
    return this.glatt(z.reverse());
  }
  sieht(p, q) { const a = this.zelle(p.x, p.z), b = this.zelle(q.x, q.z); return this.frei(a.r * this.B + a.c, b.r * this.B + b.c, 4); }
  frei(a, b, not) {
    const { B, d } = this, ac = a % B, ar = Math.floor(a / B), dc = b % B - ac, dr = Math.floor(b / B) - ar, n = Math.max(1, Math.ceil(Math.hypot(dc, dr) * 2));
    for (let k = 0; k <= n; k++) if (d[Math.round(ar + dr * k / n) * B + Math.round(ac + dc * k / n)] < not) return false;
    return true;
  }
  glatt(z) {
    const { d, min, A } = this, eck = [z[0]];
    for (let a = 0; a < z.length - 1;) {
      let l = a + 1, eng = Math.min(d[z[a]], d[z[l]]);
      for (let k = a + 2; k < Math.min(z.length, a + 160); k++) {
        eng = Math.min(eng, d[z[k]]);
        if (!this.frei(z[a], z[k], Math.max(min, Math.min(24, eng - 2)))) { if (k > l + 12) break; continue; }
        l = k;
      }
      eck.push(z[l]); a = l;
    }
    const w = eck.map((i) => this.ort(i)), aus = [w[0]];
    for (let k = 1; k < w.length; k++) {
      const p = w[k - 1], q = w[k], n = Math.max(1, Math.round(Math.hypot(q.x - p.x, q.z - p.z) / 4));
      for (let j = 1; j <= n; j++) aus.push({ x: p.x + (q.x - p.x) * j / n, z: p.z + (q.z - p.z) * j / n });
    }
    return aus;
  }
}

const netze = new Map();
/* Lotse: übernimmt fahreZu und update des Autopiloten, solange man im kleinen Boot sitzt */
export class BootLotse {
  constructor(karte, art, boot, anker, andocken) { Object.assign(this, { karte, art, boot, anker, andocken, fest: 0, zurueck: 0 }); }
  get netz() {
    if (this._netz) return this._netz;
    const a = this.anker, halb = Math.max(...this.boot.umriss.map((p) => Math.abs(p[1])));
    const k = `${this.art}:${a.x.toFixed(1)}:${a.z.toFixed(1)}:${a.kurs.toFixed(3)}`;
    if (!netze.has(k)) { netze.clear(); netze.set(k, new BootNetz(this.karte, halb, a)); }
    return this._netz = netze.get(k);
  }
  ring() { const a = this.anker; return { x: a.x - Math.cos(a.kurs) * 27.5, z: a.z + Math.sin(a.kurs) * 27.5 }; }
  fahreZu(q, ziel, weit) {
    const p = q.fahrt.pos, w = this.netz.suche(p, Array.isArray(ziel) ? ziel[ziel.length - 1] : ziel, weit);
    if (!w) return false;
    const h = this.ring(); this.heim = !Array.isArray(ziel) && Math.hypot(ziel.x - h.x, ziel.z - h.z) < 1;
    q.pfad = w; q.i = 0; q.ziel = w[w.length - 1]; q.aktiv = true; this.fest = this.zurueck = this.weit = 0; this.ecke = null;
    return true;
  }
  update(q, e = 1 / 30) {
    if (!q.aktiv || !q.pfad) return;
    const t = q.fahrt, n = t.pos, P = q.pfad, v = Math.abs(t.v);
    if (this.zurueck > 0) {                                 /* festgefahren: vom Ufer abstoßen und auf den Weg drehen */
      this.zurueck -= e; t.gas = t.ruder = t.v = t.drehrate = 0;
      let k = q.i; const m = P[q.i]; while (k < P.length - 1 && Math.hypot(P[k].x - m.x, P[k].z - m.z) < 7 && this.netz.sieht(m, P[k + 1])) k++;
      const dx = m.x - n.x, dz = m.z - n.z, w = Math.hypot(dx, dz), g = Math.min(1, 1.6 * e / Math.max(w, 1e-6));
      n.x += dx * g; n.z += dz * g;
      const f = k > q.i ? winkel(Math.atan2(-(P[k].z - m.z), P[k].x - m.x) - t.kurs) : 0;
      t.kurs += klemme(-1.1 * e, 1.1 * e, f);
      if (w < 0.1 && Math.abs(f) < (this.weit > 0 ? 0.6 : 0.05)) { if (this.weit > 0 && q.i < P.length - 1) { q.i++; this.weit -= 4; this.zurueck = 8; } else this.zurueck = 0; }
      return;
    }
    this.fest = v < 0.4 && t.gas > 0.03 ? this.fest + e : Math.max(0, this.fest - e);
    if (this.fest > 1.3) {                                   /* zweimal an derselben Ecke: langsam am Weg entlang hindurch */
      const o = this.ecke, wieder = o && Math.hypot(o.x - n.x, o.z - n.z) < 20;
      this.weit = wieder ? 20 : 0; this.ecke = { x: n.x, z: n.z }; this.fest = 0; this.zurueck = 8;
    }
    let nah = Infinity;
    for (let k = q.i; k < Math.min(P.length, q.i + 14); k++) { const w = Math.hypot(P[k].x - n.x, P[k].z - n.z); if (w < nah && (k === q.i || this.netz.sieht(n, P[k]))) { nah = w; q.i = k; } }
    const rest = Math.hypot(q.ziel.x - n.x, q.ziel.z - n.z), noch = rest + (P.length - 1 - q.i > 8 ? 30 : 0);
    if (noch < 4) {
      q.aktiv = false; t.gas = 0; t.ruder = 0;
      const h = this.ring();
      if (this.heim && this.andocken && Math.hypot(h.x - n.x, h.z - n.z) < 20) { n.x = h.x; n.z = h.z; this.andocken(); }
      return;
    }
    const ufer = this.netz.ufer(n.x, n.z), vor = Math.min(klemme(5, 24, 4 + v * 0.9), Math.max(5, ufer * 2.2));
    let l = q.i; while (l < P.length - 1 && Math.hypot(P[l].x - n.x, P[l].z - n.z) < vor && this.netz.sieht(n, P[l + 1])) l++;
    const soll = Math.atan2(-(P[l].z - n.z), P[l].x - n.x), f = winkel(soll - t.kurs);
    t.ruder = klemme(-1, 1, -f * 2.4 + t.drehrate * 0.3);
    /* Tempo: im Kanal gemächlich, draußen zügig, vor Kurven und am Ziel rechtzeitig langsamer */
    const b = (t.flinkWerte || t).bremse * 0.7;
    let tempo = Math.min(t.vmax * 0.85, 2.6 + ufer * 0.55), s = 0, alt = null;
    for (let k = q.i; k < P.length - 1 && s < 70; k++) {
      const w = Math.atan2(-(P[k + 1].z - P[k].z), P[k + 1].x - P[k].x);
      if (alt !== null) { const a = Math.abs(winkel(w - alt)); if (a > 0.12) tempo = Math.min(tempo, Math.sqrt(Math.max(1.8, 9 * (1 - a / 1.1)) ** 2 + 2 * b * s)); }
      const u = this.netz.ufer(P[k].x, P[k].z); tempo = Math.min(tempo, Math.sqrt((2.6 + u * 0.55) ** 2 + 2 * b * s));
      s += Math.hypot(P[k + 1].x - P[k].x, P[k + 1].z - P[k].z); alt = w;
    }
    if (noch < 90) tempo = Math.min(tempo, Math.max(0.9, Math.sqrt(1.4 * b * Math.max(0, noch - 3))));
    const af = Math.abs(f); if (af > 0.35) tempo = Math.min(tempo, Math.max(1.3, 6 * (1 - af / 1.3)));
    t.gas = klemme(0, 1, tempo / t.vmax);
  }
}

const STIL = `#seekarte.boot .flaeche{touch-action:none;cursor:pointer}#seekarte.boot .punkte{pointer-events:none}
#seekarte.boot .punkt{padding:0;left:0;top:0;pointer-events:none}#seekarte.boot .punkt i{width:7px;height:7px}
#seekarte.boot .yacht{left:0;top:0}#seekarte.boot .anker{position:absolute;left:0;top:0;pointer-events:none}
#seekarte.boot .anker b{position:absolute;left:-5px;top:-14px;width:10px;height:28px;border-radius:5px 5px 2px 2px;background:var(--champ);box-shadow:0 1px 4px #000c}
#seekarte.boot .anker span{position:absolute;left:14px;top:-5px;font:500 10px/1 var(--mono);letter-spacing:.16em;color:var(--champ);text-shadow:0 1px 3px #000,0 0 8px #000}
#seekarte.boot header .rat{margin-top:7px;font:500 10px/1.45 var(--mono);letter-spacing:.06em;color:var(--tinte)}
#seekarte.boot .lupe{position:absolute;z-index:2;right:max(10px,env(safe-area-inset-right));top:50%;transform:translateY(-50%);display:grid;gap:8px}
#seekarte.boot .lupe button{width:46px;height:46px;font:400 24px/1 var(--mono);color:var(--champ);background:#05090eb3;border:1px solid #e4d4ae59;border-radius:50%;cursor:pointer;touch-action:manipulation}`;
const LAND = [126, 114, 92], TIEF = [11, 26, 38], SCHMAL = [96, 93, 82];
const DEM = { jetski: 'dem Jetski', tender: 'dem Tender', beiboot: 'dem Beiboot' };

export function bootKarte({ karte, ort, pilot, art, los, lage }) {
  if (document.getElementById('seekarte')) return;
  if (!document.getElementById('bootkarte-stil')) { const s = document.createElement('style'); s.id = 'bootkarte-stil'; s.textContent = STIL; document.head.append(s); }
  const M = karte.meta, lotse = pilot.klein, el = document.createElement('div');
  el.id = 'seekarte'; el.className = 'boot'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Karte für das kleine Boot');
  el.innerHTML = `<div class="flaeche"><canvas aria-hidden="true"></canvas><div class="punkte"></div></div>
    <header><div class="zeile"></div><h2></h2><p class="rat">Tippe auf einen dunklen Kanal.</p>${M.quelle ? '<div class="zeile quelle">© OpenStreetMap</div>' : ''}</header>
    <div class="lupe"><button type="button" data-l="0.6" aria-label="Näher">+</button><button type="button" data-l="1.65" aria-label="Weiter weg">−</button></div>
    <nav><button type="button" data-a="yacht">ZUR SEAWOLF</button><button type="button" data-a="zu">ZURÜCK</button></nav>`;
  el.querySelector('.zeile').textContent = `BOOTSKARTE · ${ort.name.toUpperCase()}`;
  el.querySelector('h2').textContent = `Wohin mit ${DEM[art] || 'dem Boot'}?`;
  document.body.append(el);
  const flaeche = el.querySelector('.flaeche'), canvas = el.querySelector('canvas'), punkte = el.querySelector('.punkte'), rat = el.querySelector('.rat');
  const u = canvas.getContext('2d', { willReadFrequently: true });
  let b = 0, h = 0, offen = true, wartet = 0, schnell = false, fertig = 0, gewaehlt = false;
  const start = lage(), sicht = { o: -start.x, n: start.z, m: 1 };           /* m = Meter je Bildpunkt */
  const setze = (e, x, z) => { e.style.transform = `translate(${((-x - sicht.o) / sicht.m + b / 2).toFixed(1)}px,${((sicht.n - z) / sicht.m + h / 2).toFixed(1)}px)`; };
  const orte = (ort.sprungpunkte || []).map((p) => { const e = document.createElement('div'); e.className = `punkt ${p.etikett || 'rechts'}`; e.innerHTML = '<i></i><span></span>'; e.lastChild.textContent = p.kurz || p.name; punkte.append(e); return { p, e }; });
  const anker = document.createElement('div'); anker.className = 'anker'; anker.innerHTML = '<b></b><span>SEAWOLF</span>'; punkte.append(anker);
  const boot = document.createElement('div'); boot.className = 'yacht'; boot.innerHTML = '<svg viewBox="-10 -10 20 20" aria-hidden="true"><path d="M0 -8 L5 6 L0 3 L-5 6 Z"/></svg>'; punkte.append(boot);
  const nord = (k) => Math.atan2(-Math.cos(k), -Math.sin(k)) * 180 / Math.PI;
  anker.firstChild.style.transform = `rotate(${nord(lotse.anker.kurs)}deg)`;
  const bootHin = () => { const l = lage(); setze(boot, l.x, l.z); boot.style.transform += ' translate(-50%,-50%)'; boot.firstChild.style.transform = `rotate(${nord(l.kurs)}deg)`; };
  const grenzen = () => {
    const w = M.breite * M.aufloesung, t = M.hoehe * M.aufloesung;
    sicht.m = klemme(0.25, Math.max(1, Math.min(w / b, t / h)), sicht.m);
    sicht.o = klemme(M.ostMin, M.ostMin + w, sicht.o); sicht.n = klemme(M.nordMax - t, M.nordMax, sicht.n);
  };
  function male() {
    wartet = 0; if (!offen || !b) return;
    grenzen();
    const dpr = schnell ? 1 : Math.min(2, devicePixelRatio || 1), W = Math.round(b * dpr), H = Math.round(h * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const k = sicht.m / M.aufloesung, l = (sicht.o - M.ostMin) / M.aufloesung - b / 2 * k, o = (M.nordMax - sicht.n) / M.aufloesung - h / 2 * k;
    u.setTransform(1, 0, 0, 1, 0, 0); u.fillStyle = '#fff'; u.fillRect(0, 0, W, H);
    u.imageSmoothingEnabled = true; u.imageSmoothingQuality = schnell ? 'low' : 'high';
    /* Ausschnitt auf die Karte begrenzen: Safari zeichnet sonst nichts, wenn die Quelle übersteht */
    const x0 = Math.max(0, l), y0 = Math.max(0, o), x1 = Math.min(M.breite, l + b * k), y1 = Math.min(M.hoehe, o + h * k);
    if (x1 > x0 && y1 > y0) u.drawImage(karte.canvas, x0, y0, x1 - x0, y1 - y0, (x0 - l) / k * dpr, (y0 - o) / k * dpr, (x1 - x0) / k * dpr, (y1 - y0) / k * dpr);
    const bild = u.getImageData(0, 0, W, H), d = bild.data;
    const frei = lotse.netz.befahrbar(start), B = M.breite;
    for (let y = 0, i = 0; y < H; y++) { const rr = Math.floor(o + y / dpr * k), drin = frei && rr >= 0 && rr < M.hoehe; for (let x = 0; x < W; x++, i += 4) { const cc = Math.floor(l + x / dpr * k), MEER = drin && cc >= 0 && cc < B && d[i] > 20 && !frei[rr * B + cc] && !(cc + 1 < B && frei[rr * B + cc + 1]) ? SCHMAL : TIEF; const w = Math.min(1, d[i] / 150); d[i] = LAND[0] + (MEER[0] - LAND[0]) * w; d[i + 1] = LAND[1] + (MEER[1] - LAND[1]) * w; d[i + 2] = LAND[2] + (MEER[2] - LAND[2]) * w; d[i + 3] = 255; } }
    u.putImageData(bild, 0, 0);
    if (pilot.aktiv && pilot.pfad) {
      u.setTransform(dpr, 0, 0, dpr, 0, 0); u.lineJoin = u.lineCap = 'round';
      const X = (p) => [(-p.x - sicht.o) / sicht.m + b / 2, (sicht.n - p.z) / sicht.m + h / 2], P = pilot.pfad;
      u.beginPath(); for (let i = pilot.i; i < P.length; i++) u.lineTo(...X(P[i]));
      u.strokeStyle = '#0b1a26'; u.lineWidth = 6; u.stroke(); u.strokeStyle = '#ffe9b0'; u.lineWidth = 2.5; u.stroke();
      u.beginPath(); u.arc(...X(pilot.ziel), 7, 0, 7); u.lineWidth = 2; u.stroke();
    }
    for (const { p, e } of orte) setze(e, p.x, p.z), e.style.transform += ' translate(-50%,-50%)';
    setze(anker, lotse.anker.x, lotse.anker.z); bootHin();
  }
  const neu = () => { wartet ||= requestAnimationFrame(male); };
  const bewegt = () => { schnell = true; neu(); clearTimeout(fertig); fertig = setTimeout(() => { schnell = false; neu(); }, 140); };
  const zoome = (f, x = b / 2, y = h / 2) => {
    const alt = sicht.m, o = sicht.o + (x - b / 2) * alt, n = sicht.n - (y - h / 2) * alt;
    sicht.m *= f; grenzen(); sicht.o = o - (x - b / 2) * sicht.m; sicht.n = n + (y - h / 2) * sicht.m; bewegt();
  };
  const messen = () => { const w = flaeche.clientWidth, t = flaeche.clientHeight; if (!w || !t || (w === b && t === h)) return; if (!b) sicht.m = 900 / Math.min(w, t) ; b = w; h = t; male(); };
  const taste = (e) => { if (e.key === 'Escape') zu(); };
  const beob = new ResizeObserver(messen);
  function zu() { if (!offen) return; offen = false; beob.disconnect(); clearInterval(uhr); clearTimeout(fertig); document.removeEventListener('keydown', taste); el.classList.remove('an'); setTimeout(() => el.remove(), 450); }
  function fahre(ziel, weit) {
    if (gewaehlt) return;
    rat.textContent = 'Suche den Weg …';
    setTimeout(() => {
      if (!offen) return;
      const r = los(ziel, weit);
      if (r !== true) { rat.textContent = r; return; }
      gewaehlt = true;
      let w = 0; const P = pilot.pfad; for (let i = 1; i < P.length; i++) w += Math.hypot(P[i].x - P[i - 1].x, P[i].z - P[i - 1].z);
      rat.textContent = `Kurs liegt an · ${w < 1000 ? `${Math.max(10, Math.round(w / 10) * 10)} m` : `${(w / 1000).toFixed(1).replace('.', ',')} km`}`;
      male(); setTimeout(zu, 1100);
    }, 30);
  }
  const finger = new Map(); let zog = false;
  flaeche.addEventListener('pointerdown', (e) => { if (!finger.size) zog = false; else zog = true; finger.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }); try { flaeche.setPointerCapture(e.pointerId); } catch {} });
  flaeche.addEventListener('pointermove', (e) => {
    const p = finger.get(e.pointerId); if (!p) return;
    const vorher = [...finger.values()].map((q) => ({ ...q }));
    p.x = e.clientX; p.y = e.clientY;
    if (Math.hypot(p.x - p.x0, p.y - p.y0) > 9) zog = true;
    if (!zog) return;
    const jetzt = [...finger.values()], m = (l) => [l.reduce((s, q) => s + q.x, 0) / l.length, l.reduce((s, q) => s + q.y, 0) / l.length], [ax, ay] = m(vorher), [nx, ny] = m(jetzt);
    sicht.o -= (nx - ax) * sicht.m; sicht.n += (ny - ay) * sicht.m;
    if (jetzt.length > 1) { const w = (l) => Math.hypot(l[0].x - l[1].x, l[0].y - l[1].y), v = w(vorher), n = w(jetzt); if (v > 0 && n > 0) zoome(v / n, nx, ny); }
    bewegt();
  });
  const hoch = (e) => {
    if (!finger.delete(e.pointerId) || zog || finger.size || e.type !== 'pointerup') return;
    fahre({ x: -(sicht.o + (e.clientX - b / 2) * sicht.m), z: sicht.n - (e.clientY - h / 2) * sicht.m }, Math.max(15, 34 * sicht.m));
  };
  flaeche.addEventListener('pointerup', hoch); flaeche.addEventListener('pointercancel', hoch);
  flaeche.addEventListener('wheel', (e) => { e.preventDefault(); zoome(Math.exp(klemme(-60, 60, e.deltaY) * 0.006), e.clientX, e.clientY); }, { passive: false });
  el.addEventListener('click', (e) => { const k = e.target.closest('button'); if (!k) return; if (k.dataset.l) zoome(+k.dataset.l); else if (k.dataset.a === 'zu') zu(); else if (k.dataset.a === 'yacht') fahre(lotse.ring(), 30); });
  document.addEventListener('keydown', taste);
  const uhr = setInterval(bootHin, 200);
  requestAnimationFrame(() => { messen(); beob.observe(flaeche); el.classList.add('an'); });
}
