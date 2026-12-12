/* cuteschein – Eröffnungsvorhang aus Tannenzweigen (Pastell)
 *
 * window.buildCover(leftEl, rightEl) füllt die beiden Vorhang-Container
 * (je 64 vw breit, volle Höhe; die rechte Seite wird vom Aufrufer per scaleX(-1) gespiegelt).
 * Das nötige CSS landet genau einmal in <style id="cv-style">, die Symbole einmal in <svg id="cv-defs">.
 * Auf den Containern selbst werden keine transform-/transition-Werte gesetzt –
 * das Schwingen läuft über CSS-Animation auf den Kind-Gruppen (.cv-sw).
 *
 * Aufbau pro Seite:
 *   .cv-base  – deckende, sehr helle Minzfläche (zur Mitte hin transparent auslaufend,
 *               sodass die beiden Seiten in der Bildmitte weich ineinander übergehen)
 *   .cv-g     – hintere Ebene: hellere, kleine Zweige als Grundtextur (steht still)
 *   .cv-sw    – mittlere Ebene, dichtes Feld (schwingt)
 *   .cv-sw    – vordere Ebene mit Deko (schwingt, andere Phase)
 *   .cv-veil  – weicher heller Lichtschein um den Schriftzug: Zweige bleiben dort sichtbar,
 *               aber flächig und ohne starken Kontrast
 * Jeder Zweig ist ein <use> eines von 8 <symbol>Varianten (3 vorn, 3 Mitte, 2 hinten);
 * die Nadeln sind je Tongruppe zu einem Pfad gebündelt und werden einmal breit/halbtransparent
 * (weicher Nadelkörper) und einmal fein/opak gezeichnet. Stellschrauben: CFG (Nadeldichte)
 * und die Schleifen in fillSide (Zahl der Instanzen). */
(function () {
  'use strict';

  const STYLE_ID = 'cv-style', DEFS_ID = 'cv-defs';
  const VW = 400, VH = 220, MID = 110;          // Symbol-Koordinaten (Länge x Höhe)

  /* ---------- Zufall mit festem Seed: Aufbau ist deterministisch ---------- */
  function rng(seed) {
    let s = seed | 0;
    return () => {
      s = s + 0x6D2B79F5 | 0;
      let t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const f1 = n => Math.round(n * 10) / 10;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  /* ---------- Palette: Töne dunkel -> hell, je Ebene ---------- */
  const TONES = {
    a: ['#6fb392', '#7fbfa3', '#8fcfb0', '#a5d8bf'],   // vorn
    b: ['#8cc9ae', '#9dd5bd', '#aadcc7', '#bde7d3'],   // Mitte
    c: ['#b4e2cd', '#c1ead7', '#cdeede', '#daf3e5']    // hinten
  };
  const STEM = { a: '#7bb9a0', b: '#9dd5bd', c: '#c1ead7' };
  const CFG = {
    /* shoots: Triebe je Seite, sp: Nadelabstand am Trieb, nl/nw: Nadellänge/-breite,
       lmax: maximale Triablänge, sub: Nebentriebe, stemN: Nadeln direkt an der Spitze */
    a: { shoots: 12, sp: 3.8, nl: 17, nw: 1.3, lmax: 68, sub: true,  stemN: true,  mass: 5.6, mop: .55 },
    b: { shoots: 11, sp: 4.0, nl: 16, nw: 1.2, lmax: 62, sub: false, stemN: true,  mass: 5.0, mop: .50 },
    c: { shoots: 7,  sp: 5.0, nl: 15, nw: 1.1, lmax: 56, sub: false, stemN: false, mass: 4.6, mop: .45, nomass: true }
  };

  /* ---------- Zweig-Symbol: geschwungene Mittelachse, Triebe, feine Nadeln ---------- */
  function makeBranch(kind, seed, id) {
    const R = rng(seed), rnd = (a, b) => a + (b - a) * R();
    const c = CFG[kind], tones = TONES[kind], nT = tones.length;
    const groups = tones.map(() => []);
    const shoots = [];
    const st = { needles: 0, paths: 0 };

    function needle(x, y, ang, len, tone) {
      tone = clamp(tone, 0, nT - 1);
      groups[tone].push('M' + f1(x) + ' ' + f1(y) + 'l' + f1(Math.cos(ang) * len) + ' ' + f1(Math.sin(ang) * len));
      st.needles++;
    }

    /* Mittelachse: kubische Bezier, Basis links, Spitze rechts, leicht ansteigend */
    const P = [[0, MID + rnd(-3, 3)], [VW * .33, MID + rnd(-4, 12)], [VW * .66, MID + rnd(-16, 2)], [VW, MID + rnd(-28, -12)]];
    const bz = (t, k) => { const u = 1 - t; return u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]; };
    const bz1 = (t, k) => { const u = 1 - t; return 3 * u * u * (P[1][k] - P[0][k]) + 6 * u * t * (P[2][k] - P[1][k]) + 3 * t * t * (P[3][k] - P[2][k]); };
    const sx = t => bz(t, 0), sy = t => bz(t, 1), sa = t => Math.atan2(bz1(t, 1), bz1(t, 0));

    /* Stängel: verjüngte Fläche entlang der Achse */
    const n = 26, up = [], dn = [], sw0 = kind === 'a' ? 4.0 : kind === 'b' ? 3.4 : 2.8;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = sx(t), y = sy(t), a = sa(t), w = sw0 * (1 - .84 * t) * .5;
      const nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
      up.push(f1(x + nx) + ' ' + f1(y + ny));
      dn.push(f1(x - nx) + ' ' + f1(y - ny));
    }
    dn.reverse();
    const stemD = 'M' + up.join('L') + 'L' + dn.join('L') + 'Z';

    /* Trieb: quadratische Kurze mit Start-/Endwinkel, daran beidseitig Nadeln */
    function shoot(S, a0, a1, len, tRel, toneOff, nScale) {
      const cx = S[0] + Math.cos(a0) * len * .5, cy = S[1] + Math.sin(a0) * len * .5;
      const ex = cx + Math.cos(a1) * len * .5, ey = cy + Math.sin(a1) * len * .5;
      shoots.push('M' + f1(S[0]) + ' ' + f1(S[1]) + 'Q' + f1(cx) + ' ' + f1(cy) + ' ' + f1(ex) + ' ' + f1(ey));
      const steps = Math.max(3, Math.floor(len / c.sp));
      for (let j = 1; j <= steps; j++) {
        const s = j / steps, u = 1 - s;
        const x = u * u * S[0] + 2 * u * s * cx + s * s * ex, y = u * u * S[1] + 2 * u * s * cy + s * s * ey;
        const ang = Math.atan2(2 * u * (cy - S[1]) + 2 * s * (ey - cy), 2 * u * (cx - S[0]) + 2 * s * (ex - cx));
        const nl = nScale * (1 - .45 * s) * rnd(.8, 1.15);
        for (let side = -1; side <= 1; side += 2) {
          const beta = rnd(.8, 1.1) * (1 - .3 * s);            // Nadeln neigen zur Trieb-Spitze
          let tone = toneOff + (tRel > .55 ? 1 : 0) + (tRel > .82 ? 1 : 0);   // Spitzen heller
          if (side < 0 && R() < .5) tone++;                      // Oberseite heller
          if (side > 0 && R() < .35) tone--;                     // Unterseite dunkler
          needle(x, y, ang + side * beta, nl, tone);
        }
      }
      return [ex, ey];
    }

    /* Triebe beidseitig, unten um eine halbe Stelle versetzt, zur Spitze kürzer */
    const step = .9 / (c.shoots - 1);
    for (let k = 0; k < c.shoots; k++) {
      for (let side = -1; side <= 1; side += 2) {
        const t = .03 + step * (k + (side > 0 ? .45 : 0));
        if (t > .97) continue;
        const x = sx(t), y = sy(t), a = sa(t);
        const l = c.lmax * (.3 + .7 * Math.pow(1 - t, .7)) * rnd(.85, 1.15);
        const open = rnd(.95, 1.2), sweep = rnd(.45, .65);
        const end = shoot([x, y], a + side * open, a + side * (open - sweep), l, t, 0, c.nl);
        if (c.sub && k % 2 === 0 && l > 30) {
          const sP = [x + (end[0] - x) * .42, y + (end[1] - y) * .42];
          const sA = Math.atan2(end[1] - y, end[0] - x), sd = R() < .5 ? 1 : -1;
          shoot(sP, sA + sd * rnd(.5, .75), sA + sd * rnd(.2, .4), l * .45, t, 1, c.nl * .85);
        }
      }
    }
    /* Nadeln direkt an der Achse nahe der Spitze + Spitzenbüschel */
    if (c.stemN) {
      const sn = Math.floor(VW * .22 / c.sp);
      for (let j = 0; j <= sn; j++) {
        const t = .78 + .22 * j / sn, x = sx(t), y = sy(t), a = sa(t);
        const sc = 1 - .55 * (t - .78) / .22;
        for (let side = -1; side <= 1; side += 2) needle(x, y, a + side * rnd(.75, 1.0), c.nl * sc * rnd(.8, 1.1), 2 + (R() < .5 ? 1 : 0));
      }
      const tx = sx(1), ty = sy(1), ta = sa(1);
      for (let j = -2; j <= 2; j++) needle(tx, ty, ta + j * .22, c.nl * .75 * (1 - Math.abs(j) * .12), 3);
    }

    /* Zusammenbau: Nadelpfade in <defs>, im Symbol je Ton einmal weich und einmal fein */
    let defs = '', body = '';
    groups.forEach((g, i) => {
      if (!g.length) return;
      const pid = 'cv-p-' + id + '-' + i;
      defs += '<path id="' + pid + '" d="' + g.join('') + '" fill="none" stroke-linecap="round"/>';
      if (!c.nomass) body += '<use href="#' + pid + '" stroke="' + tones[i] + '" stroke-width="' + c.mass + '" stroke-opacity="' + c.mop + '"/>';
    });
    groups.forEach((g, i) => {
      if (!g.length) return;
      body += '<use href="#cv-p-' + id + '-' + i + '" stroke="' + tones[i] + '" stroke-width="' + c.nw + '"/>';
    });
    const soft = kind === 'a' ? '' : kind === 'b' ? ' opacity=".8"' : ' opacity=".65"';
    body = '<g' + soft + '><path d="' + stemD + '" fill="' + STEM[kind] + '"/>' +
      '<path d="' + shoots.join('') + '" fill="none" stroke="' + STEM[kind] + '" stroke-width="1.3" stroke-linecap="round"/></g>' + body;
    st.paths = 2 + groups.filter(g => g.length).length * (c.nomass ? 1 : 2);
    st.symbol = '<symbol id="cv-' + id + '" viewBox="0 0 ' + VW + ' ' + VH + '" overflow="visible">' + body + '</symbol>';
    st.defs = defs;
    return st;
  }

  /* ---------- Deko: Beeren (Rosé), Goldstern, Schneeflocke (Weiß) ---------- */
  function snowflake() {
    let d = '';
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 3;
      d += 'M12 12l' + f1(Math.cos(a) * 9.8) + ' ' + f1(Math.sin(a) * 9.8);
      for (let k = 0; k < 2; k++) {
        const r = k ? 7.8 : 5.4, bl = k ? 2.1 : 2.7, bx = 12 + Math.cos(a) * r, by = 12 + Math.sin(a) * r;
        for (let s = -1; s <= 1; s += 2) {
          const ba = a + s * Math.PI / 3;
          d += 'M' + f1(bx) + ' ' + f1(by) + 'l' + f1(Math.cos(ba) * bl) + ' ' + f1(Math.sin(ba) * bl);
        }
      }
    }
    return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>';
  }
  const DECO = {
    berry: '<circle cx="9" cy="14.5" r="5.2" fill="#ff9ebb"/><circle cx="15.4" cy="11.6" r="4.8" fill="#f98bb0"/><circle cx="14.6" cy="17.4" r="4.3" fill="#ffb1c7"/>' +
      '<circle cx="7.4" cy="12.8" r="1.5" fill="#fff" opacity=".85"/><circle cx="13.9" cy="10" r="1.2" fill="#fff" opacity=".8"/>',
    star: '<path d="M12 1.5C12.9 7.6 16.4 11.1 22.5 12C16.4 12.9 12.9 16.4 12 22.5C11.1 16.4 7.6 12.9 1.5 12C7.6 11.1 11.1 7.6 12 1.5Z" fill="#ffd98a"/><circle cx="12" cy="12" r="1.6" fill="#fff" opacity=".9"/>',
    flake: snowflake()
  };

  const CSS = `
.cv-base{position:absolute;top:0;bottom:0;left:0;right:0;pointer-events:none;background:linear-gradient(90deg,#c8eddd 0%,#d6f2e5 24%,#e2f7ed 50%,#ebf9f3 76%,#effbf6 88%,rgba(239,251,246,0) 100%)}
.cv-g{position:absolute;top:0;bottom:0;left:0;width:100%;transform-origin:0 50%;pointer-events:none}
.cv-sw{animation:cv-sway var(--cv-dur,7s) ease-in-out var(--cv-delay,0s) infinite alternate;will-change:transform}
@keyframes cv-sway{from{transform:rotate(calc(var(--cv-amp,1deg) * -1))}to{transform:rotate(var(--cv-amp,1deg))}}
@media (prefers-reduced-motion:reduce){.cv-sw{animation:none}}
.cv-b,.cv-d{position:absolute;pointer-events:none}
.cv-b{transform-origin:0 50%}
.cv-d{transform-origin:50% 50%}
.cv-svg{display:block;width:100%;height:100%;overflow:visible}
.cv-veil{position:absolute;top:0;bottom:0;left:0;right:0;pointer-events:none;background:radial-gradient(ellipse var(--cv-rx,52%) var(--cv-ry,21%) at 84% 50%,rgba(246,251,247,.8) 0%,rgba(246,251,247,.68) 40%,rgba(246,251,247,.38) 72%,rgba(246,251,247,0) 100%)}
`;

  let SYMS = null;   // {defs, symbols, stats: {id -> {needles, paths}}}

  function buildSymbols() {
    if (SYMS) return SYMS;
    const st = { defs: '', symbols: '', stats: {} };
    [['a1', 'a', 11], ['a2', 'a', 23], ['a3', 'a', 29], ['b1', 'b', 37], ['b2', 'b', 41], ['b3', 'b', 43], ['c1', 'c', 53], ['c2', 'c', 67]].forEach(v => {
      const b = makeBranch(v[1], v[2], v[0]);
      st.defs += b.defs; st.symbols += b.symbol;
      st.stats['cv-' + v[0]] = { needles: b.needles, paths: b.paths };
    });
    Object.keys(DECO).forEach(k => { st.symbols += '<symbol id="cv-dc-' + k + '" viewBox="0 0 24 24">' + DECO[k] + '</symbol>'; st.stats['cv-dc-' + k] = { needles: 0, paths: 6 }; });
    SYMS = st;
    return st;
  }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function ensureDefs(defs, symbols) {
    let svg = document.getElementById(DEFS_ID);
    if (svg && svg.firstChild) return;
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.id = DEFS_ID;
      svg.setAttribute('width', '0'); svg.setAttribute('height', '0');
      svg.setAttribute('aria-hidden', 'true');
      svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
      (document.body || document.documentElement).appendChild(svg);
    }
    svg.innerHTML = '<defs>' + defs + symbols + '</defs>';
  }

  /* ---------- Eine Seite befüllen ---------- */
  function fillSide(el, seed, totals) {
    const S = buildSymbols();
    const R = rng(seed), rnd = (a, b) => a + (b - a) * R();
    const iw = innerWidth || 390, ih = innerHeight || 780;
    const Cw = .64 * iw, Ch = 1.12 * ih;                 // Containergröße in px (nur für Platzierungs-Entscheidungen)
    const Wpx = Math.min(.72 * iw, .6 * ih);             // Bezugsgröße eines Zweigs
    const Wcss = 'min(72vw,60vh)';
    const narrow = Cw / Ch < .5;                         // Handy: schmaler, hoher Container
    /* Bereich um den Schriftzug (Container-%): keine kontrastreichen Vordergrund-Zweige, keine Deko */
    const calm = { x0: 40, x1: 104, y0: 41, y1: 63 };

    const hitsCalm = (bx, by, w, rot) => {
      const r = rot * Math.PI / 180, x0 = bx / 100 * Cw, y0 = by / 100 * Ch;
      const x1 = x0 + Math.cos(r) * w, y1 = y0 + Math.sin(r) * w;
      const rx = .2 * w / Cw * 100, ry = .2 * w / Ch * 100;
      for (let i = 0; i <= 10; i++) {
        const u = i / 10, x = (x0 + (x1 - x0) * u) / Cw * 100, y = (y0 + (y1 - y0) * u) / Ch * 100;
        if (x > calm.x0 - rx && x < calm.x1 + rx && y > calm.y0 - ry && y < calm.y1 + ry) return true;
      }
      return false;
    };
    const pick = (bx, by, w, rot0) => {
      const c = [rot0, rot0 - 18, rot0 + 18, rot0 - 34, rot0 + 34, -46, 48, -58, 60, -70, 72, -82, 84];
      for (const r of c) if (!hitsCalm(bx, by, w, r)) return r;
      return null;
    };
    /* Zweig-Instanz: (bx,by) = Fußpunkt der Mittelachse in Container-% */
    const inst = (sym, bx, by, w, rot, flip, op) => {
      const wc = 'calc(' + Wcss + ' * ' + (w / Wpx).toFixed(3) + ')', hp = w * .55 / Ch * 100;
      const s = S.stats['cv-' + sym];
      totals.strokes += s.needles * (sym[0] === 'c' ? 1 : 2) + s.paths; totals.instances++; totals.paths += s.paths;
      return '<div class="cv-b" style="left:' + f1(bx) + '%;top:' + f1(by - hp / 2) + '%;width:' + wc + ';height:calc(' + wc + ' * .55);opacity:' + op +
        ';transform:rotate(' + f1(rot) + 'deg) scaleY(' + flip + ')"><svg class="cv-svg" viewBox="0 0 ' + VW + ' ' + VH + '"><use href="#cv-' + sym + '"/></svg></div>';
    };

    let back = '', mid = '', front = '', deco = '';

    /* hinten: hellere, kleine Zweige als weiche Grundtextur über die ganze Fläche */
    for (const cx of [-10, 22, 52]) for (let ri = 0; ri < 4; ri++) {
      const bx = cx + rnd(-6, 6), by = -8 + 116 * ri / 3 + rnd(-5, 5);
      back += inst(ri % 2 ? 'c1' : 'c2', bx, by, Wpx * rnd(.6, .82),
        clamp((50 - by) * .4, -30, 30) + rnd(-16, 16), R() < .5 ? -1 : 1, .85);
    }

    /* Mitte: dichtes Feld über die ganze Höhe (die Mitte wird später vom Lichtschein beruhigt) */
    const midW = Math.min(Cw * 1.05, Ch * .56);
    const rows = narrow ? 9 : 6, cols = narrow ? 1 : 2;
    for (let ri = 0; ri < rows; ri++) {
      const by = -6 + 112 * ri / (rows - 1) + rnd(-4, 4);
      for (let ci = 0; ci < cols; ci++) {
        /* zweite Spalte um halbe Zeile versetzt, damit kein Raster entsteht */
        const bx = (cols === 1 ? (ri % 2 ? 4 : -10) : (ci ? 24 : -10)) + rnd(-4, 4);
        const by2 = ci ? by + 112 / (rows - 1) * .5 : by;
        mid += inst('b' + (1 + (ri * 2 + ci) % 3), bx, by2, midW * rnd(.9, 1.08),
          clamp((50 - by2) * .45, -26, 26) + rnd(-18, 18), R() < .5 ? -1 : 1, .96);
      }
      if (narrow && (ri === 1 || ri === 4 || ri === 7))   /* zweite, tiefere Spalte */
        mid += inst('b' + (1 + ri % 3), 24 + rnd(-5, 5), by + 6 + rnd(-2, 2), midW * rnd(.78, .9), rnd(-18, 18), R() < .5 ? -1 : 1, .9);
    }

    /* vorn: kräftige Zweige an Rand, Ecken und oben/unten in der Mitte; in Höhe des Schriftzugs steil */
    const slots = [[-12, -1], [-10, 16], [-6, 33], [-18, 50], [-6, 67], [-8, 84], [-14, 101], [28, 2], [32, 98]];
    slots.forEach((s, i) => {
      const bx = s[0] + rnd(-2, 2), by = s[1] + rnd(-2, 2);
      const rot = pick(bx, by, Wpx * 1.08, clamp((50 - by) * .6, -36, 36) + rnd(-6, 6));
      if (rot === null) return;
      front += inst('a' + (1 + i % 3), bx, by, Wpx * rnd(1.0, 1.14), rot, R() < .5 ? -1 : 1, 1);
    });

    /* Deko nur außerhalb des Schriftzug-Bereichs */
    ['berry', 'star', 'berry', 'flake', 'star', 'berry', 'flake', 'berry', 'star', 'flake'].forEach(k => {
      let dx = 0, dy = 0;
      for (let tr = 0; tr < 12; tr++) {
        dx = rnd(2, 44); dy = rnd(2, 98);
        if (!(dx > calm.x0 - 8 && dy > calm.y0 - 7 && dy < calm.y1 + 7)) break;
      }
      const sz = f1(rnd(.8, 1.35)), dsz = 'calc(min(4vw,3.4vh) * ' + sz + ')';
      totals.paths += 6;
      deco += '<div class="cv-d" style="left:' + f1(dx) + '%;top:' + f1(dy) + '%;width:' + dsz + ';height:' + dsz + ';transform:rotate(' + f1(rnd(-30, 30)) + 'deg)">' +
        '<svg class="cv-svg" viewBox="0 0 24 24"><use href="#cv-dc-' + k + '"/></svg></div>';
    });

    /* Lichtschein um den Schriftzug: Zweige bleiben sichtbar, aber flächig und ohne starken Kontrast */
    const rx = Math.max(185, .33 * iw) / Cw * 100, ry = Math.max(125, .2 * ih) / Ch * 100;
    const veil = '<div class="cv-veil" style="--cv-rx:' + f1(rx) + '%;--cv-ry:' + f1(ry) + '%"></div>';

    el.innerHTML = '<div class="cv-base"></div>' +
      '<div class="cv-g">' + back + '</div>' +
      '<div class="cv-g cv-sw" style="--cv-dur:' + f1(rnd(6.4, 7.4)) + 's;--cv-delay:-' + f1(rnd(0, 7)) + 's;--cv-amp:' + f1(rnd(.5, .9)) + 'deg">' + mid + '</div>' +
      '<div class="cv-g cv-sw" style="--cv-dur:' + f1(rnd(7.2, 8)) + 's;--cv-delay:-' + f1(rnd(0, 8)) + 's;--cv-amp:' + f1(rnd(.7, 1.3)) + 'deg">' + front + deco + '</div>' +
      veil;
  }

  /* ---------- Öffentlicher Einstieg ---------- */
  window.buildCover = function (leftEl, rightEl) {
    if (!leftEl || !rightEl) return false;
    ensureStyle();
    const S = buildSymbols();
    ensureDefs(S.defs, S.symbols);
    const totals = { instances: 0, paths: 0, strokes: 0 };
    fillSide(leftEl, 7301, totals);
    fillSide(rightEl, 9209, totals);
    window.__cvStats = { instances: totals.instances, pathInstances: totals.paths, strokes: totals.strokes,
      perSymbol: S.stats, needlesPerSymbol: Object.keys(S.stats).reduce((o, k) => (o[k] = S.stats[k].needles, o), {}) };
    return true;
  };
})();
