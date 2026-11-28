/**
 * MATEMATIKA 6 — Kompletan kurikulum po udzbeniku VULKAN ZNANJE (Matematika 6)
 * 7 glava · 49 nastavnih jedinica (str. 6–382) · 15 interaktivnih modula · 7 kontrolnih vezbi
 */
window.SUBJECT_CONFIG = {
  key: 'nadja_matematika6_v1',
  subjectName: 'Математика',
  gradeLabel: '6. разред',
  badge: '📐 МАТЕМАТИКА 6 · УЏБЕНИК ВУЛКАН ЗНАЊЕ (1.1–7.6)',
  heroTitle: 'Реши бројеве, троуглове, четвороуглове и површине по Вулкан књизи!',
  heroDesc: 'Комплетан распоред по уџбенику <strong>Математика 6 (Вулкан знање)</strong>: свих <strong>7 глава (стр. 6–382)</strong> и <strong>15 интерактивних модула</strong> — од целих бројева и конструкција углова, преко Q, подударности, пропорција и вектора, до свих формула површине и Контролних 1–7!',
  heroImage: 'media/math-hero.jpg',
  heroVideo: 'media/hero-video.mp4',
  heroCaption: 'МАТЕМАТИЧКА РАДИОНИЦА СА НАЂОМ · ВУЛКАН 6 📐',
  formulaDrawerTitle: '📐 Све математичке формуле 6. разреда (Вулкан)',
  sidebarIcon: '📐',
  featuredChapter: 'ch2'
};

window.BookIndex = (function () {
  var LESSONS = [];

  var CHAPTERS = [
    {
      id: 'ch1', num: 1, icon: '🔢', color: '#4f46e5', accentClass: 'ch-indigo', hotBadge: 'Вулкан 1.1–1.9 · стр. 6–61',
      shortTitle: 'Цели бројеви (Z)',
      title: 'Глава 1: Цели бројеви (1.1–1.9)',
      subtitle: 'Скуп Z, бројевна права, супротни и |n|, поређење, сабирање/одузимање, множење/дељење и изрази са целим бројевима (стр. 6–61).',
      image: 'media/math-integers.jpg', hasKontrolni: true, kontrolniKey: 'ch1',
      sidebarFormulas: [
        ['|n| = |-n| ≥ 0 | a − (−b) = a + b', '(−)·(−) = + | (−)·(+) = −'],
        ['Испред (−) заграде мења све знаке!', 'Дељење нулом НИЈЕ дозвољено!']
      ]
    },
    {
      id: 'ch2', num: 2, icon: '🔺', color: '#0891b2', accentClass: 'ch-cyan', hotBadge: 'Вулкан 2.1–2.5 · стр. 62–99',
      shortTitle: 'Троугао (први део)',
      title: 'Глава 2: Троугао — први део (2.1–2.5)',
      subtitle: 'Појам и обим троугла, једнакокраки и висина, збир углова (180°/360°), неједнакост |a−b|<c<a+b и конструкције углова 60°, 120°, 30°, 45°, 75°, 135° (стр. 62–99).',
      image: 'media/math-triangle.jpg', hasKontrolni: true, kontrolniKey: 'ch2',
      sidebarFormulas: [
        ['α + β + γ = 180° | α₁ + β₁ + γ₁ = 360° | α₁ = β + γ', 'Троугао постоји ⟺ a + b > c (две краће > најдужа)'],
        ['Углови шестаром: 60°, 120°, 30°, 45°, 75°, 135°']
      ]
    },
    {
      id: 'ch3', num: 3, icon: '⚖️', color: '#7c3aed', accentClass: 'ch-violet', hotBadge: 'Вулкан 3.1–3.8 · стр. 100–173',
      shortTitle: 'Рационални бројеви (I део)',
      title: 'Глава 3: Рационални бројеви — први део (3.1–3.8)',
      subtitle: 'Скуп Q на оси, поређење, све 4 операције, изрази са рационалним бројевима, линеарне једначине и неједначине (стр. 100–173).',
      image: 'media/math-fractions.jpg', hasKontrolni: true, kontrolniKey: 'ch3',
      sidebarFormulas: [
        ['(a/b):(c/d) = (a/b)·(d/c)', 'Унакрсно: a/c ≥ b/d ⟺ ad ≥ bc'],
        ['Неједначина ·(негативни) ⇒ ЗНАК СЕ ОКРЕЋЕ!']
      ]
    },
    {
      id: 'ch4', num: 4, icon: '🧭', color: '#059669', accentClass: 'ch-emerald', hotBadge: 'Вулкан 4.1–4.5 · стр. 174–219',
      shortTitle: 'Троугао (други део)',
      title: 'Глава 4: Троугао — други део (4.1–4.5)',
      subtitle: 'Основне конструкције троуглова (СУС/УСУ/ССС/ССУ), ставови подударности, централна и осна симетрија, описана и уписана кружница (стр. 174–219).',
      image: 'media/math-compass.jpg', hasKontrolni: true, kontrolniKey: 'ch4',
      sidebarFormulas: [
        ['4 става: СУС · УСУ · ССС · ССУ (наспрам ВЕЋЕ!)', 'Осна и централна симетрија чувају облик и величину (≅)'],
        ['Правоугли △: центар описане = средиште хипотенузе (R = c/2)']
      ]
    },
    {
      id: 'ch5', num: 5, icon: '📈', color: '#e11d48', accentClass: 'ch-rose', hotBadge: 'Вулкан 5.1–5.4 · стр. 220–266',
      shortTitle: 'Рационални бројеви (II део)',
      title: 'Глава 5: Рационални бројеви — други део (5.1–5.4)',
      subtitle: 'Правоугли координатни систем, зависне величине и графици, размере, пропорције и проценти, директна и обрнута пропорционалност (стр. 220–266).',
      image: 'media/math-coords.jpg', hasKontrolni: true, kontrolniKey: 'ch5',
      sidebarFormulas: [
        ['Директна: y = k·x (права кроз O)', 'Обрнута: y = k/x (x·y = k)'],
        ['Пропорција: a : b = c : d ⟹ a·d = b·c']
      ]
    },
    {
      id: 'ch6', num: 6, icon: '🔷', color: '#d97706', accentClass: 'ch-gold', hotBadge: 'Вулкан 6.1–6.12 · стр. 268–342',
      shortTitle: 'Четвороугао и Вектори',
      title: 'Глава 6: Четвороугао (6.1–6.12)',
      subtitle: 'Збир углова 360°, паралелограм/правоугаоник/ромб/квадрат и конструкције, сабирање/одузимање и множење вектора бројем, средња линија △ и трапеза, делтоид (стр. 268–342).',
      image: 'media/math-quads.jpg', hasKontrolni: true, kontrolniKey: 'ch6',
      sidebarFormulas: [
        ['α+β+γ+δ = 360° | Средња лин. △: m = a/2 | Трапез: m = (a+b)/2', 'Вектори: →AB + →BC = →AC | k·→a (k<0 обрће смер!)']
      ]
    },
    {
      id: 'ch7', num: 7, icon: '📏', color: '#0284c7', accentClass: 'ch-sky', hotBadge: 'Вулкан 7.1–7.6 · стр. 344–382',
      shortTitle: 'Површина фигура (P)',
      title: 'Глава 7: Површина четвороугла и троугла (7.1–7.6)',
      subtitle: 'Појам P, правоугаоник и квадрат, једнакост P подударних фигура, P паралелограма, троугла, трапеза и четвороугла са нормалним дијагоналама (стр. 344–382).',
      image: 'media/math-area.jpg', hasKontrolni: true, kontrolniKey: 'ch7',
      sidebarFormulas: [
        ['P△ = (a · hₐ) / 2 | P□ = a·b | Pпарал = a·hₐ', 'Pтрапез = ((a+b)/2)·h = m·h | P(AC⊥BD) = (d₁·d₂)/2']
      ]
    }
  ];

  function registerLessons(list) {
    list.forEach(function (item) {
      LESSONS.push(item);
      var ch = getChapter(item.chapterId);
      if (ch) {
        if (!ch.lessons) ch.lessons = [];
        ch.lessons.push(item);
      }
    });
  }
  function getChapter(id) { return CHAPTERS.find(function (c) { return c.id === id; }) || null; }
  function getLesson(id) { return LESSONS.find(function (l) { return l.id === id; }) || null; }
  function getChapterOfLesson(id) { var l = getLesson(id); return l ? getChapter(l.chapterId) : null; }
  function getNextLesson(id) { var i = LESSONS.findIndex(function (l) { return l.id === id; }); return (i >= 0 && i < LESSONS.length - 1) ? LESSONS[i + 1] : null; }
  function getPrevLesson(id) { var i = LESSONS.findIndex(function (l) { return l.id === id; }); return i > 0 ? LESSONS[i - 1] : null; }
  function getNextInChapter(id) {
    var cur = getLesson(id), ch = cur ? getChapter(cur.chapterId) : null;
    if (!ch || !ch.lessons) return null;
    var i = ch.lessons.findIndex(function (l) { return l.id === id; });
    return (i >= 0 && i < ch.lessons.length - 1) ? ch.lessons[i + 1] : null;
  }
  function getPrevInChapter(id) {
    var cur = getLesson(id), ch = cur ? getChapter(cur.chapterId) : null;
    if (!ch || !ch.lessons) return null;
    var i = ch.lessons.findIndex(function (l) { return l.id === id; });
    return i > 0 ? ch.lessons[i - 1] : null;
  }

  return {
    CHAPTERS: CHAPTERS, ALL_LESSONS: LESSONS, registerLessons: registerLessons,
    getChapter: getChapter, getLesson: getLesson, getChapterOfLesson: getChapterOfLesson,
    getNextLesson: getNextLesson, getPrevLesson: getPrevLesson,
    getNextInChapter: getNextInChapter, getPrevInChapter: getPrevInChapter
  };
})();
