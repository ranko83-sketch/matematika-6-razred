/**
 * MATEMATIKA 6 — Mini-igre za svih 14 lekcija (1-1 .. 7-2)
 */
window.MiniGames = (function () {
  var _games = {};

  function mountMatchGame(container, cfg) {
    var score = 0, items = cfg.items.slice();
    function render() {
      var cards = items.map(function (it, idx) {
        var btns = cfg.cats.map(function (cat) {
          var cls = it.done ? (it.pick === cat.id ? (cat.id === it.cat ? 'mg-ok' : 'mg-bad') : '') : '';
          return '<button class="btn btn-sm ' + (it.done && cat.id === it.cat ? 'btn-primary' : 'btn-soft') + ' ' + cls + '" data-idx="' + idx + '" data-cat="' + cat.id + '">' + cat.label + '</button>';
        }).join('');
        return '<div class="mg-row" style="background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
          '<div style="font-weight:800;flex:1 1 220px;">' + it.text + '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btns + '</div></div>';
      }).join('');
      container.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">' +
        '<strong>Погодака: ' + score + ' / ' + items.length + '</strong>' +
        '<button class="btn btn-soft btn-sm" id="mg-reset">🔄 Понови игру</button></div>' +
        '<div style="display:grid;gap:8px;">' + cards + '</div>';
      container.querySelector('#mg-reset').addEventListener('click', function () {
        score = 0; items.forEach(function (x) { x.done = false; x.pick = null; }); render();
      });
      container.querySelectorAll('button[data-cat]').forEach(function (b) {
        b.addEventListener('click', function () {
          var idx = Number(b.dataset.idx), it = items[idx];
          if (it.done) return;
          it.done = true; it.pick = b.dataset.cat;
          if (b.dataset.cat === it.cat) { score++; if (window.Celebrate) window.Celebrate.celebrateAnswer('Тачно! ⭐', 'Одличан рачун!', score === items.length); }
          else if (window.Celebrate) window.Celebrate.playGentleHintTone();
          render();
        });
      });
      if (window.Translit) window.Translit.applyToNode(container);
    }
    render();
    return function () {};
  }

  _games['game-1-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'lt', label: '< Мањи од' }, { id: 'gt', label: '> Већи од' }],
      items: [
        { text: '−100  vs  −17 (на левој страни од 0)', cat: 'lt' },
        { text: '0  vs  −5 (нула према негативном)', cat: 'gt' },
        { text: '|−45|  vs  30 (апсолутна вредност!)', cat: 'gt' },
        { text: '−1  vs  −99', cat: 'gt' }
      ]
    });
  };
  _games['game-1-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'plus', label: '+ Позитиван' }, { id: 'min', label: '− Негативан' }, { id: 'zero', label: '0 Нула' }],
      items: [
        { text: '(−3) · (−5) · (−1) (3 минуса)', cat: 'min' },
        { text: '(−4) · (−7) · 2 (2 минуса)', cat: 'plus' },
        { text: '19 · (−54) · 0 · (−11)', cat: 'zero' },
        { text: '−(−18) + 4', cat: 'plus' }
      ]
    });
  };
  _games['game-2-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'o', label: 'Оштроугли' }, { id: 'p', label: 'Правоугли' }, { id: 't', label: 'Тупоугли' }],
      items: [
        { text: 'Два угла су 50° и 40° (трећи је 90°)', cat: 'p' },
        { text: 'Два угла су 35° и 40° (трећи је 105°)', cat: 't' },
        { text: 'Сви углови су по 60° (једнакостранични)', cat: 'o' },
        { text: 'Спољашњи угао је 70° (унутрашњи уз њега је 110°)', cat: 't' }
      ]
    });
  };
  _games['game-2-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'da', label: '✅ Постоји троугао' }, { id: 'ne', label: '❌ НЕ постоји' }],
      items: [
        { text: 'Странице 7 cm, 9 cm, 11 cm', cat: 'da' },
        { text: 'Странице 6 cm, 10 cm, 18 cm', cat: 'ne' },
        { text: 'Странице 5 cm, 5 cm, 10 cm (5 + 5 = 10)', cat: 'ne' },
        { text: 'Странице 4 cm, 8 cm, 9 cm', cat: 'da' }
      ]
    });
  };
  _games['game-3-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'ok', label: 'Тачна тврдња' }, { id: 'no', label: 'Нетачна / Немогуће!' }],
      items: [
        { text: 'Реципрочан број за −2/5 је −5/2', cat: 'ok' },
        { text: 'Број 0 има реципрочан број', cat: 'no' },
        { text: '−3/4 = −0,75', cat: 'ok' },
        { text: '5/0 = 5', cat: 'no' }
      ]
    });
  };
  _games['game-3-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'same', label: 'Исти знак неједн.' }, { id: 'flip', label: '⚠️ КЛАЦ! Окреће се' }],
      items: [
        { text: 'x − 5 < 10   /+ 5', cat: 'same' },
        { text: '−4x < 20   /: (−4)', cat: 'flip' },
        { text: '3x ≥ −15   /: (+3)', cat: 'same' },
        { text: '−x/2 > 3   /· (−2)', cat: 'flip' }
      ]
    });
  };
  _games['game-4-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'can', label: '✅ Може шестаром' }, { id: 'no', label: '❌ Није довољно / не може' }],
      items: [
        { text: 'Углови 90°, 60°, 45°, 30°, 75°, 135°', cat: 'can' },
        { text: 'Само три угла УУУ (без иједне странице)', cat: 'no' },
        { text: 'Две странице и угао наспрам ВЕЋЕ (ССУ)', cat: 'can' },
        { text: 'Страница и два угла на њој чији је збир 190°', cat: 'no' }
      ]
    });
  };
  _games['game-4-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'op', label: '⭕ Описана кружница' }, { id: 'up', label: '🟢 Уписана кружница' }],
      items: [
        { text: 'Пресек симетрала СТРАНИЦА (кроз сва 3 темена)', cat: 'op' },
        { text: 'Пресек симетрала УГЛОВА (увек у унутрашњости)', cat: 'up' },
        { text: 'У правоуглом троуглу центар је средиште хипотенузе', cat: 'op' },
        { text: 'Додирује све три странице изнутра', cat: 'up' }
      ]
    });
  };
  _games['game-5-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: '1', label: 'I (+,+)' }, { id: '2', label: 'II (−,+)' }, { id: '3', label: 'III (−,−)' }, { id: '4', label: 'IV (+,−)' }],
      items: [
        { text: 'Тачка A(3, 5)', cat: '1' },
        { text: 'Тачка B(−2, 7)', cat: '2' },
        { text: 'Тачка C(−4, −6)', cat: '3' },
        { text: 'Тачка D(8, −1)', cat: '4' }
      ]
    });
  };
  _games['game-5-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'dir', label: '📈 Директна (y = kx)' }, { id: 'obr', label: '📉 Обрнута (xy = k)' }],
      items: [
        { text: 'Број молера и број дана за исти посао', cat: 'obr' },
        { text: 'Количина јабука (kg) и укупна цена (дин.)', cat: 'dir' },
        { text: 'Број цеви које пуне исти базен и време пуњења', cat: 'obr' },
        { text: 'Пут при сталној брзини за различито време', cat: 'dir' }
      ]
    });
  };
  _games['game-6-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'pr', label: 'Правоугаоник' }, { id: 'rm', label: 'Ромб' }, { id: 'kv', label: 'Квадрат' }],
      items: [
        { text: 'Дијагонале су ЈЕДНАКЕ, али не морају бити нормалне', cat: 'pr' },
        { text: 'Дијагонале су НОРМАЛНЕ (90°) и полове углове, али нису једнаке', cat: 'rm' },
        { text: 'Дијагонале су и ЈЕДНАКЕ и НОРМАЛНЕ', cat: 'kv' },
        { text: 'Све 4 странице једнаке, суседни углови α + β = 180°', cat: 'rm' }
      ]
    });
  };
  _games['game-6-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'tr', label: 'Трапез' }, { id: 'dl', label: 'Делтоид' }, { id: 'vk', label: 'Вектори' }],
      items: [
        { text: 'Средња линија m = (a + b) / 2', cat: 'tr' },
        { text: 'Два пара једнаких суседних страница + дијагонале под 90°', cat: 'dl' },
        { text: 'Правило троугла: →AB + →BC = →AC', cat: 'vk' },
        { text: 'Једнакокраки има једнаке углове на основици и једнаке дијагонале', cat: 'tr' }
      ]
    });
  };
  _games['game-7-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: '100', label: '100 пута мање/веће' }, { id: 'f', label: 'Формула површине' }],
      items: [
        { text: '1 ha = 100 a = 10.000 m²', cat: '100' },
        { text: 'P паралелограма = a · hₐ (без дељења са 2!)', cat: 'f' },
        { text: '1 m² = 100 dm² = 10.000 cm²', cat: '100' },
        { text: 'P квадрата = a² = d² / 2', cat: 'f' }
      ]
    });
  };
  _games['game-7-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'no2', label: 'БЕЗ ÷ 2' }, { id: 'div2', label: 'СА ÷ 2 (!)' }],
      items: [
        { text: 'Површина троугла: a · hₐ / 2', cat: 'div2' },
        { text: 'Површина паралелограма: a · hₐ', cat: 'no2' },
        { text: 'Површина ромба преко дијагонала: d₁ · d₂ / 2', cat: 'div2' },
        { text: 'Површина трапеза: ((a + b) · h) / 2', cat: 'div2' }
      ]
    });
  };
  _games['game-2-3'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'ok', label: '🧭 Може шестаром' }, { id: 'no', label: '🚫 НЕ може шестаром' }],
      items: [
        { text: 'Угао од 75° (= 60° + 15°)', cat: 'ok' },
        { text: 'Угао од 20° или 50°', cat: 'no' },
        { text: 'Угао од 135° (= 90° + 45°)', cat: 'ok' },
        { text: 'Угао од 40° (само шестар/лењир)', cat: 'no' },
        { text: 'Углови 60°, 120°, 30° и 45°', cat: 'ok' }
      ]
    });
  };

  return {
    registerMiniGames: function (m) { Object.assign(_games, m); },
    mountMiniGame: function (el, id) {
      if (_games[id]) return _games[id](el);
      el.innerHTML = '<div style="padding:14px;">Мини-игра у припреми.</div>';
      return function () {};
    }
  };
})();
