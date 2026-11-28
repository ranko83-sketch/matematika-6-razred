/**
 * MATEMATIKA 6 — Kompletan kurikulum (Kavic, Antonic, Andric — ArhiKnjiga / Alek Kavcic 2024)
 * 7 glava · 14 interaktivnih lekcija · 7 kontrolnih vezbi
 */
window.SUBJECT_CONFIG = {
  key: 'nadja_matematika6_v1',
  subjectName: 'Математика',
  gradeLabel: '6. разред',
  badge: '📐 МАТЕМАТИКА ЗА 6. РАЗРЕД · ЦЕЛА КЊИГА',
  heroTitle: 'Реши бројеве, једначине, троуглове и површине кроз игру!',
  heroDesc: 'Свих <strong>7 глава уџбеника</strong> подељено је у <strong>14 практичних лекција</strong> — са живом бројевном правом, клацкалицом за једначине, геометријским конструкцијама (СУС/УСУ/ССС), Декартовим системом, векторима и Контролним вежбама 1–7!',
  heroImage: 'media/math-hero.jpg',
  heroVideo: 'media/hero-video.mp4',
  heroCaption: 'МАТЕМАТИЧКА РАДИОНИЦА СА НАЂОМ 📐',
  formulaDrawerTitle: '📐 Све математичке формуле 6. разреда',
  sidebarIcon: '📐',
  featuredChapter: 'ch2'
};

window.BookIndex = (function () {
  var LESSONS = [];

  var CHAPTERS = [
    {
      id: 'ch1', num: 1, icon: '🔢', color: '#4f46e5', accentClass: 'ch-indigo',
      shortTitle: 'Цели бројеви (Z)',
      title: 'Глава 1: Скуп целих бројева, апсолутна вредност и рачунске операције',
      subtitle: 'Негативни бројеви, бројевна права, супротни и |n|, поређење, сабирање/одузимање, заграде, множење и дељење целих бројева.',
      image: 'media/math-integers.jpg', hasKontrolni: true, kontrolniKey: 'ch1',
      sidebarFormulas: [
        ['|n| = |-n| ≥ 0 | a − (−b) = a + b', '(−)·(−) = + | (−)·(+) = −'],
        ['Испред (−) заграде мења све знаке!', 'Дељење нулом НИЈЕ дозвољено!']
      ]
    },
    {
      id: 'ch2', num: 2, icon: '🔺', color: '#0891b2', accentClass: 'ch-cyan', hotBadge: 'Углови + Неједнакост',
      shortTitle: 'Троугао I (углови и странице)',
      title: 'Глава 2: Елементи троугла, унутрашњи/спољашњи углови и неједнакости',
      subtitle: 'Обим O = a+b+c, α+β+γ = 180°, α₁+β₁+γ₁ = 360°, α₁ = β+γ, једнакокраки и 30°–60°–90°, и провера постојања троугла |a−b| < c < a+b.',
      image: 'media/math-triangle.jpg', hasKontrolni: true, kontrolniKey: 'ch2',
      sidebarFormulas: [
        ['α + β + γ = 180° | α₁ + β₁ + γ₁ = 360°', 'Спољашњи: α₁ = β + γ'],
        ['Троугао постоји ⟺ a + b > c (две краће > најдужа)']
      ]
    },
    {
      id: 'ch3', num: 3, icon: '⚖️', color: '#7c3aed', accentClass: 'ch-violet', hotBadge: 'Разломци + Клацкалица',
      shortTitle: 'Рационални бројеви I и Једначине',
      title: 'Глава 3: Скуп Q, операције, изрази, једначине и неједначине (клацкалица)',
      subtitle: 'Разломци и децимални бројеви, реципрочни, двојни разломци, једначине на теразијама и неједначине (пази: множење/дељење негативним бројем ОБРЋЕ знак!).',
      image: 'media/math-fractions.jpg', hasKontrolni: true, kontrolniKey: 'ch3',
      sidebarFormulas: [
        ['(a/b):(c/d) = (a/b)·(d/c)', 'Унакрсно: a/c ≥ b/d ⟺ ad ≥ bc'],
        ['Неједначина ·(негативни) ⇒ ЗНАК СЕ ОКРЕЋЕ!']
      ]
    },
    {
      id: 'ch4', num: 4, icon: '🧭', color: '#059669', accentClass: 'ch-emerald',
      shortTitle: 'Троугао II (Конструкције & Подударност)',
      title: 'Глава 4: Шестар/лењир, 4 става подударности, описана и уписана кружница',
      subtitle: 'Симетрала дужи и угла (30°, 45°, 75°, 135°), ставови СУС, УСУ, ССС, ССУ (наспрам веће!), центар описане (средиште хипотенузе!) и уписане кружнице.',
      image: 'media/math-compass.jpg', hasKontrolni: true, kontrolniKey: 'ch4',
      sidebarFormulas: [
        ['4 става: СУС · УСУ · ССС · ССУ (наспрам ВЕЋЕ!)', 'У правоуглом △: центар описане = средиште хипотенузе (R = c/2)']
      ]
    },
    {
      id: 'ch5', num: 5, icon: '📈', color: '#e11d48', accentClass: 'ch-rose',
      shortTitle: 'Координате, Пропорција и Проценти',
      title: 'Глава 5: Координатни систем, директна/обрнута пропорционалност и размера',
      subtitle: 'Квадранти I–IV, растојање тачака, графикони, директна (y = kx), обрнута (xy = k), размера a:b = c:d, проценти, попусти и смеша.',
      image: 'media/math-coords.jpg', hasKontrolni: true, kontrolniKey: 'ch5',
      sidebarFormulas: [
        ['Директна: y = k·x (права кроз O)', 'Обрнута: y = k/x (x·y = k)'],
        ['Пропорција: a : b = c : d ⟹ a·d = b·c']
      ]
    },
    {
      id: 'ch6', num: 6, icon: '🔷', color: '#d97706', accentClass: 'ch-gold',
      shortTitle: 'Четвороугао и Вектори',
      title: 'Глава 6: Углови (360°), паралелограми, вектори, трапез и делтоид',
      subtitle: 'Збир углова 360°, својства паралелограма/правоугаоника/ромба/квадрата, сабирање вектора, средња линија троугла (a/2) и трапеза ((a+b)/2), делтоид.',
      image: 'media/math-quads.jpg', hasKontrolni: true, kontrolniKey: 'ch6',
      sidebarFormulas: [
        ['α+β+γ+δ = 360° | Средња лин. △: m = a/2', 'Трапез: m = (a + b) / 2 | Вектори: →AB + →BC = →AC']
      ]
    },
    {
      id: 'ch7', num: 7, icon: '📏', color: '#0284c7', accentClass: 'ch-sky', hotBadge: 'Све формуле P!',
      shortTitle: 'Површине фигура (P)',
      title: 'Глава 7: Јединице површине и израчунавање P троугла и четвороуглова',
      subtitle: '1 a = 100 m², 1 ha = 100 a, квадрат (a²), правоугаоник (a·b), паралелограм (a·hₐ), троугао (a·hₐ/2), трапез (m·h) и нормалне дијагонале (d₁·d₂/2).',
      image: 'media/math-area.jpg', hasKontrolni: true, kontrolniKey: 'ch7',
      sidebarFormulas: [
        ['P△ = (a · hₐ) / 2 | P□ = a·b | Pпарал = a·hₐ', 'Pтрапез = ((a+b)/2)·h = m·h | Pромб/делт = (d₁·d₂)/2']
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
