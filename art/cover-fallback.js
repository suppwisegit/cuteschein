// Vorhang aus Tannenzweigen für cuteschein (Pastell). Vertrag: window.buildCover(leftEl, rightEl)
// füllt die beiden Container; transform/transition auf den Containern selbst setzt index.html.
if (!window.buildCover) (function () {
  const css = document.createElement('style');
  css.textContent = '#branches .cv-h{position:absolute;left:0;pointer-events:none}' +
    '#branches .cv-b{display:block;width:100%;height:100%;overflow:visible;transform:rotate(var(--rot));transform-origin:0 50%;animation:cv-sway 7s ease-in-out infinite alternate}' +
    '#branches .cv-d{opacity:.72}#branches .cv-b2{animation-delay:-3.2s}' +
    '@keyframes cv-sway{to{transform:rotate(calc(var(--rot) + 1.5deg))}}';
  document.head.appendChild(css);
  const defs = document.getElementById('defs');
  const fir = id => {
    let P = '';
    const tones = [['#5fb894', '#74c7a5'], ['#9bdcbd', '#b9ead2', '#d6f5e8']];
    const shoot = (x0, y0, a, len, d) => {
      const r = a * Math.PI / 180, dx = Math.cos(r), dy = Math.sin(r), T = tones[d ? 0 : 1];
      P += '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' L' + (x0 + dx * len).toFixed(1) + ' ' + (y0 + dy * len).toFixed(1) + '" stroke="#4fa583" stroke-width="1.7" stroke-linecap="round"/>';
      for (let s = 3; s < len; s += 2.3) {
        const t = s / len, nl = 8 + 7 * (1 - t) + Math.random() * 2, px = x0 + dx * s, py = y0 + dy * s;
        for (const sd of [1, -1]) {
          const f = r + sd * 58 * Math.PI / 180, c = T[Math.random() * T.length | 0];
          P += '<path d="M' + px.toFixed(1) + ' ' + py.toFixed(1) + ' l' + (Math.cos(f) * nl).toFixed(1) + ' ' + (Math.sin(f) * nl).toFixed(1) + '" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"/>';
        }
      }
    };
    const X = t => 6 + 426 * t, Y = t => 168 - 44 * t + 34 * Math.sin(Math.PI * t), A = t => (-44 + 34 * Math.PI * Math.cos(Math.PI * t)) / 430;
    P += '<path d="M' + X(0) + ' ' + Y(0) + ' Q220 ' + (Y(0) + 46) + ' ' + X(1) + ' ' + Y(1) + '" fill="none" stroke="#4fa583" stroke-width="4.4" stroke-linecap="round"/>';
    for (let i = 0; i <= 18; i++) {
      const t = .03 + .94 * i / 18, x = X(t), y = Y(t), base = Math.atan(A(t)) * 180 / Math.PI, L = 112 * (1 - t * .78);
      shoot(x, y, base - 40 - Math.random() * 8, L, i < 5);
      if (i < 17) shoot(x, y, base + 36 + Math.random() * 8, L * .78, i < 5);
    }
    shoot(X(1), Y(1), Math.atan(A(1)) * 180 / Math.PI, 30, false);
    defs.innerHTML += '<symbol id="' + id + '" viewBox="0 0 440 300" overflow="visible">' + P + '</symbol>';
  };
  fir('cvA'); fir('cvB');
  const pos = [[-3, -22, 112], [17, 16, 104], [37, -12, 116], [57, 20, 106], [77, -18, 114], [95, 14, 100]];
  window.buildCover = function (l, r) {
    const set = off => pos.map((p, i) => {
      const rot = (p[1] + (Math.random() - .5) * 8).toFixed(1), id = i % 2 ? 'cvB' : 'cvA', h = (p[2] * .682).toFixed(1);
      const main = '<div class="cv-h" style="top:' + (p[0] + off) + 'vh;width:' + p[2] + 'vw;height:' + h + 'vw"><svg class="cv-b' + (i % 2 ? ' cv-b2' : '') + '" style="--rot:' + rot + 'deg"><use href="#' + id + '"/></svg></div>';
      const dim = i % 2 ? '' : '<div class="cv-h" style="top:' + (p[0] + off + 10) + 'vh;width:' + (p[2] * .82).toFixed(1) + 'vw;height:' + (p[2] * .56).toFixed(1) + 'vw"><svg class="cv-b cv-d" style="--rot:' + (-rot * .75).toFixed(1) + 'deg"><use href="#' + id + '"/></svg></div>';
      return main + dim;
    }).join('');
    l.innerHTML = set(0); r.innerHTML = set(4);
  };
})();
