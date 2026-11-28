/**
 * MATEMATIKA 6 — Kontrolne vezbe za svih 7 glava (iz zvanicnih Kontrolnih vezbi udzbenika!)
 */
window.Kontrolni = (function () {
  var EXAM_CONFIGS = {
    ch1: {
      title: 'Контролна 1: Цели бројеви (Z)',
      subtitle: 'Провера Главе 1 (бројевна права, апсолутна вредност, заграде, множење и дељење — стр. 44).',
      tasks: [
        {
          num: 1, statement: 'Одреди вредност израза: (−4) + 5 − 6 + (−7) = ? (Упиши само цео број са предзнаком)',
          step1Label: 'Корак 1: Како груписати позитивне и негативне?',
          step1Options: [
            { val: 'ok', text: 'Позитивни: 5 | Негативни: −4 − 6 − 7 = −17 → 5 − 17' },
            { val: 'bad1', text: '−4 + 5 + 6 + 7 = +14' },
            { val: 'bad2', text: 'Сви минуси се бришу' }
          ],
          step2Label: 'Корак 2: Који знак има резултат 5 − 17?',
          step2Options: [
            { val: 'ok', text: 'Негативан (−), јер |−17| > |5|' },
            { val: 'bad1', text: 'Позитиван (+)' },
            { val: 'bad2', text: 'Нула (0)' }
          ],
          answerVal: -12, answerUnit: 'број', altAnswers: [], unitChoices: ['број', 'cm', '°'],
          fullSolutionHtml: '<code>(−4) + 5 − 6 + (−7) = 1 − 6 − 7 = <strong>−12</strong></code>.',
          trick: 'Сабери све минусе (−17), додај плус (+5) = −12!'
        },
        {
          num: 2, statement: 'Израчунај: (−6) · [7 − (−8) : 4] = ?',
          step1Label: 'Корак 1: Шта се ПРВО рачуна у загради?',
          step1Options: [
            { val: 'ok', text: 'Дељење (−8) : 4 = −2, па 7 − (−2) = 7 + 2 = 9' },
            { val: 'bad1', text: 'Прво 7 − (−8) = 15, па 15 : 4' },
            { val: 'bad2', text: 'Окренемо заграду наопако' }
          ],
          step2Label: 'Корак 2: Који предзнак има (−6) · 9?',
          step2Options: [
            { val: 'ok', text: 'Негативан (−54)' },
            { val: 'bad1', text: 'Позитиван (+54)' },
            { val: 'bad2', text: 'Нула' }
          ],
          answerVal: -54, answerUnit: 'број', altAnswers: [], unitChoices: ['број', 'cm', '°'],
          fullSolutionHtml: '<code>(−6) · [7 − (−2)] = (−6) · 9 = <strong>−54</strong></code>.',
          trick: 'Прво дељење у загради, па тек онда одузимање!'
        }
      ]
    },
    ch2: {
      title: 'Контролна 2 (Вулкан 2.1–2.5): Троугао I, углови и конструкције',
      subtitle: 'Провера Главе 2 (обим, једнакокраки, углови, неједнакост и конструкције углова 60°, 120°, 30°, 45°, 75°, 135°).',
      tasks: [
        {
          num: 1, statement: 'У једнакокраком троуглу један унутрашњи угао је 100°. Колико степени износи сваки од преостала два угла на основици?',
          step1Label: 'Корак 1: Где мора стајати угао од 100°?',
          step1Options: [
            { val: 'ok', text: 'При врху (јер два угла од 100° дају 200° > 180°)' },
            { val: 'bad1', text: 'На основици' },
            { val: 'bad2', text: 'Изван троугла' }
          ],
          step2Label: 'Корак 2: Како добијамо углове на основици?',
          step2Options: [
            { val: 'ok', text: '(180° − 100°) : 2' },
            { val: 'bad1', text: '180° − 100° = 80° сваки' },
            { val: 'bad2', text: '360° : 4' }
          ],
          answerVal: 40, answerUnit: '°', altAnswers: [], unitChoices: ['°', 'cm', 'cm²'],
          fullSolutionHtml: '<code>(180° − 100°) : 2 = 80° : 2 = <strong>40°</strong></code>.',
          trick: 'Угао ≥ 90° у једнакокраком троуглу је УВЕК при врху!'
        },
        {
          num: 2, statement: 'У троуглу ABC је α₁ + β₁ = 210° и β₁ + γ₁ = 220°. Израчунај унутрашњи угао β (у °)!',
          step1Label: 'Корак 1: Колико је α₁ + β₁ + γ₁?',
          step1Options: [
            { val: 'ok', text: '360° → γ₁ = 360 − 210 = 150°, па је β₁ = 220 − 150 = 70°' },
            { val: 'bad1', text: '180°' },
            { val: 'bad2', text: '90°' }
          ],
          step2Label: 'Корак 2: Како од спољашњег β₁ = 70° добијамо унутрашњи β?',
          step2Options: [
            { val: 'ok', text: 'β = 180° − β₁ = 180° − 70°' },
            { val: 'bad1', text: 'β = 360° − 70°' },
            { val: 'bad2', text: 'β = 70° : 2' }
          ],
          answerVal: 110, answerUnit: '°', altAnswers: [], unitChoices: ['°', 'cm', 'cm²'],
          fullSolutionHtml: 'γ₁ = 150°, α₁ = 140°, β₁ = 70° → <code>β = 180° − 70° = <strong>110°</strong></code> (тупоугли!).',
          trick: 'Збир спољашњих углова је 360°, а β + β₁ = 180°!'
        },
        {
          num: 3, statement: 'Конструисали смо шестаром и лењиром угао од 90° и угао од 45° надовезан на њега (Вулкан 2.5). Колико степени износи збирни конструисани угао?',
          step1Label: 'Корак 1: Како шестаром добијамо угао од 45°?',
          step1Options: [
            { val: 'ok', text: 'Симетралом правог угла (90° : 2 = 45°)' },
            { val: 'bad1', text: 'Симетралом угла од 60° (даје 30°)' },
            { val: 'bad2', text: 'Не може се конструисати шестаром' }
          ],
          step2Label: 'Корак 2: Који угао НЕ може шестаром да се конструише?',
          step2Options: [
            { val: 'ok', text: '20°, 40° и 50° се не могу конструисати само шестаром' },
            { val: 'bad1', text: '60° и 75°' },
            { val: 'bad2', text: '30° и 120°' }
          ],
          answerVal: 135, answerUnit: '°', altAnswers: [], unitChoices: ['°', 'cm', 'cm²'],
          fullSolutionHtml: '<code>90° + 45° = <strong>135°</strong></code> — један од шест кључних конструктивних углова у Вулкан 2.5!',
          trick: '90° + 45° = 135° · 60° + 15° = 75°!'
        }
      ]
    },
    ch3: {
      title: 'Контролна 3: Рационални бројеви I & Једначине',
      subtitle: 'Провера Главе 3 (разломци, текстуални задаци и неједначине — стр. 128).',
      tasks: [
        {
          num: 1, statement: 'Ако 3,2 kg јабука кошта 160 динара, колико динара кошта 1,8 kg тих јабука (стр. 128)?',
          step1Label: 'Корак 1: Колика је цена 1 kg?',
          step1Options: [
            { val: 'ok', text: '160 : 3,2 = 50 дин./kg' },
            { val: 'bad1', text: '160 · 3,2' },
            { val: 'bad2', text: '160 − 3,2' }
          ],
          step2Label: 'Корак 2: Колико кошта 1,8 kg?',
          step2Options: [
            { val: 'ok', text: '1,8 · 50 = 90 дин.' },
            { val: 'bad1', text: '50 : 1,8' },
            { val: 'bad2', text: '1,8 + 50' }
          ],
          answerVal: 90, answerUnit: 'дин.', altAnswers: [], unitChoices: ['дин.', 'kg', 'cm'],
          fullSolutionHtml: '1 kg = 160 : 3,2 = 50 дин. → 1,8 kg = 1,8 · 50 = <strong>90 динара</strong>!',
          trick: 'Прво израчунај цену за 1 kg, па помножи!'
        },
        {
          num: 2, statement: 'Од 1000 kg сувих печурки (које имају 1/4 воде и 3/4 суве материје), колико kg СВЕЖИХ печурки (у којима је сува материја 1/5) је било потребно (стр. 128)?',
          step1Label: 'Корак 1: Колико kg чисте суве материје има у 1000 kg сувих печурки?',
          step1Options: [
            { val: 'ok', text: '3/4 од 1000 kg = 750 kg суве материје' },
            { val: 'bad1', text: '250 kg' },
            { val: 'bad2', text: '100 kg' }
          ],
          step2Label: 'Корак 2: Те исте суве материје има 1/5 у свежим → (1/5)·x = 750!',
          step2Options: [
            { val: 'ok', text: 'x = 750 · 5' },
            { val: 'bad1', text: 'x = 750 : 5' },
            { val: 'bad2', text: 'x = 750 + 5' }
          ],
          answerVal: 3750, answerUnit: 'kg', altAnswers: [], unitChoices: ['kg', 'дин.', '°'],
          fullSolutionHtml: 'Сува материја (не испарава!) је <code>3/4 · 1000 = 750 kg</code>. У свежим печуркама <code>1/5 · x = 750 → x = <strong>3750 kg</strong></code>!',
          trick: 'Сува материја остаје ИСТА при сушењу — само вода испарава!'
        }
      ]
    },
    ch4: {
      title: 'Контролна 4 (Вулкан 4.1–4.5): Конструкције, симетрија и подударност',
      subtitle: 'Провера Главе 4 (конструкције троугла, ставови подударности, симетрија, описана/уписана кружница).',
      tasks: [
        {
          num: 1, statement: 'У једнакокраком △ABC краци су AC = BC = 10 cm, а основица AB = 8 cm. Симетрала угла ∠ACB сече основицу AB у тачки M. Колика је дужина BM?',
          step1Label: 'Корак 1: Зашто су △ACM и △BCM подударни?',
          step1Options: [
            { val: 'ok', text: 'СУС: AC=BC, CM=CM, ∠ACM=∠BCM (па је AM = BM!)' },
            { val: 'bad1', text: 'Нису подударни' },
            { val: 'bad2', text: 'M дели AB у односу 1 : 7' }
          ],
          step2Label: 'Корак 2: Колико је BM = AB / 2?',
          step2Options: [
            { val: 'ok', text: '8 : 2 = 4 cm' },
            { val: 'bad1', text: '10 : 2 = 5 cm' },
            { val: 'bad2', text: '8 · 2 = 16 cm' }
          ],
          answerVal: 4, answerUnit: 'cm', altAnswers: [], unitChoices: ['cm', '°', 'cm²'],
          fullSolutionHtml: 'Симетрала угла при врху једнакокраког троугла полови основицу → <code>BM = 8 / 2 = <strong>4 cm</strong></code>!',
          trick: 'Симетрала угла при врху = висина = тежишна дуж!'
        },
        {
          num: 2, statement: 'Правоугли троугао △ABC има хипотенузу c = 18 cm. Колико центиметара износи полупречник ОПИСАНЕ кружнице R (Вулкан 4.5)?',
          step1Label: 'Корак 1: Где лежи центар описане кружнице правоуглог троугла?',
          step1Options: [
            { val: 'ok', text: 'Тачно на средишту хипотенузе c (R = c / 2)' },
            { val: 'bad1', text: 'У пресеку симетрала углова' },
            { val: 'bad2', text: 'Ван хипотенузе без правила' }
          ],
          step2Label: 'Корак 2: Шта важи за троугао добијен осном или централном симетријом (Вулкан 4.3)?',
          step2Options: [
            { val: 'ok', text: 'Симетричан троугао је УВЕК подударан полазном (≅)' },
            { val: 'bad1', text: 'Има два пута мање странице' },
            { val: 'bad2', text: 'Мења збир углова' }
          ],
          answerVal: 9, answerUnit: 'cm', altAnswers: [], unitChoices: ['cm', '°', 'cm²'],
          fullSolutionHtml: '<code>R = c / 2 = 18 / 2 = <strong>9 cm</strong></code>!',
          trick: 'Правоугли △ → центар описане на средини хипотенузе (R = c/2)!'
        }
      ]
    },
    ch5: {
      title: 'Контролна 5: Координате, Пропорција и Проценти',
      subtitle: 'Провера Главе 5 (пропорције, директна/обрнута, мајстори — стр. 186).',
      tasks: [
        {
          num: 1, statement: 'Одреди x из пропорције: x : 7 = 126 : 6 (стр. 186).',
          step1Label: 'Корак 1: Колико је 126 : 6?',
          step1Options: [
            { val: 'ok', text: '21 (па је x : 7 = 21)' },
            { val: 'bad1', text: '120' },
            { val: 'bad2', text: '6' }
          ],
          step2Label: 'Корак 2: Како добијамо x из x : 7 = 21?',
          step2Options: [
            { val: 'ok', text: 'x = 21 · 7' },
            { val: 'bad1', text: 'x = 21 : 7' },
            { val: 'bad2', text: 'x = 21 + 7' }
          ],
          answerVal: 147, answerUnit: 'број', altAnswers: [], unitChoices: ['број', 'cm', '%'],
          fullSolutionHtml: '<code>x : 7 = 21 → x = 21 · 7 = <strong>147</strong></code>.',
          trick: 'Прво скрати разломак с десне стране (126/6 = 21) — лакши рачун!'
        },
        {
          num: 2, statement: 'Ако 3 молера за 4 дана окрече 5 станова, колико станова ће окречити 7 молера за 24 дана (сложена пропорција, стр. 186)?',
          step1Label: 'Корак 1: Колико ће станова 3 молера окречити за 24 дана (6 пута више времена)?',
          step1Options: [
            { val: 'ok', text: '5 · 6 = 30 станова (дакле 1 молер окречи 30 : 3 = 10 станова за 24 дана)' },
            { val: 'bad1', text: 'Само 5 станова' },
            { val: 'bad2', text: '100 станова' }
          ],
          step2Label: 'Корак 2: Онда 7 молера за тих 24 дана?',
          step2Options: [
            { val: 'ok', text: '7 · 10 = 70 станова!' },
            { val: 'bad1', text: '7 + 10 = 17' },
            { val: 'bad2', text: '70 : 7 = 10' }
          ],
          answerVal: 70, answerUnit: 'станова', altAnswers: [], unitChoices: ['станова', 'дана', 'cm'],
          fullSolutionHtml: '3 молера за 24 дана (6× више дана) → 6·5 = 30 станова → 1 молер = 10 станова → 7 молера = <strong>70 станова</strong>!',
          trick: 'Сведи на 1 радника за ново време (24 дана)!'
        }
      ]
    },
    ch6: {
      title: 'Контролна 6 (Вулкан 6.1–6.12): Четвороугао и Вектори',
      subtitle: 'Провера Главе 6 (паралелограм, множење вектора бројем 6.7, средња линија, трапез и делтоид).',
      tasks: [
        {
          num: 1, statement: 'Обим паралелограма је 280 cm, а странице се односе као a : b = 3 : 4. Колико центиметара има дужа страница b?',
          step1Label: 'Корак 1: Колики је полуобим a + b?',
          step1Options: [
            { val: 'ok', text: 'a + b = 280 : 2 = 140 cm' },
            { val: 'bad1', text: '280 cm' },
            { val: 'bad2', text: '70 cm' }
          ],
          step2Label: 'Корак 2: Делимо 140 у размери 3 : 4 (3k + 4k = 7k = 140)?',
          step2Options: [
            { val: 'ok', text: 'k = 20 → b = 4 · 20 = 80 cm (а a = 60 cm)' },
            { val: 'bad1', text: 'b = 100 cm' },
            { val: 'bad2', text: 'b = 20 cm' }
          ],
          answerVal: 80, answerUnit: 'cm', altAnswers: [], unitChoices: ['cm', '°', 'cm²'],
          fullSolutionHtml: '<code>a + b = 140 → 7k = 140 → k = 20 → b = 4·20 = <strong>80 cm</strong></code>!',
          trick: 'Код обима паралелограма УВЕК прво нађи a + b = O / 2!'
        },
        {
          num: 2, statement: 'Вектор →a има интензитет (дужину) 6 cm. Колико центиметара износи дужина вектора −3 · →a (Вулкан 6.7)?',
          step1Label: 'Корак 1: Како број k = −3 делује на смер вектора →a?',
          step1Options: [
            { val: 'ok', text: 'Пошто је −3 < 0, мења смер у СУПРОТАН (и остаје колинеаран)' },
            { val: 'bad1', text: 'Окреће га за 90°' },
            { val: 'bad2', text: 'Има исти смер као →a' }
          ],
          step2Label: 'Корак 2: Колика је дужина (интензитет) вектора k·→a?',
          step2Options: [
            { val: 'ok', text: '|k| · |→a| = 3 · 6 (интензитет је увек ≥ 0!)' },
            { val: 'bad1', text: '−18 cm' },
            { val: 'bad2', text: '6 : 3 = 2 cm' }
          ],
          answerVal: 18, answerUnit: 'cm', altAnswers: [], unitChoices: ['cm', '°', 'cm²'],
          fullSolutionHtml: 'Интензитет вектора је увек позитиван број: <code>|−3·→a| = 3 · 6 = <strong>18 cm</strong></code> (само је смер супротан од →a)!',
          trick: 'Минус испред вектора мења СМЕР, док је дужина |k|·|a| ≥ 0!'
        }
      ]
    },
    ch7: {
      title: 'Контролна 7: Површине фигура (P)',
      subtitle: 'Провера Главе 7 (поплочавање, ромб 30°, трапез, средња линија и делтоид — стр. 256).',
      tasks: [
        {
          num: 1, statement: 'Површина △ABC је P = 130 cm² (AB = 10 cm, висина 26 cm). Повучена је средња линија MN (M на AC, N на BC). Колика је површина отсеченог трапеза ABNM (стр. 256)?',
          step1Label: 'Корак 1: Колико су основица и висина малог горњег троугла MNC у односу на △ABC?',
          step1Options: [
            { val: 'ok', text: 'MN = AB/2 и висина му је h/2 → површина △MNC је 4 пута мања (1/4 од 130 = 32,5 cm²)' },
            { val: 'bad1', text: 'Половина од 130 = 65 cm²' },
            { val: 'bad2', text: 'Иста као △ABC' }
          ],
          step2Label: 'Корак 2: Колико остаје за трапез ABNM?',
          step2Options: [
            { val: 'ok', text: 'P_ABNM = 130 − 32,5 = 97,5 cm²' },
            { val: 'bad1', text: '130 + 32,5' },
            { val: 'bad2', text: '32,5 cm²' }
          ],
          answerVal: 97.5, answerUnit: 'cm²', altAnswers: [], unitChoices: ['cm²', 'cm', 'a'],
          fullSolutionHtml: '<code>P_△MNC = 1/4 · 130 = 32,5 cm²</code> → <code>P_ABNM = 130 − 32,5 = <strong>97,5 cm²</strong></code>!',
          trick: 'Средња линија дели троугао на 4 подударна дела: горе 1 део, доле трапез од 3 дела (3/4 укупне површине)!'
        },
        {
          num: 2, statement: 'На дијагоналама делтоида (површине 1200 cm²) знамо да су мерни бројеви два узастопна парна броја већа од 40 (стр. 256: BD = 50 cm). Колика је краћа дијагонала AC?',
          step1Label: 'Корак 1: Која формула важи за делтоид?',
          step1Options: [
            { val: 'ok', text: 'P = (AC · BD) / 2 → AC · BD = 2 · 1200 = 2400' },
            { val: 'bad1', text: 'P = AC + BD' },
            { val: 'bad2', text: 'P = AC · BD (без ÷2)' }
          ],
          step2Label: 'Корак 2: Пошто је BD = 50, а AC · BD = 2400?',
          step2Options: [
            { val: 'ok', text: 'AC = 2400 : 50 = 48 cm (узастопни парни 48 и 50!)' },
            { val: 'bad1', text: 'AC = 12 cm' },
            { val: 'bad2', text: 'AC = 100 cm' }
          ],
          answerVal: 48, answerUnit: 'cm', altAnswers: [], unitChoices: ['cm', 'cm²', '°'],
          fullSolutionHtml: '<code>48 · 50 / 2 = 1200 cm² → <strong>AC = 48 cm</strong></code>!',
          trick: 'Код P = (d₁·d₂)/2 производ дијагонала је увек 2·P!'
        }
      ]
    }
  };

  var _state = {};

  function renderKontrolniView(hostEl, opts) {
    var activeChKey = (opts && opts.chapterKey && EXAM_CONFIGS[opts.chapterKey]) ? opts.chapterKey : 'ch2';
    var onBackHome = (opts && opts.onBackHome) ? opts.onBackHome : function () {};
    var onGradeSaved = (opts && opts.onGradeSaved) ? opts.onGradeSaved : function () {};
    var cfg = EXAM_CONFIGS[activeChKey];

    if (!_state[activeChKey]) {
      _state[activeChKey] = cfg.tasks.map(function () { return { s1: null, s2: null, ans: '', unit: null, checked: false, ok: false }; });
    }
    var st = _state[activeChKey];

    var tabHtml = Object.keys(EXAM_CONFIGS).map(function (k) {
      return '<button class="btn ' + (k === activeChKey ? 'btn-coral' : 'btn-soft') + ' btn-sm k-tab-btn" data-k="' + k + '">' + EXAM_CONFIGS[k].title.split(':')[0] + '</button>';
    }).join('');

    var tasksHtml = cfg.tasks.map(function (t, idx) {
      var ts = st[idx];
      var s1Html = t.step1Options.map(function (o) {
        return '<button class="opt-btn ' + (ts.s1 === o.val ? 'selected' : '') + '" data-step="1" data-idx="' + idx + '" data-val="' + o.val + '">' + o.text + '</button>';
      }).join('');
      var s2Html = t.step2Options.map(function (o) {
        return '<button class="opt-btn ' + (ts.s2 === o.val ? 'selected' : '') + '" data-step="2" data-idx="' + idx + '" data-val="' + o.val + '">' + o.text + '</button>';
      }).join('');
      var unitHtml = t.unitChoices.map(function (u) {
        var active = (ts.unit || t.unitChoices[0]) === u;
        return '<button class="opt-btn ' + (active ? 'selected' : '') + '" style="padding:8px 14px;display:inline-flex;width:auto;" data-step="u" data-idx="' + idx + '" data-val="' + u + '">' + u + '</button>';
      }).join('');

      return '<div class="quiz-card k-task-card" id="k-card-' + idx + '">' +
        '<div class="q-badge">Задатак ' + t.num + ' / ' + cfg.tasks.length + '</div>' +
        '<div class="q-text">' + t.statement + '</div>' +
        '<div style="margin:10px 0;"><strong style="font-size:0.9rem;color:var(--teal-dark);">' + t.step1Label + '</strong><div class="options-grid" style="margin-top:6px;">' + s1Html + '</div></div>' +
        '<div style="margin:10px 0;"><strong style="font-size:0.9rem;color:var(--teal-dark);">' + t.step2Label + '</strong><div class="options-grid" style="margin-top:6px;">' + s2Html + '</div></div>' +
        '<div class="num-input-row" style="margin-top:12px;">' +
          '<input type="text" class="k-ans-inp" data-idx="' + idx + '" value="' + (ts.ans || '') + '" placeholder="Упиши број..." />' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + unitHtml + '</div>' +
          '<button class="btn btn-primary btn-sm k-check-one" data-idx="' + idx + '">Провери</button>' +
        '</div>' +
        '<div class="feedback-box ' + (ts.checked ? (ts.ok ? 'show good' : 'show bad') : '') + '" id="k-fb-' + idx + '">' +
          (ts.checked ? (ts.ok ? '<strong>Браво Нађа! 🌟</strong> ' + t.fullSolutionHtml : '<strong>Погледај поступак:</strong> ' + t.fullSolutionHtml + '<br><em>Савет: ' + t.trick + '</em>') : '') +
        '</div>' +
      '</div>';
    }).join('');

    hostEl.innerHTML =
      '<div class="lesson-toolbar"><button class="btn btn-soft btn-sm" id="k-back-home">← Назад на све области</button>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + tabHtml + '</div></div>' +
      '<section class="lesson-hero" style="margin-bottom:20px;">' +
        '<span class="hero-tag">📝 Контролна вежба</span>' +
        '<h1>' + cfg.title + '</h1>' +
        '<p>' + cfg.subtitle + '</p>' +
        '<div class="hero-cta-row"><button class="btn btn-coral" id="k-grade-all">📊 Оцени контролну (1–5)</button>' +
        '<button class="btn btn-soft" id="k-reset">🔄 Поново</button></div>' +
        '<div id="k-summary" style="margin-top:14px;"></div>' +
      '</section>' +
      '<div class="kontrolni-grid">' + tasksHtml + '</div>';

    hostEl.querySelector('#k-back-home').addEventListener('click', onBackHome);
    hostEl.querySelectorAll('.k-tab-btn').forEach(function (b) {
      b.addEventListener('click', function () { renderKontrolniView(hostEl, { chapterKey: b.dataset.k, onBackHome: onBackHome, onGradeSaved: onGradeSaved }); });
    });

    hostEl.querySelectorAll('.k-task-card .opt-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = Number(b.dataset.idx), step = b.dataset.step;
        if (step === '1') st[idx].s1 = b.dataset.val;
        if (step === '2') st[idx].s2 = b.dataset.val;
        if (step === 'u') st[idx].unit = b.dataset.val;
        b.parentElement.querySelectorAll('.opt-btn').forEach(function (x) { x.classList.remove('selected'); });
        b.classList.add('selected');
      });
    });

    hostEl.querySelectorAll('.k-ans-inp').forEach(function (inp) {
      inp.addEventListener('input', function () { st[Number(inp.dataset.idx)].ans = inp.value; });
    });

    function evalOne(idx, cel) {
      var t = cfg.tasks[idx], ts = st[idx];
      var raw = String(ts.ans || '').trim().replace(',', '.').replace(/[^\d.\-]/g, '');
      var num = parseFloat(raw);
      var numOk = !isNaN(num) && Math.abs(num - t.answerVal) <= 0.15;
      var uSel = ts.unit || t.unitChoices[0];
      var allOk = numOk && ts.s1 === 'ok' && ts.s2 === 'ok' && uSel === t.answerUnit;
      ts.checked = true; ts.ok = allOk;
      var fb = hostEl.querySelector('#k-fb-' + idx);
      fb.className = 'feedback-box show ' + (allOk ? 'good' : 'bad');
      fb.innerHTML = allOk
        ? '<strong>Браво Нађа! 🌟 Поступак, број и јединица су тачни!</strong><br>' + t.fullSolutionHtml
        : '<strong>Провери поступак, број или јединицу:</strong><br>' + t.fullSolutionHtml + '<br><em>Трик: ' + t.trick + '</em>';
      if (cel && window.Celebrate) {
        if (allOk) window.Celebrate.celebrateAnswer('Тачан задатак ' + t.num + '! 🌟', '+20 звездица!', true);
        else window.Celebrate.playGentleHintTone();
      }
      return allOk;
    }

    hostEl.querySelectorAll('.k-check-one').forEach(function (b) {
      b.addEventListener('click', function () { evalOne(Number(b.dataset.idx), true); });
    });

    hostEl.querySelector('#k-grade-all').addEventListener('click', function () {
      var c = 0;
      cfg.tasks.forEach(function (_, idx) { if (evalOne(idx, false)) c++; });
      var grade = Math.max(1, Math.round(1 + 4 * (c / cfg.tasks.length)));
      onGradeSaved(activeChKey, grade, c, cfg.tasks.length);
      hostEl.querySelector('#k-summary').innerHTML = '<div class="feedback-box show ' + (grade >= 4 ? 'good' : 'bad') + '"><strong>Резултат: ' + c + ' / ' + cfg.tasks.length + ' · Оцена: ' + grade + '</strong></div>';
      if (grade >= 4 && window.Celebrate) window.Celebrate.showVictoryModal('БРАВО НАЂА! Оцена ' + grade + '! 🏆', 'Одлично си решила контролну из Математике!', onBackHome);
    });

    hostEl.querySelector('#k-reset').addEventListener('click', function () {
      delete _state[activeChKey];
      renderKontrolniView(hostEl, { chapterKey: activeChKey, onBackHome: onBackHome, onGradeSaved: onGradeSaved });
    });

    if (window.Translit) window.Translit.applyToNode(hostEl);
  }

  return { renderKontrolniView: renderKontrolniView, EXAM_CONFIGS: EXAM_CONFIGS };
})();
