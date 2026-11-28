/**
 * MATEMATIKA 6 — 14 interaktivnih 60fps Canvas simulacija (Glave 1 do 7)
 */
window.FormulaAnimations = (function () {
  var _anims = {};

  function setupCanvas(canvas, w, h) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function pill(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
  }

  function txt(ctx, s, x, y, opts) {
    opts = opts || {};
    ctx.font = (opts.bold ? '800 ' : '600 ') + (opts.size || 13) + 'px Nunito, sans-serif';
    ctx.fillStyle = opts.color || '#1e1b4b';
    ctx.textAlign = opts.align || 'left';
    ctx.textBaseline = opts.base || 'middle';
    ctx.fillText(s, x, y);
  }

  function arrow(ctx, x1, y1, x2, y2, col, lw) {
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || 3;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    var a = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 10 * Math.cos(a - 0.4), y2 - 10 * Math.sin(a - 0.4));
    ctx.lineTo(x2 - 10 * Math.cos(a + 0.4), y2 - 10 * Math.sin(a + 0.4));
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  // ==================== 1-1: BROJEVNA PRAVA I |n| ====================
  _anims['1-1'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Жива бројевна права, супротни бројеви и |n|</h3><div class="fa-controls">' +
      '<label>Помери број a: <strong id="v-a">-4</strong><input id="s-a" type="range" min="-8" max="8" value="-4" step="1"></label></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 235), raf = 0;
    function draw() {
      var a = Number(host.querySelector('#s-a').value);
      host.querySelector('#v-a').textContent = a;
      host.querySelector('#fa-hud').innerHTML =
        '<span class="fa-chip">a = <strong>' + a + '</strong> | Супротан: −a = <strong>' + (-a) + '</strong> | |a| = <strong>' + Math.abs(a) + '</strong> | Претходник: ' + (a - 1) + ', Следбеник: ' + (a + 1) + '</span>';
      ctx.clearRect(0, 0, 760, 235);
      ctx.fillStyle = '#f3f4ff'; ctx.fillRect(0, 0, 760, 235);
      arrow(ctx, 40, 125, 725, 125, '#4338ca', 3);
      for (var k = -8; k <= 8; k++) {
        var x = 380 + k * 38;
        ctx.strokeStyle = k === 0 ? '#e11d48' : '#6366f1'; ctx.lineWidth = k === 0 ? 3 : 2;
        ctx.beginPath(); ctx.moveTo(x, 117); ctx.lineTo(x, 133); ctx.stroke();
        txt(ctx, String(k), x, 152, { bold: k === 0 || k === a, align: 'center', color: k < 0 ? '#be123c' : k > 0 ? '#0369a1' : '#0f172a' });
      }
      var ax = 380 + a * 38, ox = 380 + (-a) * 38;
      if (a !== 0) {
        ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(380, 92); ctx.lineTo(ax, 92); ctx.stroke();
        txt(ctx, '|a| = ' + Math.abs(a) + ' јединица', (380 + ax) / 2, 74, { bold: true, align: 'center', color: '#15803d', size: 12 });
      }
      ctx.fillStyle = '#4f46e5'; ctx.beginPath(); ctx.arc(ax, 125, 9, 0, Math.PI * 2); ctx.fill();
      txt(ctx, 'a=' + a, ax, 44, { bold: true, align: 'center', color: '#3730a3' });
      if (a !== 0) {
        ctx.fillStyle = '#0891b2'; ctx.beginPath(); ctx.arc(ox, 125, 7, 0, Math.PI * 2); ctx.fill();
        txt(ctx, '−a=' + (-a), ox, 195, { bold: true, align: 'center', color: '#0e7490' });
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 1-2: MNOZENJE ZNAKOVA & SABIRANJE ====================
  _anims['1-2'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Визуелни скок сабирања и одузимања (a − (−b) = a + b)</h3><div class="fa-controls">' +
      '<label>Први број a: <strong id="v-a">-3</strong><input id="s-a" type="range" min="-6" max="6" value="-3"></label>' +
      '<label>Померај b: <strong id="v-b">+6</strong><input id="s-b" type="range" min="-6" max="6" value="6"></label></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 235), raf = 0;
    function draw() {
      var a = Number(host.querySelector('#s-a').value), b = Number(host.querySelector('#s-b').value), res = a + b;
      host.querySelector('#v-a').textContent = a;
      host.querySelector('#v-b').textContent = (b >= 0 ? '+' : '') + b;
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">' + a + ' + (' + b + ') = <strong>' + res + '</strong> · Десно = плус (+), Лево = минус (−)!</span>';
      ctx.clearRect(0, 0, 760, 235); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 760, 235);
      arrow(ctx, 30, 145, 730, 145, '#475569', 2.5);
      for (var k = -12; k <= 12; k += 2) {
        var x = 380 + k * 27;
        ctx.beginPath(); ctx.moveTo(x, 138); ctx.lineTo(x, 152); ctx.stroke();
        txt(ctx, String(k), x, 172, { align: 'center', size: 11 });
      }
      var x1 = 380 + a * 27, x2 = 380 + res * 27;
      ctx.fillStyle = '#4f46e5'; ctx.beginPath(); ctx.arc(x1, 145, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = b >= 0 ? '#16a34a' : '#e11d48'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x1, 145); ctx.quadraticCurveTo((x1 + x2) / 2, 55, x2, 145); ctx.stroke();
      ctx.fillStyle = b >= 0 ? '#16a34a' : '#e11d48'; ctx.beginPath(); ctx.arc(x2, 145, 9, 0, Math.PI * 2); ctx.fill();
      txt(ctx, 'Старт: ' + a, x1, 200, { bold: true, align: 'center', color: '#4338ca' });
      txt(ctx, 'Померај: ' + (b >= 0 ? '+' : '') + b, (x1 + x2) / 2, 74, { bold: true, align: 'center', color: b >= 0 ? '#15803d' : '#be123c' });
      txt(ctx, 'Резултат = ' + res, x2, 215, { bold: true, align: 'center', color: '#0f172a', size: 14 });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 2-1: UGLOVI TROUGLA 180° & SPOLJASNJI ====================
  _anims['2-1'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Интерактивни троугао: α + β + γ = 180° и спољашњи γ₁ = α + β</h3><div class="fa-controls">' +
      '<label>α: <strong id="v-al">60°</strong><input id="s-al" type="range" min="20" max="110" value="60"></label>' +
      '<label>β: <strong id="v-be">50°</strong><input id="s-be" type="range" min="20" max="110" value="50"></label></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 260), raf = 0;
    function draw() {
      var al = Number(host.querySelector('#s-al').value), be = Number(host.querySelector('#s-be').value);
      if (al + be >= 168) be = 165 - al;
      var ga = 180 - al - be, g1 = al + be;
      host.querySelector('#v-al').textContent = al + '°';
      host.querySelector('#v-be').textContent = be + '°';
      var kind = (al === 90 || be === 90 || ga === 90) ? 'Правоугли' : (al > 90 || be > 90 || ga > 90) ? 'Тупоугли' : 'Оштроугли';
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">γ = 180° − (' + al + '+' + be + ') = <strong>' + ga + '°</strong> · Спољашњи γ₁ = α+β = <strong>' + g1 + '°</strong> · Тип: <strong>' + kind + '</strong></span>';
      ctx.clearRect(0, 0, 760, 260); ctx.fillStyle = '#ecfeff'; ctx.fillRect(0, 0, 760, 260);

      var Ax = 165, Ay = 205, Bx = 455, By = 205;
      var ar = al * Math.PI / 180, br = be * Math.PI / 180;
      var L = Bx - Ax;
      var Cx = Ax + L * Math.sin(br) * Math.cos(ar) / Math.sin(ar + br);
      var Cy = Ay - L * Math.sin(br) * Math.sin(ar) / Math.sin(ar + br);
      Cy = Math.max(30, Cy);

      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(Bx, By); ctx.lineTo(660, By); ctx.stroke(); ctx.setLineDash([]);

      ctx.fillStyle = 'rgba(79,70,229,0.16)'; ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(Ax, Ay); ctx.lineTo(Bx, By); ctx.lineTo(Cx, Cy); ctx.closePath(); ctx.fill(); ctx.stroke();

      txt(ctx, 'α = ' + al + '°', Ax + 30, Ay - 16, { bold: true, color: '#3730a3' });
      txt(ctx, 'β = ' + be + '°', Cx, Cy + 28, { bold: true, align: 'center', color: '#0369a1' });
      txt(ctx, 'γ = ' + ga + '°', Bx - 32, By - 16, { bold: true, align: 'right', color: '#059669' });
      txt(ctx, 'Спољашњи γ₁ = ' + g1 + '°', 570, By - 22, { bold: true, align: 'center', color: '#e11d48', size: 14 });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 2-2: NEJEDNAKOST TROUGLA a + b > c ====================
  _anims['2-2'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Провера постојања троугла: да ли се дужи спајају?</h3><div class="fa-controls">' +
      '<label>Најдужа c: <strong id="v-c">10 cm</strong><input id="s-c" type="range" min="4" max="14" value="10"></label>' +
      '<label>a + b: <strong id="v-a">6 + 6 = 12 cm</strong><input id="s-a" type="range" min="2" max="9" value="6"></label></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 240), raf = 0;
    function draw() {
      var cLen = Number(host.querySelector('#s-c').value), leg = Number(host.querySelector('#s-a').value);
      var sum = leg * 2, ok = sum > cLen;
      host.querySelector('#v-c').textContent = cLen + ' cm';
      host.querySelector('#v-a').textContent = leg + ' + ' + leg + ' = ' + sum + ' cm';
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">' + (ok ? '✅ ПОСТОЈИ: ' + sum + ' > ' + cLen + ' (краци се спајају изнад основе!)' : '❌ НЕ ПОСТОЈИ: ' + sum + ' ≤ ' + cLen + ' (краци су прекратки и не могу се дотаћи!)') + '</span>';
      ctx.clearRect(0, 0, 760, 240); ctx.fillStyle = ok ? '#f0fdf4' : '#fff1f2'; ctx.fillRect(0, 0, 760, 240);
      var scale = 28, x1 = 380 - (cLen * scale) / 2, x2 = 380 + (cLen * scale) / 2, baseY = 190;
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(x1, baseY); ctx.lineTo(x2, baseY); ctx.stroke();
      txt(ctx, 'c = ' + cLen + ' cm', 380, 214, { bold: true, align: 'center' });
      if (ok) {
        var h = Math.sqrt(Math.max(0, (leg * scale) * (leg * scale) - (cLen * scale / 2) * (cLen * scale / 2)));
        ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x1, baseY); ctx.lineTo(380, baseY - h); ctx.lineTo(x2, baseY); ctx.stroke();
      } else {
        ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x1, baseY); ctx.lineTo(x1 + leg * scale, baseY - 22); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x2, baseY); ctx.lineTo(x2 - leg * scale, baseY - 22); ctx.stroke();
        txt(ctx, 'Не могу да се споје!', 380, 110, { bold: true, align: 'center', color: '#be123c', size: 16 });
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 3-1: RAZLOMCI & DVOJNI ====================
  _anims['3-1'] = function (host) {
    host.innerHTML = '<div class="fa-head"><h3>🎬 Унакрсно скраћивање и Двојни разломак</h3></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div>' +
      '<div class="fa-formula-hud"><span class="fa-chip">Спољашњи (горе·доле) иду у БРОЈИЛАЦ · Унутрашњи (средина) иду у ИМЕНИЛАЦ!</span></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 235), raf = 0, t = 0;
    function draw() {
      t += 0.04; ctx.clearRect(0, 0, 760, 235); ctx.fillStyle = '#f5f3ff'; ctx.fillRect(0, 0, 760, 235);
      pill(ctx, 40, 28, 310, 178, 18, '#fff', '#7c3aed');
      txt(ctx, 'Двојни разломак:', 195, 52, { bold: true, align: 'center', color: '#6d28d9' });
      txt(ctx, 'a  (спољашњи)', 195, 86, { bold: true, align: 'center', color: '#e11d48' });
      txt(ctx, 'b  (унутрашњи)', 195, 112, { bold: true, align: 'center', color: '#0284c7' });
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(135, 126); ctx.lineTo(255, 126); ctx.stroke();
      txt(ctx, 'c  (унутрашњи)', 195, 142, { bold: true, align: 'center', color: '#0284c7' });
      txt(ctx, 'd  (спољашњи)', 195, 168, { bold: true, align: 'center', color: '#e11d48' });
      arrow(ctx, 365, 118, 435, 118, '#7c3aed', 4);
      pill(ctx, 450, 52, 270, 130, 18, '#fff', '#16a34a');
      txt(ctx, 'a · d  (спољашњи)', 585, 92, { bold: true, align: 'center', size: 17, color: '#e11d48' });
      ctx.beginPath(); ctx.moveTo(500, 118); ctx.lineTo(670, 118); ctx.stroke();
      txt(ctx, 'b · c  (унутрашњи)', 585, 144, { bold: true, align: 'center', size: 17, color: '#0284c7' });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 3-2: KLACKALICA & KLAC NEJEDNACINE ====================
  _anims['3-2'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Неједначина и ЗЛАТНИ КЛАЦ: (× или : негативним бројем!)</h3><div class="fa-tabs">' +
      '<button class="fa-tab active" data-k="pos">🟢 Делимо са +2</button>' +
      '<button class="fa-tab" data-k="neg">🔴 Делимо са −2 (КЛАЦ!)</button></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div><div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 230), k = 'pos', raf = 0;
    host.querySelectorAll('.fa-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        host.querySelectorAll('.fa-tab').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); k = b.dataset.k;
      });
    });
    function draw() {
      host.querySelector('#fa-hud').innerHTML = k === 'pos'
        ? '<span class="fa-chip">2x &lt; 8 /: (+2) → <strong>x &lt; 4</strong> (знак остаје ИСТИ ✓)</span>'
        : '<span class="fa-chip">−2x &lt; 8 /: (−2) → КЛАЦ! <strong>x &gt; −4</strong> (знак &lt; се ОКРЕНУО у &gt;!)</span>';
      ctx.clearRect(0, 0, 760, 230); ctx.fillStyle = k === 'pos' ? '#f0fdf4' : '#fff1f2'; ctx.fillRect(0, 0, 760, 230);
      pill(ctx, 110, 42, 540, 144, 20, '#fff', k === 'pos' ? '#16a34a' : '#e11d48');
      txt(ctx, k === 'pos' ? '2 · x  <  8    | ÷ (+2)' : '−2 · x  <  8    | ÷ (−2)  ⚠️ КЛАЦ!', 380, 88, { bold: true, align: 'center', size: 19 });
      txt(ctx, k === 'pos' ? 'x  <  4   (знак остаје <)' : 'x  >  −4   (знак < се окренуо у > !)', 380, 140, { bold: true, align: 'center', size: 22, color: k === 'pos' ? '#15803d' : '#be123c' });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  // ==================== 4-1 .. 7-2 VISUAL STUDIO ====================
  function makeVisualMath(host, title, hud, drawFn, h) {
    host.innerHTML = '<div class="fa-head"><h3>🎬 ' + title + '</h3></div><div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div><div class="fa-formula-hud"><span class="fa-chip">' + hud + '</span></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, h || 245), raf = 0, t = 0;
    function loop() { t += 0.03; ctx.clearRect(0, 0, 760, h || 245); drawFn(ctx, t); raf = requestAnimationFrame(loop); }
    raf = requestAnimationFrame(loop);
    return function () { cancelAnimationFrame(raf); };
  }

  _anims['4-1'] = function (h) {
    return makeVisualMath(h, 'Конструкција шестаром: 60° + симетрала → 30°', 'Једнакостранични троугао даје 60°, а симетрала га полови на 30° (и на 15°)!', function (ctx) {
      ctx.fillStyle = '#ecfdf5'; ctx.fillRect(0, 0, 760, 245);
      var ox = 220, oy = 195;
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 260, oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 130, oy - 225); ctx.stroke();
      ctx.strokeStyle = '#059669'; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 230, oy - 132); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#e11d48'; ctx.beginPath(); ctx.arc(ox, oy, 140, -Math.PI / 3, 0); ctx.stroke();
      txt(ctx, '60° (једнакостр. △)', ox + 138, 42, { bold: true, color: '#0f172a' });
      txt(ctx, 'Симетрала → 30°', ox + 235, 92, { bold: true, color: '#059669' });
    });
  };

  _anims['4-2'] = function (h) {
    return makeVisualMath(h, 'Описана кружница правоуглог троугла (R = c/2!)', 'У сваком правоуглом троуглу средиште хипотенузе је центар описаног круга!', function (ctx) {
      ctx.fillStyle = '#f0fdf4'; ctx.fillRect(0, 0, 760, 245);
      var cx = 380, cy = 135, R = 88;
      ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      var Ax = cx - R, Ay = cy, Bx = cx + R, By = cy, Cx = cx - 35, Cy = cy - Math.sqrt(R * R - 35 * 35);
      ctx.fillStyle = 'rgba(16,185,129,0.22)'; ctx.strokeStyle = '#047857'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(Ax, Ay); ctx.lineTo(Bx, By); ctx.lineTo(Cx, Cy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e11d48'; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
      txt(ctx, 'O (R = c/2)', cx, cy + 20, { bold: true, align: 'center', color: '#be123c' });
      txt(ctx, '90°', Cx + 10, Cy + 18, { bold: true, color: '#047857' });
    });
  };

  _anims['5-1'] = function (h) {
    return makeVisualMath(h, 'Четири квадранта Декартовог координатног система', 'Смер обрнут казаљци на сату: I (+,+), II (−,+), III (−,−), IV (+,−)!', function (ctx) {
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 760, 245);
      arrow(ctx, 180, 122, 580, 122, '#0f172a', 2.5); arrow(ctx, 380, 225, 380, 18, '#0f172a', 2.5);
      txt(ctx, 'x', 588, 122, { bold: true }); txt(ctx, 'y', 392, 20, { bold: true });
      txt(ctx, 'I квадрант (+, +)', 480, 68, { bold: true, align: 'center', color: '#16a34a', size: 15 });
      txt(ctx, 'II квадрант (−, +)', 280, 68, { bold: true, align: 'center', color: '#0284c7', size: 15 });
      txt(ctx, 'III квадрант (−, −)', 280, 178, { bold: true, align: 'center', color: '#e11d48', size: 15 });
      txt(ctx, 'IV квадрант (+, −)', 480, 178, { bold: true, align: 'center', color: '#d97706', size: 15 });
    });
  };

  _anims['5-2'] = function (host) {
    host.innerHTML =
      '<div class="fa-head"><h3>🎬 Директна (права) vs Обрнута пропорционалност (радници/дани)</h3><div class="fa-controls">' +
      '<label>Број мајстора x: <strong id="v-w">4</strong><input id="s-w" type="range" min="1" max="12" value="4"></label></div></div>' +
      '<div class="fa-canvas-box"><canvas id="fa-canvas"></canvas></div><div class="fa-formula-hud" id="fa-hud"></div>';
    var c = host.querySelector('#fa-canvas'), ctx = setupCanvas(c, 760, 235), raf = 0;
    function draw() {
      var w = Number(host.querySelector('#s-w').value);
      var days = (36 / w).toFixed(1).replace('.', ',');
      host.querySelector('#v-w').textContent = w + ' мајст.';
      host.querySelector('#fa-hud').innerHTML = '<span class="fa-chip">Укупан посао k = 36 радних дана → ' + w + ' мајстора заврше за <strong>' + days + ' дана</strong> (x·y = 36)!</span>';
      ctx.clearRect(0, 0, 760, 235); ctx.fillStyle = '#fff1f2'; ctx.fillRect(0, 0, 760, 235);
      pill(ctx, 60, 48, 290, 140, 16, '#fff', '#4f46e5');
      txt(ctx, '👷 Мајстора: ' + w, 205, 92, { bold: true, align: 'center', size: 18, color: '#3730a3' });
      txt(ctx, 'Посао x · y = 36', 205, 138, { align: 'center', color: '#4f46e5' });
      pill(ctx, 410, 48, 290, 140, 16, '#fff', '#059669');
      txt(ctx, '📅 Време: ' + days + ' дана', 555, 92, { bold: true, align: 'center', size: 18, color: '#047857' });
      txt(ctx, 'Више људи = мање дана!', 555, 138, { align: 'center', color: '#16a34a' });
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return function () { cancelAnimationFrame(raf); };
  };

  _anims['6-1'] = function (h) {
    return makeVisualMath(h, 'Паралелограм · Правоугаоник · Ромб · Квадрат', 'Ромб: AC ⊥ BD · Правоугаоник: AC = BD · Паралелограм: дијагонале се полове!', function (ctx) {
      ctx.fillStyle = '#fffbeb'; ctx.fillRect(0, 0, 760, 245);
      var cards = [
        { x: 45, t: 'Паралелограм', s: 'α=γ, β=δ\nДијаг. се полове' },
        { x: 225, t: 'Правоугаоник', s: 'Углови 90°\nAC = BD' },
        { x: 405, t: 'Ромб', s: 'Све стр. a\nAC ⊥ BD' },
        { x: 585, t: 'Квадрат', s: 'Све стр. a + 90°\nAC=BD и AC⊥BD' }
      ];
      cards.forEach(function (cd) {
        pill(ctx, cd.x, 42, 152, 162, 14, '#fff', '#d97706');
        txt(ctx, cd.t, cd.x + 76, 82, { bold: true, align: 'center', color: '#b45309' });
        var ls = cd.s.split('\n');
        txt(ctx, ls[0], cd.x + 76, 126, { align: 'center', size: 12 });
        txt(ctx, ls[1], cd.x + 76, 150, { bold: true, align: 'center', size: 12, color: '#4338ca' });
      });
    });
  };

  _anims['6-2'] = function (h) {
    return makeVisualMath(h, 'Надовезивање вектора (→a + →b) и Средња линија трапеза', 'Вектори: почетак првог → крај последњег! Трапез: m = (a + b) / 2!', function (ctx) {
      ctx.fillStyle = '#eef2ff'; ctx.fillRect(0, 0, 760, 245);
      arrow(ctx, 80, 175, 240, 175, '#0284c7', 4); txt(ctx, '→a', 160, 195, { bold: true, align: 'center', color: '#0369a1' });
      arrow(ctx, 240, 175, 315, 72, '#16a34a', 4); txt(ctx, '→b', 298, 125, { bold: true, color: '#15803d' });
      arrow(ctx, 80, 175, 315, 72, '#e11d48', 4); txt(ctx, '→a + →b', 175, 108, { bold: true, align: 'center', color: '#be123c' });
      // Trapezoid right
      ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(460, 180); ctx.lineTo(690, 180); ctx.lineTo(645, 72); ctx.lineTo(505, 72); ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = '#ea580c'; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(482, 126); ctx.lineTo(667, 126); ctx.stroke(); ctx.setLineDash([]);
      txt(ctx, 'm = (a + b) / 2', 575, 112, { bold: true, align: 'center', color: '#c2410c' });
    });
  };

  _anims['7-1'] = function (h) {
    return makeVisualMath(h, 'Зашто је P паралелограма = a · hₐ (без ÷2!)', 'Одсечеш троугао с леве стране и пребациш га десно → добијаш правоугаоник a × hₐ!', function (ctx, t) {
      ctx.fillStyle = '#f0f9ff'; ctx.fillRect(0, 0, 760, 245);
      var shift = (Math.sin(t) * 0.5 + 0.5) * 260;
      ctx.fillStyle = 'rgba(2,132,199,0.22)'; ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(220, 62); ctx.lineTo(480, 62); ctx.lineTo(480, 185); ctx.lineTo(220, 185); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(249,115,22,0.45)'; ctx.strokeStyle = '#ea580c';
      ctx.beginPath(); ctx.moveTo(150 + shift, 185); ctx.lineTo(220 + shift, 62); ctx.lineTo(220 + shift, 185); ctx.closePath(); ctx.fill(); ctx.stroke();
      txt(ctx, 'Правоугаоник исте површине P = a · hₐ!', 380, 218, { bold: true, align: 'center', color: '#0369a1' });
    });
  };

  _anims['7-2'] = function (h) {
    return makeVisualMath(h, 'Зашто троугао, трапез и делтоид увек деле са ÷ 2!', 'Два подударна троугла чине паралелограм → један троугао је тачно ПОЛА!', function (ctx) {
      ctx.fillStyle = '#ecfeff'; ctx.fillRect(0, 0, 760, 245);
      pill(ctx, 45, 42, 210, 160, 16, '#fff', '#4f46e5');
      txt(ctx, '🔺 Троугао', 150, 76, { bold: true, align: 'center', color: '#3730a3' });
      txt(ctx, 'P = (a · hₐ) / 2', 150, 126, { bold: true, align: 'center', size: 17 });
      pill(ctx, 275, 42, 210, 160, 16, '#fff', '#059669');
      txt(ctx, '🪜 Трапез', 380, 76, { bold: true, align: 'center', color: '#047857' });
      txt(ctx, 'P = ((a + b)/2) · h', 380, 126, { bold: true, align: 'center', size: 16 });
      pill(ctx, 505, 42, 210, 160, 16, '#fff', '#e11d48');
      txt(ctx, '🪁 Ромб / Делтоид', 610, 76, { bold: true, align: 'center', color: '#be123c' });
      txt(ctx, 'P = (d₁ · d₂) / 2', 610, 126, { bold: true, align: 'center', size: 17 });
    });
  };

  _anims['2-3'] = function (h) {
    return makeVisualMath(h, 'Конструкција углова (Вулкан 2.5): 60°, 120°, 30°, 45°, 75°, 135°', 'Од 60° (једнакостр. △) и 90° (нормала) симетралом и сабирањем градимо све конструктивне углове!', function (ctx, t) {
      ctx.fillStyle = '#f0f9ff'; ctx.fillRect(0, 0, 760, 245);
      var ox = 175, oy = 188;
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 220, oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 110, oy - 155); ctx.stroke();
      ctx.strokeStyle = '#0891b2'; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 195, oy - 98); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy - 158); ctx.stroke();
      ctx.setLineDash([]);
      var p = (Math.sin(t) * 0.5 + 0.5);
      ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(ox, oy, 118, -Math.PI / 3 * (0.4 + 0.6 * p), 0); ctx.stroke();
      txt(ctx, '90°', ox - 16, 48, { bold: true, color: '#0891b2' });
      txt(ctx, '60°', ox + 118, 44, { bold: true, color: '#0f172a' });
      txt(ctx, 'Симетрала → 30° / 15°', ox + 200, 92, { bold: true, color: '#0891b2' });
      pill(ctx, 430, 34, 295, 166, 16, '#ffffff', '#0891b2');
      txt(ctx, 'ВУЛКАН 2.5 ТАБЛИЦА:', 577, 64, { bold: true, align: 'center', color: '#0e7490', size: 14 });
      txt(ctx, '30° = 60° : 2   |   45° = 90° : 2', 577, 102, { bold: true, align: 'center', size: 13 });
      txt(ctx, '75° = 60° + 15° |   135° = 90° + 45°', 577, 134, { bold: true, align: 'center', size: 13 });
      txt(ctx, '120° = 60° + 60° |   20°, 40°, 50° ✗', 577, 166, { bold: true, align: 'center', size: 13, color: '#be123c' });
    });
  };

  return {
    registerAnimations: function (m) { Object.assign(_anims, m); },
    mountFormulaAnimation: function (host, key) {
      if (_anims[key]) return _anims[key](host);
      host.innerHTML = '<div style="padding:20px;text-align:center;">Геометријски приказ</div>';
      return function () {};
    }
  };
})();
