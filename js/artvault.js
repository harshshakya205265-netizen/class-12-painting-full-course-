(function () {
  'use strict';

  const KEY_DONE = 'artvault_done_topics_v1';
  const KEY_WEAK = 'artvault_weak_topics_v1';
  const KEY_MISTAKES = 'artvault_mistakes_v1';
  const KEY_STATS = 'artvault_quiz_stats_v1';
  const KEY_SPEED = 'artvault_speed_v1';

  function safeGet(k, fb) {
    try { const v = localStorage.getItem(k); return v !== null ? v : fb; } catch (e) { return fb; }
  }
  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }
  function safeParse(k, fb) {
    try { const p = JSON.parse(safeGet(k, 'null')); return p !== null ? p : fb; } catch (e) { return fb; }
  }

  let doneSet = new Set(safeParse(KEY_DONE, []));
  let weakSet = new Set(safeParse(KEY_WEAK, []));
  let mistakes = safeParse(KEY_MISTAKES, []); // [{id, q, options, answer, exp, image, source}]
  let quizStats = safeParse(KEY_STATS, { correct: 0, total: 0 });
  let speedMode = safeGet(KEY_SPEED, '30'); // '10' | '30' | '60'

  // ArtVault UI state
  let avTab = 'guided'; // 'guided' | 'games' | 'mistakes'
  let topicIdx = 0;
  let autoAdvance = true;
  let recallPhase = 'show'; // 'show' | 'hidden' | 'revealed'
  let autoNextTimeout = null;

  // Games state
  let gameType = 'menu'; // 'menu' | 'artid' | 'artistmatch' | 'schoolmatch' | 'rapid'
  let gamePool = [];
  let gameIdx = 0;
  let gameScore = 0;
  let gameAnswered = false;
  let gameTimerSec = 60;
  let gameTimerId = null;

  // Matching game state
  let matchPairs = [];
  let matchLeftSelected = null;
  let matchMatchedIds = new Set();
  let matchWrongFlash = null;
  let matchScore = 0;

  // Mistake revision state
  let mistakeIdx = 0;
  let mistakeAnswered = false;

  // Exam Tomorrow state
  let examTab = 'facts'; // 'facts' | 'short' | 'long' | 'id' | 'sheet' | 'mock'
  let mockActive = false;
  let mockList = [];
  let mockIdx = 0;
  let mockScore = 0;
  let mockAnswered = false;
  let mockSec = 900; // 15 min timed test
  let mockTimerId = null;

  function stopTimers() {
    if (autoNextTimeout) { clearTimeout(autoNextTimeout); autoNextTimeout = null; }
    if (gameTimerId) { clearInterval(gameTimerId); gameTimerId = null; }
    if (mockTimerId) { clearInterval(mockTimerId); mockTimerId = null; }
  }

  function persist() {
    safeSet(KEY_DONE, JSON.stringify(Array.from(doneSet)));
    safeSet(KEY_WEAK, JSON.stringify(Array.from(weakSet)));
    safeSet(KEY_MISTAKES, JSON.stringify(mistakes.slice(0, 60)));
    safeSet(KEY_STATS, JSON.stringify(quizStats));
    safeSet(KEY_SPEED, speedMode);
  }

  function recordQuizResult(isCorrect, item) {
    quizStats.total++;
    if (isCorrect) {
      quizStats.correct++;
    } else if (item && item.q && Array.isArray(item.options)) {
      const exists = mistakes.some(m => m.q === item.q);
      if (!exists) {
        mistakes.unshift({
          id: 'm-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          q: item.q,
          options: item.options,
          answer: item.answer,
          exp: item.exp || '',
          image: item.image || null,
          source: item.source || 'ArtVault Practice'
        });
      }
    }
    persist();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getStats() {
    const total = ARTVAULT_SYLLABUS.length;
    const completed = doneSet.size;
    const remaining = Math.max(0, total - completed);
    const pct = Math.round((completed / total) * 100);
    const remainingSec = ARTVAULT_SYLLABUS
      .filter(t => !doneSet.has(t.id))
      .reduce((acc, t) => acc + (t.estSec[speedMode] || 45), 0);
    const estMin = Math.max(0, Math.ceil(remainingSec / 60));
    const weakList = ARTVAULT_SYLLABUS.filter(t => weakSet.has(t.id));
    return {
      total, completed, remaining, pct, estMin,
      speedMode,
      correctQuiz: quizStats.correct,
      totalQuiz: quizStats.total,
      weakCount: weakList.length,
      weakList,
      mistakesCount: mistakes.length
    };
  }

  function jumpToFirstIncomplete() {
    const idx = ARTVAULT_SYLLABUS.findIndex(t => !doneSet.has(t.id));
    topicIdx = idx >= 0 ? idx : 0;
    recallPhase = 'show';
    avTab = 'guided';
  }

  function formatMinSec(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  // =========================================================================
  // 1. ARTVAULT – ONE DAY MASTER REVISION MAIN RENDER
  // =========================================================================
  function renderArtVault(container, helpers) {
    stopTimers();
    const { escapeHtml, openLightbox, openArtwork, navigateTo } = helpers;
    const st = getStats();

    container.innerHTML = `
      <section class="av-launch-banner">
        <div class="av-launch-top">
          <div>
            <span class="brand-badge">ARTVAULT • ONE DAY MASTER REVISION</span>
            <h2 class="av-launch-title">Guided Full-Syllabus Revision System</h2>
            <p class="av-launch-sub">All 36 CBSE Class 12 Painting (049) syllabus topics in exact board order—with 3 revision speeds, 3D visual storytelling, active recall checks, smart memory games, and auto-repeating mistake revision.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-exam-hero" id="avGoExamBtn" style="padding:10px 16px;font-size:13px;">EXAM TOMORROW</button>
            <button class="btn" id="avResetProgressBtn" style="font-size:12px;">Reset Progress</button>
          </div>
        </div>

        <div class="av-metrics-grid">
          <div class="av-metric-box">
            <div class="av-metric-label">Syllabus Complete</div>
            <div class="av-metric-val">${st.pct}%</div>
            <div class="av-metric-sub">${st.completed} / ${st.total} topics</div>
          </div>
          <div class="av-metric-box">
            <div class="av-metric-label">Topics Remaining</div>
            <div class="av-metric-val">${st.remaining}</div>
            <div class="av-metric-sub">Est. ~${st.estMin} min left (${speedMode}m mode)</div>
          </div>
          <div class="av-metric-box">
            <div class="av-metric-label">Quiz Accuracy</div>
            <div class="av-metric-val">${st.correctQuiz}</div>
            <div class="av-metric-sub">Correct out of ${st.totalQuiz}</div>
          </div>
          <div class="av-metric-box">
            <div class="av-metric-label">Weak / Mistakes</div>
            <div class="av-metric-val" style="color:${st.weakCount + st.mistakesCount > 0 ? '#ef4444' : 'var(--ok)'};">${st.weakCount + st.mistakesCount}</div>
            <div class="av-metric-sub">${st.weakCount} weak • ${st.mistakesCount} mistakes</div>
          </div>
        </div>
      </section>

      <!-- 3 REVISION SPEEDS -->
      <div class="av-speed-grid">
        <button class="av-speed-card ${speedMode === '10' ? 'active' : ''}" data-speed="10">
          <span class="brand-badge">Speed 1 • ~10 Mins</span>
          <h3>10-Minute Quick Recall</h3>
          <p>Artwork names, artists, schools, key facts, memory tricks &amp; rapid-fire recall.</p>
        </button>
        <button class="av-speed-card ${speedMode === '30' ? 'active' : ''}" data-speed="30">
          <span class="brand-badge">Speed 2 • ~30 Mins</span>
          <h3>30-Minute Smart Revision</h3>
          <p>All 29 artworks, school features, techniques, Indian National Flag &amp; exam answers.</p>
        </button>
        <button class="av-speed-card ${speedMode === '60' ? 'active' : ''}" data-speed="60">
          <span class="brand-badge">Speed 3 • ~60 Mins</span>
          <h3>60-Minute Complete Revision</h3>
          <p>Every topic, periods, locations, 3D visual scenes, long/short concepts + Final Mock Test.</p>
        </button>
      </div>

      <!-- SUB-TABS -->
      <div class="av-tab-strip">
        <button class="av-tab-btn ${avTab === 'guided' ? 'active' : ''}" data-avtab="guided">1. Guided Syllabus Player (${st.completed}/${st.total})</button>
        <button class="av-tab-btn ${avTab === 'games' ? 'active' : ''}" data-avtab="games">2. Smart Memory Games</button>
        <button class="av-tab-btn ${avTab === 'mistakes' ? 'active' : ''}" data-avtab="mistakes">3. Mistake &amp; Weak List (${st.mistakesCount + st.weakCount})</button>
      </div>

      <div id="avBody"></div>
    `;

    document.getElementById('avGoExamBtn').addEventListener('click', () => navigateTo('exam'));
    document.getElementById('avResetProgressBtn').addEventListener('click', () => {
      if (!confirm('Reset your ArtVault topic completion and weak list?')) return;
      doneSet.clear(); weakSet.clear(); mistakes = []; quizStats = { correct: 0, total: 0 };
      persist();
      topicIdx = 0; recallPhase = 'show';
      renderArtVault(container, helpers);
    });

    container.querySelectorAll('[data-speed]').forEach(btn => {
      btn.addEventListener('click', () => {
        speedMode = btn.dataset.speed;
        persist();
        renderArtVault(container, helpers);
      });
    });
    container.querySelectorAll('[data-avtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        avTab = btn.dataset.avtab;
        gameType = 'menu';
        renderArtVault(container, helpers);
      });
    });

    const bodyEl = document.getElementById('avBody');
    if (avTab === 'guided') renderGuidedPlayer(bodyEl, container, helpers);
    else if (avTab === 'games') renderMemoryGames(bodyEl, container, helpers);
    else renderMistakesView(bodyEl, container, helpers);
  }

  // =========================================================================
  // 2. GUIDED 3D REVISION PLAYER (5-STEP SMART MEMORY FLOW)
  // =========================================================================
  function renderGuidedPlayer(bodyEl, rootContainer, helpers) {
    const { escapeHtml, openLightbox, openArtwork, navigateTo } = helpers;
    const topic = ARTVAULT_SYLLABUS[topicIdx];
    const isDone = doneSet.has(topic.id);
    const isWeak = weakSet.has(topic.id);
    const estSec = topic.estSec[speedMode] || 45;

    // Group rail items by CBSE unit
    let railHtml = '';
    let lastUnit = '';
    ARTVAULT_SYLLABUS.forEach((t, idx) => {
      if (t.unit !== lastUnit) {
        lastUnit = t.unit;
        const unitItems = ARTVAULT_SYLLABUS.filter(x => x.unit === lastUnit);
        const unitDone = unitItems.filter(x => doneSet.has(x.id)).length;
        railHtml += `<div class="av-rail-unit">${escapeHtml(lastUnit)} (${unitDone}/${unitItems.length})</div>`;
      }
      const dotCls = weakSet.has(t.id) ? 'weak' : (doneSet.has(t.id) ? 'done' : '');
      railHtml += `
        <button class="av-rail-item ${idx === topicIdx ? 'active' : ''}" data-jump-topic="${idx}">
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${idx + 1}. ${escapeHtml(t.title)}</span>
          <span class="av-rail-dot ${dotCls}"></span>
        </button>
      `;
    });

    const showDetails = recallPhase === 'show';

    bodyEl.innerHTML = `
      <div class="av-player-shell">
        <aside class="av-syllabus-rail" aria-label="CBSE Syllabus Sequence">
          ${railHtml}
        </aside>

        <section class="av-stage-main">
          <div class="av-stage-topbar">
            <div>
              <span class="brand-badge">${escapeHtml(topic.unit)} • Step ${topicIdx + 1} of ${ARTVAULT_SYLLABUS.length}</span>
              <h3 style="font-family:var(--font-serif);font-size:clamp(20px,2.8vw,27px);margin-top:4px;">${escapeHtml(topic.title)}</h3>
              <div style="font-size:13px;color:var(--accent);font-weight:700;">${escapeHtml(topic.subtitle)}</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <span class="hud-chip">Est. ${estSec}s</span>
              <label style="font-size:12.5px;display:flex;align-items:center;gap:5px;cursor:pointer;">
                <input type="checkbox" id="avAutoAdvChk" ${autoAdvance ? 'checked' : ''} /> Auto-Next
              </label>
            </div>
          </div>

          ${showDetails ? `
            <!-- STEP 1: SHOW EXPLANATION + 3D SCENE -->
            <div class="av-3d-showcase">
              <div class="av-3d-frame" id="avImgFrame" title="Click to open full-screen zoom">
                <img src="${escapeHtml(topic.image)}" alt="${escapeHtml(topic.title)}" decoding="async" />
              </div>
              <div style="display:grid;gap:10px;">
                <div class="im-block im-imagine-block">
                  <div class="im-block-label">3D Visual Scene (Imagine It)</div>
                  <p>${escapeHtml(topic.scene3d)}</p>
                </div>
                <div class="im-block im-memory-block">
                  <div class="im-block-label">Visual Memory Trick</div>
                  <p style="font-weight:700;">${escapeHtml(topic.memoryTrick)}</p>
                </div>
                ${speedMode !== '10' ? `
                  <div class="im-block">
                    <div class="im-block-label">Simple Hinglish Explanation</div>
                    <p>${escapeHtml(topic.hinglish)}</p>
                  </div>
                ` : ''}
              </div>
            </div>

            <div class="im-note-grid">
              <div class="im-block">
                <div class="im-block-label">Key Exam Facts ${speedMode === '60' ? '(Period, Medium & Collection)' : ''}</div>
                <ul>
                  ${topic.keyFacts.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
                  ${speedMode === '60' && topic.period ? `<li><strong>Period:</strong> ${escapeHtml(topic.period)} | <strong>Location/Collection:</strong> ${escapeHtml(topic.collection)}</li>` : ''}
                </ul>
              </div>

              ${speedMode !== '10' ? `
                <div class="im-block">
                  <div class="im-block-label">Short CBSE English Exam Answer</div>
                  <p>${escapeHtml(topic.examAnswer)}</p>
                </div>
              ` : ''}

              <div class="im-summary30" style="margin-top:0;">
                <strong>30-Second Recap:</strong> ${escapeHtml(topic.recap30)}
              </div>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;justify-content:space-between;align-items:center;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn" id="avPrevBtn" ${topicIdx === 0 ? 'disabled' : ''}>&larr; Prev</button>
                <button class="btn btn-primary" id="avHideTestBtn">Step 2: Hide Notes &amp; Test Recall &rarr;</button>
                <button class="btn" id="avSkipBtn">Skip &rarr;</button>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn ${isDone ? 'btn-ok' : ''}" id="avMarkDoneBtn">${isDone ? '✓ Completed' : 'Mark Completed'}</button>
                ${topic.artworkId ? `<button class="btn" id="avOpenFullArtBtn">Full Artwork Page</button>` : ''}
              </div>
            </div>
          ` : `
            <!-- STEP 2–5: HIDE -> RECALL -> REVEAL -> INSTANT FEEDBACK -->
            <div class="av-recall-box">
              <span class="brand-badge">${recallPhase === 'hidden' ? 'Active Recall Mode • Notes Hidden' : 'Answer Revealed • Self-Check'}</span>
              <h4 style="font-family:var(--font-serif);font-size:19px;margin:10px 0 6px;">${escapeHtml(topic.recallQ)}</h4>
              <p style="font-size:13px;color:var(--ink-muted);">Try recalling the answer in your head (or type keywords below) before revealing.</p>
              <textarea class="av-recall-input" placeholder="Optional: type key terms (artist, school, medium, facts)..."></textarea>

              ${recallPhase === 'hidden' ? `
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  <button class="btn btn-primary" id="avRevealAnsBtn">Reveal Correct Answer</button>
                  <button class="btn" id="avShowNotesBackBtn">&larr; Show Notes Again</button>
                </div>
              ` : `
                <div class="av-recall-answer">
                  <strong>Correct CBSE Answer:</strong> ${escapeHtml(topic.recallA)}
                  <div style="margin-top:6px;font-size:13px;"><strong>Memory Hook:</strong> ${escapeHtml(topic.memoryTrick)}</div>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
                  <button class="btn btn-ok" id="avGotItBtn">✓ Got It! (Mark Completed${autoAdvance ? ' &amp; Next' : ''})</button>
                  <button class="btn" style="border-color:#ef4444;color:#ef4444;" id="avNeedsReviewBtn">↻ Missed It (Add to Weak &amp; Mistake List)</button>
                  <button class="btn" id="avShowNotesBackBtn">Revisit Notes</button>
                </div>
              `}
            </div>
          `}

          ${speedMode === '60' && topicIdx === ARTVAULT_SYLLABUS.length - 1 ? `
            <div class="im-summary30" style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div><strong>Final Step of 60-Min Complete Revision:</strong> Take the Timed CBSE Mock Test!</div>
              <button class="btn btn-exam-hero" id="avLaunchMockFrom60Btn" style="padding:8px 15px;font-size:13px;">Start Final Mock Test &rarr;</button>
            </div>
          ` : ''}
        </section>
      </div>
    `;

    // Bind Rail
    bodyEl.querySelectorAll('[data-jump-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        topicIdx = Number(btn.dataset.jumpTopic);
        recallPhase = 'show';
        renderArtVault(rootContainer, helpers);
      });
    });

    const autoChk = document.getElementById('avAutoAdvChk');
    if (autoChk) autoChk.addEventListener('change', (e) => { autoAdvance = e.target.checked; });

    const imgFrame = document.getElementById('avImgFrame');
    if (imgFrame) imgFrame.addEventListener('click', () => openLightbox(topic.image, `${topic.title} — ${topic.subtitle}`));

    const openArtBtn = document.getElementById('avOpenFullArtBtn');
    if (openArtBtn && topic.artworkId) openArtBtn.addEventListener('click', () => openArtwork(topic.artworkId));

    const prevBtn = document.getElementById('avPrevBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => {
      if (topicIdx > 0) { topicIdx--; recallPhase = 'show'; renderArtVault(rootContainer, helpers); }
    });

    const skipBtn = document.getElementById('avSkipBtn');
    if (skipBtn) skipBtn.addEventListener('click', () => {
      topicIdx = (topicIdx + 1) % ARTVAULT_SYLLABUS.length;
      recallPhase = 'show';
      renderArtVault(rootContainer, helpers);
    });

    const hideBtn = document.getElementById('avHideTestBtn');
    if (hideBtn) hideBtn.addEventListener('click', () => {
      recallPhase = 'hidden';
      renderGuidedPlayer(bodyEl, rootContainer, helpers);
    });

    const markBtn = document.getElementById('avMarkDoneBtn');
    if (markBtn) markBtn.addEventListener('click', () => {
      if (doneSet.has(topic.id)) doneSet.delete(topic.id);
      else { doneSet.add(topic.id); weakSet.delete(topic.id); }
      persist();
      if (doneSet.has(topic.id) && autoAdvance && topicIdx < ARTVAULT_SYLLABUS.length - 1) {
        topicIdx++; recallPhase = 'show';
      }
      renderArtVault(rootContainer, helpers);
    });

    const revealBtn = document.getElementById('avRevealAnsBtn');
    if (revealBtn) revealBtn.addEventListener('click', () => {
      recallPhase = 'revealed';
      renderGuidedPlayer(bodyEl, rootContainer, helpers);
    });

    const backNotesBtn = document.getElementById('avShowNotesBackBtn');
    if (backNotesBtn) backNotesBtn.addEventListener('click', () => {
      recallPhase = 'show';
      renderGuidedPlayer(bodyEl, rootContainer, helpers);
    });

    const gotItBtn = document.getElementById('avGotItBtn');
    if (gotItBtn) gotItBtn.addEventListener('click', () => {
      doneSet.add(topic.id);
      weakSet.delete(topic.id);
      recordQuizResult(true, null);
      if (autoAdvance && topicIdx < ARTVAULT_SYLLABUS.length - 1) {
        topicIdx++;
        recallPhase = 'show';
      } else {
        recallPhase = 'show';
      }
      renderArtVault(rootContainer, helpers);
    });

    const reviewBtn = document.getElementById('avNeedsReviewBtn');
    if (reviewBtn) reviewBtn.addEventListener('click', () => {
      weakSet.add(topic.id);
      doneSet.delete(topic.id);
      // Add to mistake list as a recall item if artwork
      const distractors = shuffle(ARTVAULT_SYLLABUS.filter(t => t.id !== topic.id).map(t => t.recallA)).slice(0, 3);
      const opts = shuffle([topic.recallA, ...distractors]);
      recordQuizResult(false, {
        q: topic.recallQ,
        options: opts,
        answer: opts.indexOf(topic.recallA),
        exp: topic.recallA,
        image: topic.image,
        source: topic.title
      });
      if (autoAdvance && topicIdx < ARTVAULT_SYLLABUS.length - 1) {
        topicIdx++;
      }
      recallPhase = 'show';
      renderArtVault(rootContainer, helpers);
    });

    const mock60Btn = document.getElementById('avLaunchMockFrom60Btn');
    if (mock60Btn) mock60Btn.addEventListener('click', () => {
      examTab = 'mock';
      navigateTo('exam');
    });
  }

  // =========================================================================
  // 3. SMART MEMORY GAMES HUB (ID, Artist Match, School Match, Rapid-Fire)
  // =========================================================================
  function startMatchingGame(mode, bodyEl, rootContainer, helpers) {
    gameType = mode;
    matchLeftSelected = null;
    matchMatchedIds = new Set();
    matchWrongFlash = null;
    matchScore = 0;

    const picked = shuffle(ARTWORKS.filter(a => mode === 'artistmatch' ? a.artist !== 'Unknown' : true)).slice(0, 5);
    matchPairs = picked.map(a => ({
      id: a.id,
      left: `#${a.id} ${a.title}`,
      right: mode === 'artistmatch' ? a.artist : `${a.school} (${a.subSchool})`,
      artwork: a
    }));
    renderMemoryGames(bodyEl, rootContainer, helpers);
  }

  function startQuizGame(mode, bodyEl, rootContainer, helpers) {
    stopTimers();
    gameType = mode;
    gameIdx = 0;
    gameScore = 0;
    gameAnswered = false;

    if (mode === 'artid') {
      gamePool = shuffle(ARTWORKS).slice(0, 12).map(a => {
        const opts = shuffle([a.title, ...shuffle(ARTWORKS.filter(x => x.id !== a.id).map(x => x.title)).slice(0, 3)]);
        return {
          image: a.image,
          q: 'Identify this prescribed CBSE Class 12 artwork:',
          options: opts,
          answer: opts.indexOf(a.title),
          exp: `"${a.title}" (#${a.id}) by ${a.artist} (${a.school} — ${a.subSchool}).`,
          source: 'Artwork ID Game'
        };
      });
    } else if (mode === 'rapid') {
      gameTimerSec = 60;
      const artQs = shuffle(ARTWORKS).slice(0, 15).map(a => {
        const opts = shuffle([a.artist, ...shuffle(Array.from(new Set(ARTWORKS.map(x => x.artist).filter(y => y !== a.artist)))).slice(0, 3)]);
        return {
          image: a.image,
          q: `Who created "${a.title}"?`,
          options: opts,
          answer: opts.indexOf(a.artist),
          exp: `${a.title} was created by ${a.artist} (${a.school}).`,
          source: 'Rapid-Fire Quiz'
        };
      });
      gamePool = shuffle(MCQ_QUESTIONS.map(m => ({ ...m, source: 'Rapid-Fire MCQ' })).concat(artQs));
      gameTimerId = setInterval(() => {
        gameTimerSec--;
        const tEl = document.getElementById('avGameTimer');
        if (tEl) tEl.textContent = `${gameTimerSec}s`;
        if (gameTimerSec <= 0) {
          stopTimers();
          gameIdx = gamePool.length;
          renderMemoryGames(bodyEl, rootContainer, helpers);
        }
      }, 1000);
    }
    renderMemoryGames(bodyEl, rootContainer, helpers);
  }

  function renderMemoryGames(bodyEl, rootContainer, helpers) {
    const { escapeHtml, navigateTo } = helpers;

    if (gameType === 'menu') {
      bodyEl.innerHTML = `
        <div class="quiz-mode-grid">
          <div class="quiz-mode-card" id="gmArtId">
            <span class="brand-badge">Visual Drill</span>
            <h3>Artwork Identification Game</h3>
            <p>See original paintings and pick the exact title. Wrong answers auto-save to Mistake List.</p>
          </div>
          <div class="quiz-mode-card" id="gmArtistMatch">
            <span class="brand-badge">Pair Matching</span>
            <h3>Artist Matching Game</h3>
            <p>Match 5 prescribed artworks to their exact artists in fast rounds.</p>
          </div>
          <div class="quiz-mode-card" id="gmSchoolMatch">
            <span class="brand-badge">Pair Matching</span>
            <h3>School &amp; Sub-School Match</h3>
            <p>Match artworks to their exact Rajasthani/Pahari/Mughal/Deccan/Modern schools.</p>
          </div>
          <div class="quiz-mode-card" id="gmRapid">
            <span class="brand-badge">60-Sec Challenge</span>
            <h3>Rapid-Fire Quiz</h3>
            <p>High-speed mix of visual IDs and CBSE MCQs with automatic mistake tracking.</p>
          </div>
          <div class="quiz-mode-card" id="gmFlash">
            <span class="brand-badge">3D Flip Cards</span>
            <h3>3D Flip Flashcards</h3>
            <p>Jump straight into the 29 visual 3D-flipping flashcards.</p>
          </div>
        </div>
      `;
      document.getElementById('gmArtId').addEventListener('click', () => startQuizGame('artid', bodyEl, rootContainer, helpers));
      document.getElementById('gmArtistMatch').addEventListener('click', () => startMatchingGame('artistmatch', bodyEl, rootContainer, helpers));
      document.getElementById('gmSchoolMatch').addEventListener('click', () => startMatchingGame('schoolmatch', bodyEl, rootContainer, helpers));
      document.getElementById('gmRapid').addEventListener('click', () => startQuizGame('rapid', bodyEl, rootContainer, helpers));
      document.getElementById('gmFlash').addEventListener('click', () => navigateTo('flashcards'));
      return;
    }

    // Matching games UI
    if (gameType === 'artistmatch' || gameType === 'schoolmatch') {
      const allMatched = matchMatchedIds.size === matchPairs.length;
      const rightShuffled = matchPairs.slice().sort((a, b) => a.right.localeCompare(b.right));

      bodyEl.innerHTML = `
        <div class="quiz-box">
          <div class="detail-nav-bar" style="margin-bottom:10px;">
            <button class="btn" id="gmBackBtn">&larr; All Games</button>
            <div class="quiz-hud">
              <span class="hud-chip">${gameType === 'artistmatch' ? 'Artist Matching' : 'School Matching'}</span>
              <span class="hud-chip streak">Matched: ${matchMatchedIds.size} / ${matchPairs.length}</span>
            </div>
          </div>

          ${allMatched ? `
            <div style="text-align:center;padding:18px 0;">
              <span class="brand-badge">Round Complete!</span>
              <h3 style="font-family:var(--font-serif);font-size:26px;margin:10px 0;">All 5 Pairs Matched!</h3>
              <button class="btn btn-primary" id="gmNextMatchRound">Play Another 5 Pairs &rarr;</button>
            </div>
          ` : `
            <p style="font-size:13.5px;color:var(--ink-muted);">Tap an Artwork on the left, then tap its matching ${gameType === 'artistmatch' ? 'Artist' : 'School / Sub-School'} on the right.</p>
            <div class="av-match-grid">
              <div class="av-match-col">
                ${matchPairs.map(p => `
                  <button class="av-match-btn ${matchMatchedIds.has(p.id) ? 'matched' : ''} ${matchLeftSelected === p.id ? 'selected' : ''}"
                    data-mleft="${p.id}" ${matchMatchedIds.has(p.id) ? 'disabled' : ''}>${escapeHtml(p.left)}</button>
                `).join('')}
              </div>
              <div class="av-match-col">
                ${rightShuffled.map(p => `
                  <button class="av-match-btn ${matchMatchedIds.has(p.id) ? 'matched' : ''} ${matchWrongFlash === p.id ? 'wrong' : ''}"
                    data-mright="${p.id}" ${matchMatchedIds.has(p.id) ? 'disabled' : ''}>${escapeHtml(p.right)}</button>
                `).join('')}
              </div>
            </div>
          `}
        </div>
      `;

      document.getElementById('gmBackBtn').addEventListener('click', () => { gameType = 'menu'; renderMemoryGames(bodyEl, rootContainer, helpers); });
      const nextRound = document.getElementById('gmNextMatchRound');
      if (nextRound) nextRound.addEventListener('click', () => startMatchingGame(gameType, bodyEl, rootContainer, helpers));

      bodyEl.querySelectorAll('[data-mleft]').forEach(btn => {
        btn.addEventListener('click', () => {
          matchLeftSelected = Number(btn.dataset.mleft);
          matchWrongFlash = null;
          renderMemoryGames(bodyEl, rootContainer, helpers);
        });
      });
      bodyEl.querySelectorAll('[data-mright]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (matchLeftSelected === null) return;
          const rid = Number(btn.dataset.mright);
          const leftPair = matchPairs.find(p => p.id === matchLeftSelected);
          const rightPair = matchPairs.find(p => p.id === rid);
          if (leftPair && rightPair && leftPair.right === rightPair.right) {
            matchMatchedIds.add(leftPair.id);
            matchLeftSelected = null;
            recordQuizResult(true, null);
          } else if (leftPair) {
            matchWrongFlash = rid;
            const opts = shuffle(matchPairs.map(x => x.right)).slice(0, 4);
            if (!opts.includes(leftPair.right)) opts[0] = leftPair.right;
            recordQuizResult(false, {
              q: gameType === 'artistmatch' ? `Match the artist for "${leftPair.artwork.title}":` : `Match the school for "${leftPair.artwork.title}":`,
              options: shuffle(opts),
              answer: 0, // recomputed below
              exp: `${leftPair.artwork.title} — ${leftPair.right}`,
              image: leftPair.artwork.image,
              source: gameType === 'artistmatch' ? 'Artist Match' : 'School Match'
            });
            // Fix exact answer index on newly added mistake
            if (mistakes.length && mistakes[0].exp.includes(leftPair.artwork.title)) {
              mistakes[0].answer = mistakes[0].options.indexOf(leftPair.right);
              persist();
            }
          }
          renderMemoryGames(bodyEl, rootContainer, helpers);
        });
      });
      return;
    }

    // Quiz-style games (artid / rapid)
    if (gameIdx >= gamePool.length) {
      stopTimers();
      bodyEl.innerHTML = `
        <div class="quiz-box" style="text-align:center;">
          <span class="brand-badge">Game Finished</span>
          <h3 style="font-family:var(--font-serif);font-size:30px;margin:10px 0;">Score: ${gameScore}</h3>
          <p style="color:var(--ink-muted);margin-bottom:16px;">Any wrong answers were automatically saved to your Mistake Revision List!</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" id="gmReplayBtn">Play Again</button>
            <button class="btn" id="gmBackBtn">Back to Games</button>
          </div>
        </div>
      `;
      document.getElementById('gmReplayBtn').addEventListener('click', () => startQuizGame(gameType, bodyEl, rootContainer, helpers));
      document.getElementById('gmBackBtn').addEventListener('click', () => { gameType = 'menu'; renderMemoryGames(bodyEl, rootContainer, helpers); });
      return;
    }

    const item = gamePool[gameIdx];
    bodyEl.innerHTML = `
      <div class="quiz-box">
        <div class="detail-nav-bar" style="margin-bottom:12px;">
          <button class="btn" id="gmBackBtn">&larr; Games</button>
          <div class="quiz-hud">
            <span class="hud-chip">Q ${gameIdx + 1} / ${gamePool.length}</span>
            <span class="hud-chip streak">Score: ${gameScore}</span>
            ${gameType === 'rapid' ? `<span class="hud-chip timer">Time: <span id="avGameTimer">${gameTimerSec}s</span></span>` : ''}
          </div>
        </div>
        ${item.image ? `<div class="quiz-visual-frame"><img src="${escapeHtml(item.image)}" alt="Artwork quiz" /></div>` : ''}
        <h3 style="font-family:var(--font-serif);font-size:20px;margin-bottom:12px;">${escapeHtml(item.q)}</h3>
        <div>${item.options.map((opt, idx) => `<button class="quiz-option" data-gopt="${idx}">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>`).join('')}</div>
        <div id="gmFeedback" style="margin-top:12px;"></div>
      </div>
    `;

    document.getElementById('gmBackBtn').addEventListener('click', () => { stopTimers(); gameType = 'menu'; renderMemoryGames(bodyEl, rootContainer, helpers); });
    bodyEl.querySelectorAll('[data-gopt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (gameAnswered) return;
        gameAnswered = true;
        const chosen = Number(btn.dataset.gopt);
        const all = bodyEl.querySelectorAll('[data-gopt]');
        all.forEach(b => b.disabled = true);
        all[item.answer].classList.add('correct');
        const ok = chosen === item.answer;
        if (ok) gameScore++; else btn.classList.add('wrong');
        recordQuizResult(ok, item);
        document.getElementById('gmFeedback').innerHTML = `
          <div class="hinglish-box" style="margin:8px 0;"><strong>${ok ? 'Correct!' : 'Added to Mistake List!'}</strong> ${escapeHtml(item.exp)}</div>
          <button class="btn btn-primary" id="gmNextBtn">Next &rarr;</button>
        `;
        document.getElementById('gmNextBtn').addEventListener('click', () => {
          gameIdx++; gameAnswered = false;
          renderMemoryGames(bodyEl, rootContainer, helpers);
        });
      });
    });
  }

  // =========================================================================
  // 4. MISTAKE REVISION LIST (AUTO-REPEATS MISSED QUESTIONS) & WEAK TOPICS
  // =========================================================================
  function renderMistakesView(bodyEl, rootContainer, helpers) {
    const { escapeHtml } = helpers;
    const weakTopics = ARTVAULT_SYLLABUS.filter(t => weakSet.has(t.id));

    if (mistakeIdx >= mistakes.length) mistakeIdx = 0;
    const curM = mistakes[mistakeIdx];

    bodyEl.innerHTML = `
      <div style="display:grid;gap:18px;">
        <div class="quiz-box" style="max-width:100%;margin:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <div>
              <span class="brand-badge">Auto-Repeating Mistake Queue</span>
              <h3 style="font-family:var(--font-serif);font-size:21px;margin-top:4px;">Mistake Revision List (${mistakes.length} pending)</h3>
            </div>
            ${mistakes.length ? `<button class="btn" id="clearMistakesBtn">Clear All</button>` : ''}
          </div>

          ${!curM ? `
            <p style="color:var(--ok);font-weight:700;">Zero pending mistakes! Any question you miss in quizzes, games, or mock tests will automatically appear here and repeat until you get it right.</p>
          ` : `
            ${curM.image ? `<div class="quiz-visual-frame"><img src="${escapeHtml(curM.image)}" alt="Mistake review" /></div>` : ''}
            <div style="font-size:12px;color:var(--ink-muted);margin-bottom:6px;">Source: ${escapeHtml(curM.source)} • Mistake ${mistakeIdx + 1} of ${mistakes.length}</div>
            <h4 style="font-family:var(--font-serif);font-size:19px;margin-bottom:10px;">${escapeHtml(curM.q)}</h4>
            <div>${curM.options.map((o, i) => `<button class="quiz-option" data-mopt="${i}">${String.fromCharCode(65 + i)}. ${escapeHtml(o)}</button>`).join('')}</div>
            <div id="mFeedback" style="margin-top:12px;"></div>
          `}
        </div>

        <div class="pyq-chapter-block" style="margin:0;">
          <h3 style="font-family:var(--font-serif);font-size:20px;margin-bottom:10px;">Weak Topics to Revisit (${weakTopics.length})</h3>
          ${!weakTopics.length ? `<p style="color:var(--ink-muted);">No weak topics flagged right now.</p>` : `
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${weakTopics.map(t => {
                const idx = ARTVAULT_SYLLABUS.findIndex(x => x.id === t.id);
                return `<button class="btn" style="border-color:#ef4444;" data-revisit-idx="${idx}">↻ ${escapeHtml(t.title)}</button>`;
              }).join('')}
            </div>
          `}
        </div>
      </div>
    `;

    const clr = document.getElementById('clearMistakesBtn');
    if (clr) clr.addEventListener('click', () => { mistakes = []; persist(); renderArtVault(rootContainer, helpers); });

    bodyEl.querySelectorAll('[data-revisit-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        topicIdx = Number(btn.dataset.revisitIdx);
        avTab = 'guided';
        recallPhase = 'show';
        renderArtVault(rootContainer, helpers);
      });
    });

    if (curM) {
      mistakeAnswered = false;
      bodyEl.querySelectorAll('[data-mopt]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (mistakeAnswered) return;
          mistakeAnswered = true;
          const chosen = Number(btn.dataset.mopt);
          const all = bodyEl.querySelectorAll('[data-mopt]');
          all.forEach(b => b.disabled = true);
          all[curM.answer].classList.add('correct');
          const ok = chosen === curM.answer;
          if (!ok) btn.classList.add('wrong');
          document.getElementById('mFeedback').innerHTML = `
            <div class="hinglish-box" style="margin:8px 0;">
              <strong>${ok ? 'Mastered! Removing from Mistake List.' : 'Still needs practice — will repeat again!'}</strong> ${escapeHtml(curM.exp)}
            </div>
            <button class="btn btn-primary" id="mNextBtn">Continue &rarr;</button>
          `;
          document.getElementById('mNextBtn').addEventListener('click', () => {
            if (ok) {
              mistakes.splice(mistakeIdx, 1);
            } else {
              // Move to end so it automatically repeats!
              const missed = mistakes.splice(mistakeIdx, 1)[0];
              mistakes.push(missed);
            }
            persist();
            renderArtVault(rootContainer, helpers);
          });
        });
      });
    }
  }

  // =========================================================================
  // 5. EXAM TOMORROW MODE
  // =========================================================================
  function startTimedMock(container, helpers) {
    stopTimers();
    mockActive = true;
    mockIdx = 0;
    mockScore = 0;
    mockAnswered = false;
    mockSec = 900; // 15 minutes
    const visual5 = shuffle(ARTWORKS).slice(0, 5).map(a => {
      const opts = shuffle([a.title, ...shuffle(ARTWORKS.filter(x => x.id !== a.id).map(x => x.title)).slice(0, 3)]);
      return {
        image: a.image,
        q: `Identify this prescribed artwork (Artist: ${a.artist}):`,
        options: opts,
        answer: opts.indexOf(a.title),
        exp: `${a.title} (#${a.id}) — ${a.artist}, ${a.school} (${a.subSchool}).`,
        source: 'Exam Tomorrow Mock'
      };
    });
    const mcq15 = shuffle(MCQ_QUESTIONS).slice(0, 15).map(m => ({ ...m, source: 'Exam Tomorrow Mock' }));
    mockList = shuffle(mcq15.concat(visual5));

    mockTimerId = setInterval(() => {
      mockSec--;
      const el = document.getElementById('examMockTimer');
      if (el) el.textContent = formatMinSec(mockSec);
      if (mockSec <= 0) {
        stopTimers();
        mockIdx = mockList.length;
        renderExamMode(container, helpers);
      }
    }, 1000);
    renderExamMode(container, helpers);
  }

  function renderExamMode(container, helpers) {
    if (!mockActive) stopTimers();
    const { escapeHtml, openLightbox, navigateTo } = helpers;
    const d = EXAM_TOMORROW_DATA;

    container.innerHTML = `
      <section class="exam-banner">
        <div class="av-launch-top">
          <div>
            <span class="brand-badge" style="border-color:#ef4444;color:#fca5a5;">HIGH-FOCUS BOARD REVISION</span>
            <h2 class="av-launch-title">EXAM TOMORROW — Last-Minute CBSE Command Center</h2>
            <p class="av-launch-sub">Verified CBSE-appropriate English answers paired with simple Hinglish explanations, artwork ID drill, printable cheat sheet, and a 20-question timed practice test.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="exBackAvBtn">&larr; ArtVault Guided Revision</button>
            <button class="btn" onclick="window.print()">Print Sheet</button>
          </div>
        </div>
      </section>

      <div class="av-tab-strip">
        <button class="av-tab-btn ${examTab === 'facts' ? 'active' : ''}" data-extab="facts">Most Important Facts</button>
        <button class="av-tab-btn ${examTab === 'short' ? 'active' : ''}" data-extab="short">Short Answers (2M)</button>
        <button class="av-tab-btn ${examTab === 'long' ? 'active' : ''}" data-extab="long">Long Answers (6M)</button>
        <button class="av-tab-btn ${examTab === 'id' ? 'active' : ''}" data-extab="id">Artwork ID Practice</button>
        <button class="av-tab-btn ${examTab === 'sheet' ? 'active' : ''}" data-extab="sheet">Last-Minute Sheet</button>
        <button class="av-tab-btn ${examTab === 'mock' ? 'active' : ''}" data-extab="mock">Final Timed Test (20 Qs)</button>
      </div>

      <div id="examBody"></div>
    `;

    document.getElementById('exBackAvBtn').addEventListener('click', () => navigateTo('artvault'));
    container.querySelectorAll('[data-extab]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (examTab === 'mock' && btn.dataset.extab !== 'mock') { stopTimers(); mockActive = false; }
        examTab = btn.dataset.extab;
        renderExamMode(container, helpers);
      });
    });

    const body = document.getElementById('examBody');

    if (examTab === 'facts') {
      body.innerHTML = `
        <div class="pyq-chapter-block">
          <h3 style="font-family:var(--font-serif);font-size:21px;margin-bottom:12px;">High-Yield CBSE Syllabus Facts (Units 1 to 4)</h3>
          <p style="font-size:13px;color:var(--ink-muted);margin-bottom:14px;">All facts verified against the prescribed CBSE Class 12 Painting (049) syllabus and NCERT textbook.</p>
          ${d.mostImportantFacts.map(f => `
            <div class="exam-qa-card" style="padding:12px 15px;">
              <span class="brand-badge">${escapeHtml(f.unit)}</span>
              <p style="margin-top:6px;font-weight:600;">${escapeHtml(f.fact)}</p>
            </div>
          `).join('')}
        </div>
      `;
    } else if (examTab === 'short' || examTab === 'long') {
      const list = examTab === 'short' ? d.shortQuestions : d.longQuestions;
      body.innerHTML = `
        <div class="pyq-chapter-block">
          <h3 style="font-family:var(--font-serif);font-size:21px;margin-bottom:12px;">Important ${examTab === 'short' ? 'Short-Answer (2 Marks)' : 'Long-Answer (6 Marks)'} Syllabus Questions</h3>
          <p style="font-size:13px;color:var(--ink-muted);margin-bottom:14px;">Structured in CBSE Board English with simple Hinglish explanations to remember effortlessly.</p>
          ${list.map((q, idx) => `
            <div class="exam-qa-card">
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px;">
                <span class="marks-badge marks-${q.marks}">${q.marks} Marks</span>
                <span class="nav-pill">${escapeHtml(q.unit)}</span>
              </div>
              <div style="font-weight:800;font-size:15.5px;margin-bottom:10px;">Q${idx + 1}. ${escapeHtml(q.q)}</div>
              <div style="font-size:14px;white-space:pre-line;"><strong>CBSE English Answer:</strong> ${escapeHtml(q.english)}</div>
              <div class="exam-hinglish-chip"><strong>Simple Hinglish Samajh:</strong> ${escapeHtml(q.hinglish)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (examTab === 'id') {
      body.innerHTML = `
        <div class="pyq-chapter-block">
          <h3 style="font-family:var(--font-serif);font-size:21px;margin-bottom:12px;">Rapid Artwork Identification Practice (Tap Card to Reveal)</h3>
          <div class="artwork-grid">
            ${ARTWORKS.map(a => `
              <div class="art-card" data-ex-idcard="${a.id}">
                <div class="art-thumb-wrap">
                  <span class="art-num-badge">#${a.id}</span>
                  <img src="${escapeHtml(a.image)}" alt="Identify artwork #${a.id}" loading="lazy" />
                </div>
                <div class="art-card-body">
                  <div class="ex-id-hidden" style="color:var(--accent);font-weight:700;font-size:13.5px;">Tap to reveal Title, Artist &amp; School</div>
                  <div class="ex-id-shown" style="display:none;">
                    <div class="art-card-title">${escapeHtml(a.title)}</div>
                    <div class="art-card-artist">${escapeHtml(a.artist)}</div>
                    <div class="art-card-school">${escapeHtml(a.school)} (${escapeHtml(a.subSchool)})</div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      body.querySelectorAll('[data-ex-idcard]').forEach(c => {
        c.addEventListener('click', () => {
          const h = c.querySelector('.ex-id-hidden');
          const s = c.querySelector('.ex-id-shown');
          const showing = s.style.display !== 'none';
          s.style.display = showing ? 'none' : 'block';
          h.style.display = showing ? 'block' : 'none';
        });
      });
    } else if (examTab === 'sheet') {
      body.innerHTML = `
        <div class="section-heading" style="margin-top:0;">
          <span>Last-Minute Printable Revision Sheet (All 29 Artworks + Flag)</span>
          <button class="btn btn-primary" onclick="window.print()">Print Sheet</button>
        </div>
        <div class="rev-table-wrap">
          <table class="rev-table">
            <thead><tr><th>#</th><th>Title</th><th>Artist</th><th>School / Sub-School</th><th>Medium</th><th>Collection</th></tr></thead>
            <tbody>
              ${ARTWORKS.map(a => `
                <tr>
                  <td><strong>${a.id}</strong></td>
                  <td><strong>${escapeHtml(a.title)}</strong></td>
                  <td>${escapeHtml(a.artist)}</td>
                  <td>${escapeHtml(a.school)} (${escapeHtml(a.subSchool)})</td>
                  <td>${escapeHtml(a.medium)}</td>
                  <td>${escapeHtml(a.collection)}</td>
                </tr>
              `).join('')}
              <tr>
                <td><strong>Flag</strong></td>
                <td><strong>Indian National Flag (Tiranga)</strong></td>
                <td>Pingali Venkayya (1921) / Constituent Assembly (1947)</td>
                <td>Unit 3 Theory (1906 → 1921 → 22 July 1947)</td>
                <td>Ratio 3:2 • Saffron, White, Green</td>
                <td>24-Spoked Navy Blue Ashoka Chakra (Sarnath)</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    } else if (examTab === 'mock') {
      if (!mockActive) {
        body.innerHTML = `
          <div class="quiz-box" style="text-align:center;">
            <span class="brand-badge">Final Timed Practice Test</span>
            <h3 style="font-family:var(--font-serif);font-size:28px;margin:10px 0;">20-Question CBSE Timed Mock Test (15 Minutes)</h3>
            <p style="color:var(--ink-muted);margin-bottom:18px;">Mix of 15 Syllabus MCQs + 5 Visual Artwork Identification questions across all 4 CBSE units. Any wrong answers automatically go to your Mistake Revision List.</p>
            <button class="btn btn-exam-hero" id="startMockBtn">Start 15-Minute Timed Test &rarr;</button>
          </div>
        `;
        document.getElementById('startMockBtn').addEventListener('click', () => startTimedMock(container, helpers));
        return;
      }

      if (mockIdx >= mockList.length) {
        stopTimers();
        const pct = Math.round((mockScore / mockList.length) * 100);
        body.innerHTML = `
          <div class="quiz-box" style="text-align:center;">
            <span class="brand-badge">Mock Test Complete</span>
            <h3 style="font-family:var(--font-serif);font-size:34px;margin:10px 0;">Score: ${mockScore} / ${mockList.length} (${pct}%)</h3>
            <p style="color:var(--ink-muted);margin-bottom:18px;">${pct >= 80 ? 'Excellent! You are well prepared for your Painting exam.' : 'Review your Mistake Revision List in ArtVault and retake the test!'}</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary" id="retakeMockBtn">Retake Mock Test</button>
              <button class="btn" id="openMistakesFromMockBtn">Review Mistakes (${mistakes.length})</button>
            </div>
          </div>
        `;
        document.getElementById('retakeMockBtn').addEventListener('click', () => startTimedMock(container, helpers));
        document.getElementById('openMistakesFromMockBtn').addEventListener('click', () => {
          mockActive = false; avTab = 'mistakes'; navigateTo('artvault');
        });
        return;
      }

      const item = mockList[mockIdx];
      body.innerHTML = `
        <div class="quiz-box">
          <div class="detail-nav-bar" style="margin-bottom:12px;">
            <button class="btn" id="abortMockBtn">Exit Test</button>
            <div class="quiz-hud">
              <span class="hud-chip">Q ${mockIdx + 1} / ${mockList.length}</span>
              <span class="hud-chip streak">Score: ${mockScore}</span>
              <span class="hud-chip timer">Time: <span id="examMockTimer">${formatMinSec(mockSec)}</span></span>
            </div>
          </div>
          ${item.image ? `<div class="quiz-visual-frame"><img src="${escapeHtml(item.image)}" alt="Mock test artwork" /></div>` : ''}
          <h3 style="font-family:var(--font-serif);font-size:20px;margin-bottom:12px;">Q${mockIdx + 1}. ${escapeHtml(item.q)}</h3>
          <div>${item.options.map((o, i) => `<button class="quiz-option" data-mkopt="${i}">${String.fromCharCode(65 + i)}. ${escapeHtml(o)}</button>`).join('')}</div>
          <div id="mkFeedback" style="margin-top:12px;"></div>
        </div>
      `;

      document.getElementById('abortMockBtn').addEventListener('click', () => { stopTimers(); mockActive = false; renderExamMode(container, helpers); });
      body.querySelectorAll('[data-mkopt]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (mockAnswered) return;
          mockAnswered = true;
          const chosen = Number(btn.dataset.mkopt);
          const all = body.querySelectorAll('[data-mkopt]');
          all.forEach(b => b.disabled = true);
          all[item.answer].classList.add('correct');
          const ok = chosen === item.answer;
          if (ok) mockScore++; else btn.classList.add('wrong');
          recordQuizResult(ok, item);
          document.getElementById('mkFeedback').innerHTML = `
            <div class="hinglish-box" style="margin:8px 0;"><strong>${ok ? 'Correct!' : 'Incorrect (saved to Mistake List).'}</strong> ${escapeHtml(item.exp)}</div>
            <button class="btn btn-primary" id="mkNextBtn">${mockIdx + 1 === mockList.length ? 'Finish &amp; See Result' : 'Next Question &rarr;'}</button>
          `;
          document.getElementById('mkNextBtn').addEventListener('click', () => {
            mockIdx++; mockAnswered = false; renderExamMode(container, helpers);
          });
        });
      });
    }
  }

  window.ArtVault = {
    renderArtVault,
    renderExamMode,
    getStats,
    jumpToFirstIncomplete,
    stopTimers
  };
})();
