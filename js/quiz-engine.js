/* =========================================================
   Interactive End-of-Lesson Quiz Engine (v13 Creative Modes!)
   Supports: mc, number, truefalse, order, match, fillchips
   Features: Streak counter, Hint button, Confetti + Chimes,
             Detailed wrong explanations, Dynamic New-Problems Generator
   ========================================================= */
(function (global) {
  function parseUserNumber(raw) {
    if (raw === null || raw === undefined) return NaN;
    const cleaned = String(raw).trim().replace(/\s+/g, '').replace(',', '.');
    if (cleaned === '') return NaN;
    return Number(cleaned);
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderLessonQuiz(container, lesson, onLessonComplete) {
    let setNumber = 1;
    let isGeneratedSet = false;
    let currentQuestions = lesson.quiz;

    const chapter = global.BookIndex ? global.BookIndex.getChapterOfLesson(lesson.id) : null;
    const nextInCh = global.BookIndex ? global.BookIndex.getNextInChapter(lesson.id) : null;
    const nextAny = global.BookIndex ? global.BookIndex.getNextLesson(lesson.id) : null;
    const partLabel = lesson.partNum ? `${lesson.chapterNum}.${lesson.partNum}` : String(lesson.id);

    function goNextAction() {
      if (nextInCh) {
        global.App.openLesson(nextInCh.id);
      } else if (chapter && chapter.hasKontrolni) {
        global.App.openKontrolni(chapter.kontrolniKey);
      } else if (nextAny) {
        global.App.openLesson(nextAny.id);
      } else {
        global.App.openHome();
      }
    }

    function getNextBtnMeta() {
      if (nextInCh) {
        return { cls: 'btn-primary', label: `Следећи део (${nextInCh.chapterNum}.${nextInCh.partNum}) →` };
      }
      if (chapter && chapter.hasKontrolni) {
        return { cls: 'btn-coral', label: `📝 Контролни за: ${chapter.shortTitle}! →` };
      }
      if (nextAny) {
        return { cls: 'btn-primary', label: `Следећа област (${nextAny.chapterNum}.1) →` };
      }
      return { cls: 'btn-gold', label: '🏆 Назад на почетну мапу' };
    }

    function mountCurrentSet(scrollToQuiz = false) {
      const state = {
        answers: {},
        streak: 0,
        finishedCelebrated: false
      };

      const letters = ['А', 'Б', 'В', 'Г'];

      function generateFreshSet() {
        if (!global.QuizGenerator) return;
        const fresh = global.QuizGenerator.generateLessonQuiz(lesson.id);
        if (fresh && fresh.length > 0) {
          setNumber++;
          isGeneratedSet = true;
          currentQuestions = fresh;
          mountCurrentSet(true);
        }
      }

      function restoreBaseSet() {
        setNumber = 1;
        isGeneratedSet = false;
        currentQuestions = lesson.quiz;
        mountCurrentSet(true);
      }

      function getScore() {
        let ok = 0;
        let answered = 0;
        currentQuestions.forEach((q) => {
          if (state.answers[q.id]) {
            answered++;
            if (state.answers[q.id].correct) ok++;
          }
        });
        return { ok, answered, total: currentQuestions.length };
      }

      function updateHeaderBadge() {
        const { ok, total } = getScore();
        const badge = container.querySelector('.quiz-score-badge');
        if (badge) {
          badge.textContent = Translit.formatText(`Тачно: ${ok} / ${total}`);
        }
        const streakEl = container.querySelector('.quiz-streak-badge');
        if (streakEl) {
          if (state.streak >= 2) {
            streakEl.style.display = 'inline-flex';
            streakEl.textContent = Translit.formatText(`🔥 Низ: ${state.streak}×`);
          } else {
            streakEl.style.display = 'none';
          }
        }
        renderSummaryIfDone();
      }

      function recordAnswer(q, card, isCorrect, userDisplay) {
        if (isCorrect) {
          state.streak++;
          Celebrate.celebrateAnswer();
        } else {
          state.streak = 0;
          Celebrate.playGentleHintTone();
        }
        state.answers[q.id] = { correct: isCorrect, userDisplay };
        renderExplanation(card, q, isCorrect, userDisplay);
        updateHeaderBadge();
      }

      function renderSummaryIfDone() {
        const summaryHost = container.querySelector('#quiz-summary-host');
        if (!summaryHost) return;
        const { ok, answered, total } = getScore();
        if (answered < total) {
          summaryHost.innerHTML = '';
          return;
        }

        const ratio = ok / total;
        const stars = ratio === 1 ? 3 : ratio >= 0.7 ? 2 : 1;
        const wrongQs = currentQuestions.filter((q) => !state.answers[q.id]?.correct);
        const nextMeta = getNextBtnMeta();

        let reviewHtml = '';
        if (wrongQs.length > 0) {
          reviewHtml = `
            <div style="margin-top:14px;">
              <p style="font-weight:800;color:#9f1239;margin:0 0 8px;">📌 Задаци које вреди још једном погледати (${wrongQs.length}):</p>
              ${wrongQs.map((wq, i) => `
                <div style="background:#fff;border:1.5px solid #fda4af;border-radius:14px;padding:12px 14px;margin-bottom:8px;">
                  <div style="font-weight:800;margin-bottom:5px;">${i + 1}. ${wq.text}</div>
                  <div style="font-size:0.92rem;color:#334155;">${wq.explainWrong}</div>
                </div>
              `).join('')}
            </div>
          `;
        } else {
          reviewHtml = `<p style="font-weight:800;color:#047857;margin:8px 0 0;">🎉 Сви задаци у комплету ${setNumber} су решени БЕЗ ГРЕШКЕ!</p>`;
        }

        summaryHost.innerHTML = `
          <div class="quiz-summary-panel">
            <h3>🏁 Резултат дела ${partLabel} (Комплет ${setNumber}): ${ok} од ${total} тачно (${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)})</h3>
            ${reviewHtml}
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
              <button class="btn btn-gold" id="btn-gen-new-after">🎲 Генериши нове задатке (Комплет ${setNumber + 1})</button>
              ${wrongQs.length > 0 ? `<button class="btn btn-soft btn-sm" id="btn-retry-wrong">🔄 Покушај поново нетачне</button>` : ''}
              ${isGeneratedSet ? `<button class="btn btn-soft btn-sm" id="btn-back-base">📘 Врати основне задатке</button>` : ''}
              <button class="btn ${nextMeta.cls}" id="btn-go-next-lesson">${nextMeta.label}</button>
            </div>
          </div>
        `;

        Translit.applyToNode(summaryHost);

        summaryHost.querySelector('#btn-gen-new-after').addEventListener('click', generateFreshSet);
        const backBaseBtn = summaryHost.querySelector('#btn-back-base');
        if (backBaseBtn) backBaseBtn.addEventListener('click', restoreBaseSet);

        const retryWrongBtn = summaryHost.querySelector('#btn-retry-wrong');
        if (retryWrongBtn) {
          retryWrongBtn.addEventListener('click', () => {
            wrongQs.forEach((wq) => {
              delete state.answers[wq.id];
              const card = container.querySelector(`[data-qid="${wq.id}"]`);
              if (card) resetQuestionCard(card, wq);
            });
            state.finishedCelebrated = false;
            updateHeaderBadge();
          });
        }

        summaryHost.querySelector('#btn-go-next-lesson').addEventListener('click', goNextAction);

        if (onLessonComplete) {
          onLessonComplete(lesson.id, stars, ok, total);
        }

        if (!state.finishedCelebrated && ratio >= 0.7) {
          state.finishedCelebrated = true;
          setTimeout(() => {
            Celebrate.showVictoryModal({
              ribbon: ratio === 1 ? '🏆 ЧИСТА ПЕТИЦА!' : '🌟 ОДЛИЧАН НАПРЕДАК!',
              title: ratio === 1 ? 'Браво, Нађа! Све тачно!' : `Супер, Нађа! (${ok}/${total})`,
              message: ratio === 1
                ? `Савршено си савладала „${lesson.shortTitle}“! Можеш генерисати нове задатке или наставити даље.`
                : `Одлично урађено! Погледај објашњења испод или пробај нове задатке.`,
              stars,
              nextLabel: nextMeta.label,
              onNext: goNextAction
            });
          }, 550);
        }
      }

      function renderExplanation(card, q, isCorrect, userDisplay) {
        const expHost = card.querySelector('.q-explanation-host');
        if (!expHost) return;

        card.classList.remove('answered-ok', 'answered-wrong');
        card.classList.add(isCorrect ? 'answered-ok' : 'answered-wrong');

        if (isCorrect) {
          expHost.innerHTML = `
            <div class="explanation-box is-right">
              <div class="explanation-title">✅ Тачно! Браво, Нађа!</div>
              <div>${q.explainRight}</div>
              ${q.trick ? `<div class="explanation-trick">💡 Запамти: ${q.trick}</div>` : ''}
            </div>
          `;
        } else {
          expHost.innerHTML = `
            <div class="explanation-box is-wrong">
              <div class="explanation-title">💡 Није баш тако — хајде да погледамо заједно зашто!</div>
              <div style="font-size:0.9rem;color:#9f1239;margin-bottom:6px;">
                Твој одговор: <strong>${userDisplay}</strong>
              </div>
              <div class="explanation-steps">${q.explainWrong}</div>
              ${q.trick ? `<div class="explanation-trick">🌟 Трик за памћење: ${q.trick}</div>` : ''}
              <div class="explanation-actions">
                <button class="btn btn-soft btn-sm btn-try-again">🔄 Покушај овај задатак поново</button>
              </div>
            </div>
          `;
          const retryBtn = expHost.querySelector('.btn-try-again');
          if (retryBtn) {
            retryBtn.addEventListener('click', () => {
              delete state.answers[q.id];
              resetQuestionCard(card, q);
              updateHeaderBadge();
            });
          }
        }
        Translit.applyToNode(expHost);
      }

      function setupQuestionBody(card, q, idx) {
        const typeBadges = {
          mc: '🔘 Избор',
          number: '🔢 Рачун / Број',
          truefalse: '⚡ Истина или замка',
          order: '📶 Сложи редослед',
          match: '🔗 Повежи парове',
          fillchips: '🧩 Допуни реченицу'
        };
        const hintText = q.hint || q.trick || 'Погледај кључне појмове у картицама изнад!';

        card.innerHTML = `
          <div class="quiz-q-top">
            <span class="quiz-q-num">Задатак ${idx + 1} од ${currentQuestions.length} · ${typeBadges[q.type] || '🎯 Задатак'}</span>
            <button type="button" class="quiz-hint-btn" title="Прикажи мали наговештај">💡 Помоћ</button>
          </div>
          <div class="q-hint-box hidden">${hintText}</div>
          <p class="quiz-q-text">${q.text}</p>
          <div class="q-interactive-host"></div>
          <div class="q-explanation-host"></div>
        `;

        const hintBtn = card.querySelector('.quiz-hint-btn');
        const hintBox = card.querySelector('.q-hint-box');
        if (hintBtn && hintBox) {
          hintBtn.addEventListener('click', () => {
            hintBox.classList.toggle('hidden');
            Translit.applyToNode(hintBox);
          });
        }

        const host = card.querySelector('.q-interactive-host');

        if (q.type === 'mc') {
          host.innerHTML = `
            <div class="quiz-options">
              ${q.options.map((opt, oi) => `
                <button class="quiz-opt-btn" data-oi="${oi}">
                  <span class="quiz-opt-letter">${letters[oi] || (oi + 1)}</span>
                  <span>${opt}</span>
                </button>
              `).join('')}
            </div>
          `;
          host.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const chosen = Number(btn.dataset.oi);
              const isCorrect = chosen === q.correctIndex;
              host.querySelectorAll('.quiz-opt-btn').forEach((b) => { b.disabled = true; });
              btn.classList.add(isCorrect ? 'selected-ok' : 'selected-wrong');
              if (!isCorrect) {
                const rightBtn = host.querySelector(`.quiz-opt-btn[data-oi="${q.correctIndex}"]`);
                if (rightBtn) rightBtn.classList.add('selected-ok');
              }
              recordAnswer(q, card, isCorrect, q.options[chosen]);
            });
          });
        } else if (q.type === 'truefalse') {
          host.innerHTML = `
            <div class="quiz-tf-row">
              <button type="button" class="quiz-tf-btn" data-val="true">✅ ТАЧНО (Истина)</button>
              <button type="button" class="quiz-tf-btn" data-val="false">❌ НЕТАЧНО (Замка)</button>
            </div>
          `;
          host.querySelectorAll('.quiz-tf-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const picked = btn.dataset.val === 'true';
              const isCorrect = picked === Boolean(q.answer);
              host.querySelectorAll('.quiz-tf-btn').forEach((b) => { b.disabled = true; });
              btn.classList.add(isCorrect ? 'selected-ok' : 'selected-wrong');
              if (!isCorrect) {
                const rb = host.querySelector(`.quiz-tf-btn[data-val="${Boolean(q.answer)}"]`);
                if (rb) rb.classList.add('selected-ok');
              }
              recordAnswer(q, card, isCorrect, picked ? 'ТАЧНО' : 'НЕТАЧНО');
            });
          });
        } else if (q.type === 'order') {
          const indexed = q.items.map((txt, origIdx) => ({ txt, origIdx }));
          const pool = shuffleArr(indexed);
          const pickedOrder = [];

          function drawOrder() {
            const slotsHtml = q.items.map((_, sIdx) => {
              const pickedItem = pickedOrder[sIdx];
              return `<button type="button" class="quiz-order-slot ${pickedItem ? 'filled' : ''}" data-sidx="${sIdx}">
                <span class="slot-num">${sIdx + 1}.</span>
                <span>${pickedItem ? pickedItem.txt : 'Изабери корак...'}</span>
              </button>`;
            }).join('');

            const bankHtml = pool.map((it) => {
              const used = pickedOrder.some((p) => p.origIdx === it.origIdx);
              return `<button type="button" class="quiz-order-chip ${used ? 'used' : ''}" data-orig="${it.origIdx}" ${used ? 'disabled' : ''}>${it.txt}</button>`;
            }).join('');

            host.innerHTML = `
              <div class="quiz-order-slots">${slotsHtml}</div>
              <div class="quiz-order-bank">${bankHtml}</div>
              <div class="quiz-creative-actions">
                <button type="button" class="btn btn-soft btn-sm btn-order-undo" ${pickedOrder.length === 0 ? 'disabled' : ''}>↩ Уклони последњи</button>
                <button type="button" class="btn btn-primary btn-sm btn-order-check" ${pickedOrder.length < q.items.length ? 'disabled' : ''}>Провери редослед ✓</button>
              </div>
            `;

            host.querySelectorAll('.quiz-order-chip').forEach((ch) => {
              ch.addEventListener('click', () => {
                const oi = Number(ch.dataset.orig);
                const found = pool.find((x) => x.origIdx === oi);
                if (found && pickedOrder.length < q.items.length) {
                  pickedOrder.push(found);
                  drawOrder();
                }
              });
            });
            host.querySelectorAll('.quiz-order-slot.filled').forEach((sl) => {
              sl.addEventListener('click', () => {
                const si = Number(sl.dataset.sidx);
                pickedOrder.splice(si, 1);
                drawOrder();
              });
            });
            const undoBtn = host.querySelector('.btn-order-undo');
            if (undoBtn) {
              undoBtn.addEventListener('click', () => {
                if (pickedOrder.length > 0) {
                  pickedOrder.pop();
                  drawOrder();
                }
              });
            }
            const chkBtn = host.querySelector('.btn-order-check');
            if (chkBtn) {
              chkBtn.addEventListener('click', () => {
                const isCorrect = pickedOrder.every((p, i) => p.origIdx === i);
                host.querySelectorAll('button').forEach((b) => { b.disabled = true; });
                recordAnswer(q, card, isCorrect, pickedOrder.map((p) => p.txt).join(' → '));
              });
            }
            Translit.applyToNode(host);
          }
          drawOrder();
        } else if (q.type === 'match') {
          const lefts = q.pairs.map((p, i) => ({ txt: p[0], idx: i }));
          const rights = shuffleArr(q.pairs.map((p, i) => ({ txt: p[1], idx: i })));
          let activeLeft = null;
          const pairings = {}; // leftIdx -> rightIdx

          function drawMatch() {
            const leftHtml = lefts.map((l) => {
              const rIdx = pairings[l.idx];
              const isPaired = rIdx !== undefined;
              const isSel = activeLeft === l.idx;
              return `<button type="button" class="quiz-match-item ${isSel ? 'active' : ''} ${isPaired ? 'paired' : ''}" data-side="L" data-lidx="${l.idx}">
                ${isPaired ? `<span class="match-tag">${l.idx + 1}</span>` : ''}
                <span>${l.txt}</span>
              </button>`;
            }).join('');

            const rightHtml = rights.map((r) => {
              const pairedLeftEntry = Object.entries(pairings).find(([, rv]) => rv === r.idx);
              const pairNum = pairedLeftEntry ? Number(pairedLeftEntry[0]) + 1 : null;
              return `<button type="button" class="quiz-match-item ${pairNum ? 'paired' : ''}" data-side="R" data-ridx="${r.idx}">
                ${pairNum ? `<span class="match-tag">${pairNum}</span>` : ''}
                <span>${r.txt}</span>
              </button>`;
            }).join('');

            const allPaired = Object.keys(pairings).length === q.pairs.length;

            host.innerHTML = `
              <div class="quiz-match-hint">Изабери појам лево, па одговарајући пар десно:</div>
              <div class="quiz-match-grid">
                <div class="quiz-match-col">${leftHtml}</div>
                <div class="quiz-match-col">${rightHtml}</div>
              </div>
              <div class="quiz-creative-actions">
                <button type="button" class="btn btn-soft btn-sm btn-match-clear">🔄 Поништи везе</button>
                <button type="button" class="btn btn-primary btn-sm btn-match-check" ${!allPaired ? 'disabled' : ''}>Провери парове ✓</button>
              </div>
            `;

            host.querySelectorAll('[data-side="L"]').forEach((btn) => {
              btn.addEventListener('click', () => {
                activeLeft = Number(btn.dataset.lidx);
                drawMatch();
              });
            });
            host.querySelectorAll('[data-side="R"]').forEach((btn) => {
              btn.addEventListener('click', () => {
                if (activeLeft === null) return;
                const rIdx = Number(btn.dataset.ridx);
                Object.keys(pairings).forEach((lk) => {
                  if (pairings[lk] === rIdx) delete pairings[lk];
                });
                pairings[activeLeft] = rIdx;
                const nextUnpaired = lefts.find((l) => pairings[l.idx] === undefined);
                activeLeft = nextUnpaired ? nextUnpaired.idx : null;
                drawMatch();
              });
            });
            const clrBtn = host.querySelector('.btn-match-clear');
            if (clrBtn) {
              clrBtn.addEventListener('click', () => {
                Object.keys(pairings).forEach((k) => delete pairings[k]);
                activeLeft = 0;
                drawMatch();
              });
            }
            const chkBtn = host.querySelector('.btn-match-check');
            if (chkBtn) {
              chkBtn.addEventListener('click', () => {
                const isCorrect = lefts.every((l) => pairings[l.idx] === l.idx);
                host.querySelectorAll('button').forEach((b) => { b.disabled = true; });
                const disp = lefts.map((l) => {
                  const chosenR = q.pairs[pairings[l.idx]] ? q.pairs[pairings[l.idx]][1] : '?';
                  return `${l.txt} ↔ ${chosenR}`;
                }).join('; ');
                recordAnswer(q, card, isCorrect, disp);
              });
            }
            Translit.applyToNode(host);
          }
          drawMatch();
        } else if (q.type === 'fillchips') {
          const bankItems = shuffleArr(q.bank.map((txt, bi) => ({ txt, bi })));
          const chosen = new Array(q.blanks.length).fill(null);

          function drawFill() {
            const parts = q.template.split('___');
            let sentHtml = '';
            parts.forEach((p, i) => {
              sentHtml += escapeHtml(p);
              if (i < q.blanks.length) {
                const val = chosen[i];
                sentHtml += `<button type="button" class="quiz-blank-slot ${val ? 'filled' : ''}" data-bidx="${i}">${val ? escapeHtml(val.txt) : '_____'}</button>`;
              }
            });

            const bankHtml = bankItems.map((it) => {
              const used = chosen.some((c) => c && c.bi === it.bi);
              return `<button type="button" class="quiz-order-chip ${used ? 'used' : ''}" data-bi="${it.bi}" ${used ? 'disabled' : ''}>${escapeHtml(it.txt)}</button>`;
            }).join('');

            const ready = chosen.every((c) => c !== null);

            host.innerHTML = `
              <div class="quiz-fill-sentence">${sentHtml}</div>
              <div class="quiz-order-bank">${bankHtml}</div>
              <div class="quiz-creative-actions">
                <button type="button" class="btn btn-soft btn-sm btn-fill-clear">🔄 Очисти</button>
                <button type="button" class="btn btn-primary btn-sm btn-fill-check" ${!ready ? 'disabled' : ''}>Провери ✓</button>
              </div>
            `;

            host.querySelectorAll('.quiz-order-chip').forEach((ch) => {
              ch.addEventListener('click', () => {
                const bi = Number(ch.dataset.bi);
                const emptySlot = chosen.findIndex((c) => c === null);
                if (emptySlot >= 0) {
                  chosen[emptySlot] = bankItems.find((x) => x.bi === bi);
                  drawFill();
                }
              });
            });
            host.querySelectorAll('.quiz-blank-slot.filled').forEach((sl) => {
              sl.addEventListener('click', () => {
                chosen[Number(sl.dataset.bidx)] = null;
                drawFill();
              });
            });
            const clr = host.querySelector('.btn-fill-clear');
            if (clr) {
              clr.addEventListener('click', () => {
                for (let i = 0; i < chosen.length; i++) chosen[i] = null;
                drawFill();
              });
            }
            const chk = host.querySelector('.btn-fill-check');
            if (chk) {
              chk.addEventListener('click', () => {
                const isCorrect = q.blanks.every((ans, i) => chosen[i] && chosen[i].txt.trim().toLowerCase() === ans.trim().toLowerCase());
                host.querySelectorAll('button').forEach((b) => { b.disabled = true; });
                recordAnswer(q, card, isCorrect, chosen.map((c) => c.txt).join(' / '));
              });
            }
            Translit.applyToNode(host);
          }
          drawFill();
        } else {
          // Default: 'number'
          host.innerHTML = `
            <div class="quiz-input-row">
              <input type="text" inputmode="decimal" class="quiz-num-input" placeholder="${q.placeholder || 'Упиши број...'}" aria-label="Упиши одговор" />
              <span class="quiz-unit-label no-translit">${q.unit || ''}</span>
              <button class="btn btn-primary btn-sm btn-check-num">Провери ✓</button>
            </div>
          `;
          const inp = host.querySelector('.quiz-num-input');
          const checkBtn = host.querySelector('.btn-check-num');
          const submitNum = () => {
            const val = parseUserNumber(inp.value);
            if (Number.isNaN(val)) {
              inp.focus();
              inp.style.borderColor = '#fb7185';
              return;
            }
            inp.style.borderColor = '';
            const tol = q.tolerance ?? 0.05;
            const isCorrect = Math.abs(val - q.answer) <= tol;
            inp.disabled = true;
            checkBtn.disabled = true;
            const display = `${inp.value.trim()} ${q.unit || ''}`.trim();
            recordAnswer(q, card, isCorrect, display);
          };
          checkBtn.addEventListener('click', submitNum);
          inp.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') submitNum();
          });
        }
      }

      function resetQuestionCard(card, q) {
        const idx = currentQuestions.findIndex((x) => x.id === q.id);
        card.classList.remove('answered-ok', 'answered-wrong');
        setupQuestionBody(card, q, idx >= 0 ? idx : 0);
        Translit.applyToNode(card);
      }

      container.innerHTML = `
        <div class="quiz-header">
          <div>
            <h2>🎯 Задаци на крају дела ${partLabel} <span class="quiz-set-tag">${isGeneratedSet ? `🎲 Комплет ${setNumber} · Нови задаци` : '📘 Комплет 1 · Из књиге и изазови'}</span></h2>
            <p style="margin:3px 0 0;color:var(--ink-muted);font-size:0.92rem;">
              Сваки тачан одговор гради серију (streak) и покреће прославу — а увек можеш тражити малу помоћ или генерисати нове задатке!
            </p>
          </div>
          <div class="quiz-header-actions">
            <span class="quiz-streak-badge" style="display:none;">🔥 Низ: 2×</span>
            ${isGeneratedSet ? `<button class="btn btn-soft btn-sm" id="btn-hdr-base">📘 Основни</button>` : ''}
            <button class="btn btn-gold btn-sm" id="btn-hdr-gen-new">🎲 Нови задаци</button>
            <div class="quiz-score-badge">Тачно: 0 / ${currentQuestions.length}</div>
          </div>
        </div>
        <div class="quiz-list"></div>
        <div id="quiz-summary-host"></div>
      `;

      container.querySelector('#btn-hdr-gen-new').addEventListener('click', generateFreshSet);
      const hdrBase = container.querySelector('#btn-hdr-base');
      if (hdrBase) hdrBase.addEventListener('click', restoreBaseSet);

      const listEl = container.querySelector('.quiz-list');

      currentQuestions.forEach((q, idx) => {
        const card = document.createElement('div');
        card.className = 'quiz-card';
        card.dataset.qid = q.id;
        setupQuestionBody(card, q, idx);
        listEl.appendChild(card);
      });

      Translit.applyToNode(container);
      if (scrollToQuiz) {
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    mountCurrentSet(false);
  }

  global.QuizEngine = {
    renderLessonQuiz,
    parseUserNumber
  };
})(window);
