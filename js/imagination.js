(function () {
  'use strict';

  let activeWorldIdx = 0;
  let activeRoomIdx = -1; // -1 = World Overview, 0..N-1 = Specific 3D Room/Object
  let rotX = -10;
  let rotY = 0;
  let zoomScale = 1;
  let autoOrbit = false;
  let orbitRaf = null;
  let show30s = false;
  let flagStage = '1947'; // '1906' | '1921' | '1947'

  // 1-Minute Challenge state
  let challengeActive = false;
  let challengeSec = 60;
  let challengeTimer = null;
  let challengePool = [];
  let challengeIdx = 0;
  let challengeScore = 0;
  let challengeAnswered = false;

  // Topic Mini-Quiz state
  let topicQuizIdx = 0;
  let topicQuizScore = 0;
  let topicQuizAnswered = false;

  function stopAnimations() {
    if (orbitRaf) { cancelAnimationFrame(orbitRaf); orbitRaf = null; }
    if (challengeTimer) { clearInterval(challengeTimer); challengeTimer = null; }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function applySceneTransform(smooth) {
    const root = document.getElementById('imSceneRoot');
    if (!root) return;
    root.classList.toggle('smooth', !!smooth);
    root.style.transform = `scale(${zoomScale}) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
  }

  function startOrbitLoop() {
    if (orbitRaf) cancelAnimationFrame(orbitRaf);
    function step() {
      if (!autoOrbit) return;
      rotY = (rotY + 0.35) % 360;
      applySceneTransform(false);
      orbitRaf = requestAnimationFrame(step);
    }
    if (autoOrbit) orbitRaf = requestAnimationFrame(step);
  }

  function buildFlag3DMarkup() {
    if (flagStage === '1906') {
      return `
        <div class="im-flag3d-wrap">
          <div class="im-flag-pole"></div>
          <div class="im-flag-cloth">
            <div class="im-flag-band" data-fband="0" style="background:#15803d;color:#fff;">8 White Lotuses (1906)</div>
            <div class="im-flag-band" data-fband="1" style="background:#facc15;color:#1e3a8a;font-size:15px;">वन्दे मातरम्</div>
            <div class="im-flag-band" data-fband="2" style="background:#dc2626;color:#fff;">Crescent &amp; Sun</div>
          </div>
        </div>
      `;
    }
    if (flagStage === '1921') {
      return `
        <div class="im-flag3d-wrap">
          <div class="im-flag-pole"></div>
          <div class="im-flag-cloth">
            <div class="im-flag-band" data-fband="0" style="background:#f8fafc;color:#0f172a;">White (Peace &amp; Unity)</div>
            <div class="im-flag-band" data-fband="1" style="background:#15803d;color:#fff;">Green + Spinning Charkha</div>
            <div class="im-flag-band" data-fband="2" style="background:#dc2626;color:#fff;">Red (1921 Pingali Venkayya)</div>
          </div>
        </div>
      `;
    }
    return `
      <div class="im-flag3d-wrap">
        <div class="im-flag-pole"></div>
        <div class="im-flag-cloth">
          <div class="im-flag-band" data-fband="0" style="background:#FF9933;color:#141210;">Saffron • Courage &amp; Sacrifice</div>
          <div class="im-flag-band" data-fband="1" style="background:#FFFFFF;color:#000080;">
            <div class="im-chakra-spin" title="24-Spoked Navy Blue Ashoka Chakra"></div>
          </div>
          <div class="im-flag-band" data-fband="2" style="background:#138808;color:#fff;">Green • Growth &amp; Prosperity</div>
        </div>
      </div>
    `;
  }

  function render(container, helpers) {
    stopAnimations();
    const { openLightbox, openArtwork, escapeHtml } = helpers;
    const world = IMAGINATION_WORLDS[activeWorldIdx];
    const isFlag = world.environmentType === 'flag3d';
    const currentNote = activeRoomIdx >= 0 && world.rooms[activeRoomIdx] ? world.rooms[activeRoomIdx] : world;
    const radius = window.innerWidth < 640 ? 155 : 210;
    const stepDeg = 360 / Math.max(1, world.rooms.length);

    container.innerHTML = `
      <section class="im-hero">
        <div class="im-hero-top">
          <div>
            <span class="brand-badge">3D IMAGINATION NOTES • Learn Once, Remember Forever</span>
            <h2>${escapeHtml(world.worldName)}</h2>
            <p>${escapeHtml(world.subtitle)} — Understand in 2 minutes, revise in 30 seconds.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn ${show30s ? 'btn-ok' : 'btn-primary'}" id="imToggle30sBtn">${show30s ? 'Hide 30s Summary' : '30-Sec Summary'}</button>
            <button class="btn btn-pyq" id="imStartChallengeBtn">1-Min Revision Challenge</button>
          </div>
        </div>
        ${show30s ? `<div class="im-summary30"><strong>30-Second Rapid Summary (${escapeHtml(world.title)}):</strong> ${escapeHtml(world.summary30s)}</div>` : ''}
      </section>

      <!-- 9 Worlds Strip -->
      <div class="im-world-strip" id="imWorldStrip">
        ${IMAGINATION_WORLDS.map((w, idx) => `
          <button class="im-world-pill ${idx === activeWorldIdx ? 'active' : ''}" data-widx="${idx}">
            <span class="im-world-num">${w.chapterNum === 9 ? 'Flag' : `Ch ${w.chapterNum}`}</span>
            <span>${escapeHtml(w.title)}</span>
          </button>
        `).join('')}
      </div>

      ${challengeActive ? renderChallengeMarkup(escapeHtml) : `
        <div class="im-workspace">
          <!-- LEFT: REAL INTERACTIVE 3D STAGE -->
          <div class="im-stage-card" style="--world-color:${world.themeColor};--world-glow:${world.accentGlow};">
            <div class="im-stage-header">
              <div>
                <div class="im-stage-title">${escapeHtml(world.worldName)}</div>
                <div class="im-stage-sub">${isFlag ? 'Click 1906 / 1921 / 1947 to morph the 3D Flag live' : 'Drag to rotate 360° • Click any 3D room/pedestal to enter'}</div>
              </div>
              <button class="btn" style="padding:5px 10px;font-size:12px;" id="imOverviewBtn">${activeRoomIdx === -1 ? 'Overview Active' : 'Chapter Overview'}</button>
            </div>

            <div class="im-viewport" id="imViewport">
              <div class="im-drag-hint">Drag 3D Space • Tap Object</div>
              <div class="im-scene-root" id="imSceneRoot">
                <div class="im-floor-3d"></div>
                ${isFlag ? buildFlag3DMarkup() : world.rooms.map((r, rIdx) => {
                  const angle = rIdx * stepDeg;
                  return `
                    <div class="im-node-3d ${rIdx === activeRoomIdx ? 'active' : ''}" data-ridx="${rIdx}"
                         style="transform: rotateY(${angle}deg) translateZ(${radius}px);">
                      <div class="im-node-panel">
                        <div class="im-node-tag">${escapeHtml(r.label)}</div>
                        <img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.title)}" loading="lazy" />
                        <div>
                          <div class="im-node-title">${escapeHtml(r.title)}</div>
                          <div class="im-node-artist">${escapeHtml(r.artist)}</div>
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="im-stage-controls">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn" id="imRotLeftBtn">&larr; Rotate</button>
                <button class="btn" id="imRotRightBtn">Rotate &rarr;</button>
                <button class="btn ${autoOrbit ? 'btn-ok' : ''}" id="imAutoOrbitBtn">${autoOrbit ? 'Stop Orbit' : 'Auto-Orbit'}</button>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn" id="imZoomOutBtn">-</button>
                <button class="btn" id="imReset3dBtn">Reset</button>
                <button class="btn" id="imZoomInBtn">+</button>
              </div>
            </div>

            <div class="im-room-tabs">
              <button class="im-room-chip ${activeRoomIdx === -1 ? 'active' : ''}" data-chip="-1">World Overview</button>
              ${world.rooms.map((r, idx) => `
                <button class="im-room-chip ${idx === activeRoomIdx ? 'active' : ''}" data-chip="${idx}">${escapeHtml(r.label)}</button>
              `).join('')}
            </div>
          </div>

          <!-- RIGHT: 6-PART ULTRA-SHORT VISUAL NOTE -->
          <div class="im-note-card">
            <div class="im-note-top">
              ${currentNote.image ? `<img class="im-note-thumb" id="imNoteThumb" src="${escapeHtml(currentNote.image)}" alt="${escapeHtml(currentNote.title)}" title="Click to zoom original artwork" />` : ''}
              <div style="flex:1;min-width:0;">
                <span class="brand-badge">${activeRoomIdx === -1 ? escapeHtml(world.title) : escapeHtml(currentNote.label)}</span>
                <h3 style="font-family:var(--font-serif);font-size:21px;margin-top:4px;line-height:1.25;">${escapeHtml(currentNote.title)}</h3>
                ${currentNote.artist ? `<div style="font-size:13px;color:var(--accent);font-weight:700;">${escapeHtml(currentNote.artist)}</div>` : ''}
              </div>
              ${currentNote.artworkId ? `<button class="btn" id="imFullArtBtn" style="font-size:12px;">Full Notes</button>` : ''}
            </div>

            <div class="im-note-grid">
              <div class="im-block">
                <div class="im-block-label">1. What is it?</div>
                <p>${escapeHtml(currentNote.whatIsIt)}</p>
              </div>

              <div class="im-block im-imagine-block">
                <div class="im-block-label">2. Imagine it (3D Visual Scene)</div>
                <p>${escapeHtml(currentNote.imagineIt)}</p>
              </div>

              <div class="im-block">
                <div class="im-block-label">3. Remember these</div>
                <ul>${currentNote.rememberThese.map(pt => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>
              </div>

              <div class="im-block">
                <div class="im-block-label">4. Exam answer (CBSE-Ready)</div>
                <p>${escapeHtml(currentNote.examAnswer)}</p>
              </div>

              <div class="im-block im-memory-block">
                <div class="im-block-label">5. Memory trick</div>
                <p style="font-weight:700;">${escapeHtml(currentNote.memoryTrick)}</p>
              </div>

              <div class="im-block">
                <div class="im-block-label">6. Quick recall (Tap to Reveal)</div>
                ${world.quickRecall.map((qr, qIdx) => `
                  <details class="im-recall-item">
                    <summary>Q${qIdx + 1}. ${escapeHtml(qr.q)}</summary>
                    <div class="im-recall-ans">Ans: ${escapeHtml(qr.a)}</div>
                  </details>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- TOPIC QUICK QUIZ -->
        <div class="im-bottom-tools">
          <div class="im-tool-panel" id="imTopicQuizBox"></div>
        </div>
      `}
    `;

    // Bind World Selector
    container.querySelectorAll('[data-widx]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeWorldIdx = Number(btn.dataset.widx);
        activeRoomIdx = -1;
        rotX = -10; rotY = 0; zoomScale = 1; autoOrbit = false;
        topicQuizIdx = 0; topicQuizScore = 0; topicQuizAnswered = false;
        challengeActive = false;
        render(container, helpers);
      });
    });

    document.getElementById('imToggle30sBtn').addEventListener('click', () => {
      show30s = !show30s;
      render(container, helpers);
    });

    document.getElementById('imStartChallengeBtn').addEventListener('click', () => {
      startOneMinChallenge(container, helpers);
    });

    if (challengeActive) {
      bindChallengeEvents(container, helpers);
      return;
    }

    // Bind 3D Drag Rotation (Mouse + Touch)
    const viewport = document.getElementById('imViewport');
    let dragging = false, lastX = 0, lastY = 0;
    viewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.im-node-3d') || e.target.closest('.im-flag-band')) return;
      dragging = true;
      autoOrbit = false;
      lastX = e.clientX;
      lastY = e.clientY;
      viewport.setPointerCapture(e.pointerId);
    });
    viewport.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.45;
      rotX = Math.max(-34, Math.min(24, rotX - dy * 0.25));
      applySceneTransform(false);
    });
    viewport.addEventListener('pointerup', () => { dragging = false; });

    function selectRoom(rIdx) {
      activeRoomIdx = rIdx;
      autoOrbit = false;
      if (isFlag && rIdx >= 0) {
        flagStage = rIdx === 0 ? '1906' : (rIdx === 1 ? '1921' : '1947');
      } else if (rIdx >= 0) {
        rotY = -(rIdx * stepDeg);
        rotX = -6;
      }
      render(container, helpers);
      applySceneTransform(true);
    }

    container.querySelectorAll('[data-ridx]').forEach(node => {
      node.addEventListener('click', (e) => {
        e.stopPropagation();
        selectRoom(Number(node.dataset.ridx));
      });
    });
    container.querySelectorAll('[data-chip]').forEach(chip => {
      chip.addEventListener('click', () => selectRoom(Number(chip.dataset.chip)));
    });
    document.getElementById('imOverviewBtn').addEventListener('click', () => selectRoom(-1));

    document.getElementById('imRotLeftBtn').addEventListener('click', () => {
      autoOrbit = false; rotY += stepDeg; applySceneTransform(true);
    });
    document.getElementById('imRotRightBtn').addEventListener('click', () => {
      autoOrbit = false; rotY -= stepDeg; applySceneTransform(true);
    });
    document.getElementById('imAutoOrbitBtn').addEventListener('click', () => {
      autoOrbit = !autoOrbit;
      render(container, helpers);
    });
    document.getElementById('imZoomInBtn').addEventListener('click', () => {
      zoomScale = Math.min(1.35, +(zoomScale + 0.12).toFixed(2));
      applySceneTransform(true);
    });
    document.getElementById('imZoomOutBtn').addEventListener('click', () => {
      zoomScale = Math.max(0.72, +(zoomScale - 0.12).toFixed(2));
      applySceneTransform(true);
    });
    document.getElementById('imReset3dBtn').addEventListener('click', () => {
      rotX = -10; rotY = 0; zoomScale = 1; autoOrbit = false;
      applySceneTransform(true);
    });

    const thumb = document.getElementById('imNoteThumb');
    if (thumb) {
      thumb.addEventListener('click', () => openLightbox(currentNote.image, `${currentNote.title} — ${currentNote.artist || world.title}`));
    }
    const fullBtn = document.getElementById('imFullArtBtn');
    if (fullBtn && currentNote.artworkId) {
      fullBtn.addEventListener('click', () => openArtwork(currentNote.artworkId));
    }

    applySceneTransform(false);
    if (autoOrbit) startOrbitLoop();
    renderTopicQuiz(world, escapeHtml);
  }

  function renderTopicQuiz(world, escapeHtml) {
    const box = document.getElementById('imTopicQuizBox');
    if (!box) return;
    if (topicQuizIdx >= world.quiz.length) {
      box.innerHTML = `
        <span class="brand-badge">Topic Quick Quiz Complete</span>
        <h3 style="font-family:var(--font-serif);font-size:22px;margin:8px 0;">Score: ${topicQuizScore} / ${world.quiz.length}</h3>
        <button class="btn btn-primary" id="imRetryTopicQ">Retry Topic Quiz</button>
      `;
      document.getElementById('imRetryTopicQ').addEventListener('click', () => {
        topicQuizIdx = 0; topicQuizScore = 0; topicQuizAnswered = false;
        renderTopicQuiz(world, escapeHtml);
      });
      return;
    }

    const item = world.quiz[topicQuizIdx];
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <span class="brand-badge">Quick Topic Quiz • ${escapeHtml(world.title)}</span>
        <span class="nav-pill">Q ${topicQuizIdx + 1} / ${world.quiz.length}</span>
      </div>
      <h3 style="font-family:var(--font-serif);font-size:18px;margin-bottom:8px;">${escapeHtml(item.q)}</h3>
      <div>
        ${item.options.map((opt, idx) => `<button class="quiz-option" data-tq="${idx}">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>`).join('')}
      </div>
      <div id="imTqFeedback" style="margin-top:12px;"></div>
    `;

    box.querySelectorAll('[data-tq]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (topicQuizAnswered) return;
        topicQuizAnswered = true;
        const chosen = Number(btn.dataset.tq);
        const all = box.querySelectorAll('[data-tq]');
        all.forEach(b => b.disabled = true);
        all[item.answer].classList.add('correct');
        if (chosen === item.answer) topicQuizScore++;
        else btn.classList.add('wrong');
        document.getElementById('imTqFeedback').innerHTML = `
          <div class="hinglish-box" style="margin:8px 0;"><strong>${chosen === item.answer ? 'Correct!' : 'Incorrect.'}</strong> ${escapeHtml(item.exp)}</div>
          <button class="btn btn-primary" id="imNextTqBtn">${topicQuizIdx + 1 === world.quiz.length ? 'Finish Quiz' : 'Next Question &rarr;'}</button>
        `;
        document.getElementById('imNextTqBtn').addEventListener('click', () => {
          topicQuizIdx++; topicQuizAnswered = false;
          renderTopicQuiz(world, escapeHtml);
        });
      });
    });
  }

  // === 1-MINUTE REVISION CHALLENGE (ACROSS ALL 9 WORLDS) ===
  function startOneMinChallenge(container, helpers) {
    stopAnimations();
    challengeActive = true;
    challengeSec = 60;
    challengeIdx = 0;
    challengeScore = 0;
    challengeAnswered = false;
    challengePool = shuffle(IMAGINATION_WORLDS.flatMap(w => w.quiz.map(q => ({ ...q, worldTitle: w.title }))));

    challengeTimer = setInterval(() => {
      challengeSec--;
      const el = document.getElementById('imChalTimer');
      if (el) el.textContent = `${challengeSec}s`;
      if (challengeSec <= 0) {
        stopAnimations();
        challengeIdx = challengePool.length;
        render(container, helpers);
      }
    }, 1000);
    render(container, helpers);
  }

  function renderChallengeMarkup(escapeHtml) {
    if (challengeIdx >= challengePool.length) {
      return `
        <div class="quiz-box" style="text-align:center;">
          <span class="brand-badge">1-Minute Revision Challenge Complete</span>
          <h2 style="font-family:var(--font-serif);font-size:32px;margin:10px 0;">Score: ${challengeScore} Points</h2>
          <p style="color:var(--ink-muted);margin-bottom:16px;">Awesome rapid revision across all 9 3D Imagination Worlds!</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" id="imChalRetry">Play Again (60s)</button>
            <button class="btn" id="imChalExit">Back to 3D Worlds</button>
          </div>
        </div>
      `;
    }
    const item = challengePool[challengeIdx];
    return `
      <div class="quiz-box">
        <div class="detail-nav-bar" style="margin-bottom:12px;">
          <button class="btn" id="imChalExit">&larr; Exit Challenge</button>
          <div class="quiz-hud">
            <span class="hud-chip">${escapeHtml(item.worldTitle)}</span>
            <span class="hud-chip streak">Score: ${challengeScore}</span>
            <span class="hud-chip timer">Time: <span id="imChalTimer">${challengeSec}s</span></span>
          </div>
        </div>
        <h3 style="font-family:var(--font-serif);font-size:20px;margin-bottom:12px;">Q${challengeIdx + 1}. ${escapeHtml(item.q)}</h3>
        <div>
          ${item.options.map((opt, idx) => `<button class="quiz-option" data-cq="${idx}">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>`).join('')}
        </div>
        <div id="imChalFeedback" style="margin-top:12px;"></div>
      </div>
    `;
  }

  function bindChallengeEvents(container, helpers) {
    const exitBtn = document.getElementById('imChalExit');
    if (exitBtn) exitBtn.addEventListener('click', () => {
      stopAnimations(); challengeActive = false; render(container, helpers);
    });
    const retryBtn = document.getElementById('imChalRetry');
    if (retryBtn) retryBtn.addEventListener('click', () => startOneMinChallenge(container, helpers));

    const item = challengePool[challengeIdx];
    if (!item) return;
    container.querySelectorAll('[data-cq]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (challengeAnswered) return;
        challengeAnswered = true;
        const chosen = Number(btn.dataset.cq);
        const all = container.querySelectorAll('[data-cq]');
        all.forEach(b => b.disabled = true);
        all[item.answer].classList.add('correct');
        if (chosen === item.answer) challengeScore++;
        else btn.classList.add('wrong');
        document.getElementById('imChalFeedback').innerHTML = `
          <div class="hinglish-box" style="margin:8px 0;"><strong>${chosen === item.answer ? 'Correct!' : 'Incorrect.'}</strong> ${helpers.escapeHtml(item.exp)}</div>
          <button class="btn btn-primary" id="imChalNext">Next &rarr;</button>
        `;
        document.getElementById('imChalNext').addEventListener('click', () => {
          challengeIdx++; challengeAnswered = false; render(container, helpers);
        });
      });
    });
  }

  window.ImaginationNotes = { render, stopAnimations };
})();
