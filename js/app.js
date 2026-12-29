(function () {
  'use strict';

  const STORAGE_LEARNED = 'cbse_painting_049_learned_v1';
  const STORAGE_PYQ_DONE = 'cbse_painting_049_pyq_done_v1';
  const STORAGE_THEME = 'cbse_painting_049_theme_v1';
  const STORAGE_BEST_RAPID = 'cbse_painting_049_best_rapid_v1';

  // Safe localStorage wrapper (prevents crash in Private/Incognito or restricted mobile WebViews)
  function safeGet(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function safeSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) { /* ignore quota / private mode error */ }
  }
  function safeJsonArray(key) {
    try {
      const parsed = JSON.parse(safeGet(key, '[]'));
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  let learnedSet = new Set(safeJsonArray(STORAGE_LEARNED));
  let pyqDoneSet = new Set(safeJsonArray(STORAGE_PYQ_DONE));

  let currentView = 'dashboard';
  let currentChapterId = null;
  let currentArtworkId = null;
  let searchQuery = '';

  // 3D Gallery & Flashcard state
  let galleryIdx = 0;
  let flashcardIdx = 0;
  let flashcardFlipped = false;

  // PYQ Filter state
  let pyqChapterFilter = 'all';
  let pyqMarksFilter = 'all';

  // Quiz Arena state
  let quizMode = 'menu';
  let quizChapterFilter = 'all';
  let quizList = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizAttempted = 0;
  let quizStreak = 0;
  let quizBestStreak = 0;
  let quizAnswered = false;
  let rapidSeconds = 60;
  let rapidTimerId = null;

  let lightboxZoom = 1;

  const contentEl = document.getElementById('appContent');
  const chapterNavEl = document.getElementById('chapterNav');
  const sidebarEl = document.getElementById('sidebar');
  const backdropEl = document.getElementById('sidebarBackdrop');
  const searchInput = document.getElementById('searchInput');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const lightboxEl = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  const isFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // === SIDEBAR DRAWER CONTROLS (PHONE & TABLET) ===
  function openSidebar() {
    sidebarEl.classList.add('open');
    backdropEl.classList.add('open');
    document.body.classList.add('sidebar-open');
  }
  function closeSidebar() {
    sidebarEl.classList.remove('open');
    backdropEl.classList.remove('open');
    document.body.classList.remove('sidebar-open');
  }

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    if (sidebarEl.classList.contains('open')) closeSidebar();
    else openSidebar();
  });
  document.getElementById('closeSidebarBtn').addEventListener('click', closeSidebar);
  backdropEl.addEventListener('click', closeSidebar);

  // === BATTERY-FRIENDLY 3D AMBIENT PARTICLE CANVAS ===
  function initAmbientCanvas() {
    const canvas = document.getElementById('ambient3dCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const count = window.innerWidth < 768 ? 16 : 36;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random() * 1.3 + 0.4,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: Math.random() * 2.1 + 1.0
    }));

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      if (currentView === 'gallery3d') update3DStage();
    });

    function tick() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
        ctx.fillStyle = isDark ? 'rgba(247, 200, 115, 0.36)' : 'rgba(196, 69, 36, 0.2)';
        for (const p of particles) {
          p.x += p.vx * p.z;
          p.y += p.vy * p.z;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  function stopRapidTimer() {
    if (rapidTimerId) {
      clearInterval(rapidTimerId);
      rapidTimerId = null;
    }
  }

  function saveLearned() {
    safeSet(STORAGE_LEARNED, JSON.stringify(Array.from(learnedSet)));
    updateProgressUI();
  }

  function toggleLearned(id) {
    if (learnedSet.has(id)) learnedSet.delete(id);
    else learnedSet.add(id);
    saveLearned();
  }

  function togglePyqDone(pid) {
    if (pyqDoneSet.has(pid)) pyqDoneSet.delete(pid);
    else pyqDoneSet.add(pid);
    safeSet(STORAGE_PYQ_DONE, JSON.stringify(Array.from(pyqDoneSet)));
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function totalPyqCount() {
    return CHAPTER_PYQS.reduce((sum, ch) => sum + ch.questions.length, 0);
  }

  function updateProgressUI() {
    const count = learnedSet.size;
    const pct = Math.round((count / ARTWORKS.length) * 100);
    document.getElementById('sidebarProgressText').textContent = `${count} / ${ARTWORKS.length}`;
    document.getElementById('sidebarProgressBar').style.width = `${pct}%`;
  }

  function initTheme() {
    const saved = safeGet(STORAGE_THEME, 'dark');
    document.documentElement.setAttribute('data-theme', saved);
    themeToggleBtn.textContent = saved === 'dark' ? 'Light Glass' : 'Dark Glass';
  }

  const langToggleBtn = document.getElementById('langToggleBtn');
  if (langToggleBtn && window.AppLang) {
    window.AppLang.syncButton();
    langToggleBtn.addEventListener('click', () => {
      window.AppLang.toggle();
      render();
    });
  }

  themeToggleBtn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    safeSet(STORAGE_THEME, next);
    themeToggleBtn.textContent = next === 'dark' ? 'Light Glass' : 'Dark Glass';
  });

  function navigateTo(view, chapterId) {
    stopRapidTimer();
    if (window.ImaginationNotes) window.ImaginationNotes.stopAnimations();
    if (window.ArtVault) window.ArtVault.stopTimers();
    if (window.Book3D) window.Book3D.stopAnimations();
    currentView = view;
    currentChapterId = chapterId || null;
    if (view === 'quiz') quizMode = 'menu';
    if (view !== 'all') {
      searchQuery = '';
      searchInput.value = '';
    }
    setActiveNav(chapterId ? null : view, chapterId || null);
    closeSidebar();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const qAv = document.getElementById('quickAvBtn');
  if (qAv) qAv.addEventListener('click', () => { if (window.ArtVault) window.ArtVault.jumpToFirstIncomplete(); navigateTo('artvault'); });
  const qEx = document.getElementById('quickExamBtn');
  if (qEx) qEx.addEventListener('click', () => navigateTo('exam'));
  const qIm = document.getElementById('quickImBtn');
  if (qIm) qIm.addEventListener('click', () => navigateTo('imagination'));
  const q3d = document.getElementById('quick3dBtn'); if (q3d) q3d.addEventListener('click', () => navigateTo('gallery3d'));
  const qPyq = document.getElementById('quickPyqBtn'); if (qPyq) qPyq.addEventListener('click', () => { pyqChapterFilter = 'all'; pyqMarksFilter = 'all'; navigateTo('pyqs'); });

  document.getElementById('printBtn').addEventListener('click', () => {
    document.querySelectorAll('details.qa-item').forEach(d => d.open = true);
    window.print();
  });

  // Mobile Bottom Nav bindings
  document.querySelectorAll('#mobileBottomNav .mb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.mbView;
      if (v === 'pyqs') { pyqChapterFilter = 'all'; pyqMarksFilter = 'all'; }
      navigateTo(v);
    });
  });

  // === UNIVERSAL 3D GLASS TILT (Pointer Devices Only — Never Gets Stuck on Phone/Tab!) ===
  function attach3DTilt(selector, strength) {
    const maxDeg = strength || 12;
    contentEl.querySelectorAll(selector).forEach(card => {
      card.classList.add('tilt-3d');
      if (!isFinePointer) return;
      if (!card.querySelector('.card-glare')) {
        const g = document.createElement('div');
        g.className = 'card-glare';
        card.appendChild(g);
      }
      const glare = card.querySelector('.card-glare');
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotY = (x - 0.5) * maxDeg;
        const rotX = (0.5 - y) * maxDeg;
        card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.22), transparent 62%)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        glare.style.opacity = '0';
      });
    });
  }

  // === SCROLL-SAFE LIGHTBOX (Fixes Mobile Zoom Clipping + Double-Tap Zoom) ===
  function applyLightboxZoom() {
    if (lightboxZoom <= 1) {
      lightboxImg.style.width = 'auto';
      lightboxImg.style.maxWidth = '92vw';
      lightboxImg.style.maxHeight = '80vh';
    } else {
      lightboxImg.style.maxWidth = 'none';
      lightboxImg.style.maxHeight = 'none';
      lightboxImg.style.width = `${Math.round(lightboxZoom * 88)}vw`;
    }
  }
  function openLightbox(src, caption) {
    if (!src) return;
    lightboxZoom = 1;
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    applyLightboxZoom();
    lightboxCaption.textContent = caption;
    lightboxEl.classList.add('open');
    document.body.classList.add('sidebar-open');
  }
  function closeLightbox() {
    lightboxEl.classList.remove('open');
    if (!sidebarEl.classList.contains('open')) document.body.classList.remove('sidebar-open');
  }
  document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
  document.getElementById('zoomInBtn').addEventListener('click', () => {
    lightboxZoom = Math.min(2.75, +(lightboxZoom + 0.35).toFixed(2));
    applyLightboxZoom();
  });
  document.getElementById('zoomOutBtn').addEventListener('click', () => {
    lightboxZoom = Math.max(1, +(lightboxZoom - 0.35).toFixed(2));
    applyLightboxZoom();
  });
  document.getElementById('zoomResetBtn').addEventListener('click', () => {
    lightboxZoom = 1;
    applyLightboxZoom();
  });
  lightboxImg.addEventListener('dblclick', () => {
    lightboxZoom = lightboxZoom > 1 ? 1 : 1.75;
    applyLightboxZoom();
  });
  lightboxEl.addEventListener('click', (e) => {
    if (e.target === lightboxEl || e.target.id === 'lightboxStage') closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxEl.classList.contains('open')) closeLightbox();
      else closeSidebar();
    }
    if (lightboxEl.classList.contains('open')) return;
    if (currentView === 'detail') {
      if (e.key === 'ArrowRight' && currentArtworkId < ARTWORKS.length) openArtwork(currentArtworkId + 1);
      if (e.key === 'ArrowLeft' && currentArtworkId > 1) openArtwork(currentArtworkId - 1);
    } else if (currentView === 'gallery3d') {
      if (e.key === 'ArrowRight') { galleryIdx = (galleryIdx + 1) % ARTWORKS.length; update3DStage(); }
      if (e.key === 'ArrowLeft') { galleryIdx = (galleryIdx - 1 + ARTWORKS.length) % ARTWORKS.length; update3DStage(); }
    }
  });

  function renderSidebarChapters() {
    chapterNavEl.innerHTML = CHAPTERS.map(ch => `
      <button class="nav-btn" data-chapter="${ch.id}">
        <span>Ch ${ch.id}: ${escapeHtml(ch.short)}</span>
        <span class="nav-pill">${ch.count}</span>
      </button>
    `).join('');

    chapterNavEl.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => navigateTo('chapter', Number(btn.dataset.chapter)));
    });
  }

  function setActiveNav(viewName, chapterId) {
    document.querySelectorAll('.sidebar .nav-btn[data-view]').forEach(b => {
      b.classList.toggle('active', b.dataset.view === viewName);
    });
    document.querySelectorAll('#chapterNav .nav-btn').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.chapter) === chapterId);
    });
    document.querySelectorAll('#mobileBottomNav .mb-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mbView === viewName);
    });
  }

  document.querySelectorAll('.sidebar .nav-btn[data-view]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.view));
  });

  searchInput.addEventListener('input', (e) => {
    stopRapidTimer();
    searchQuery = e.target.value.trim().toLowerCase();
    currentView = 'all';
    currentChapterId = null;
    setActiveNav('all', null);
    render();
  });

  function openArtwork(id) {
    stopRapidTimer();
    currentView = 'detail';
    currentArtworkId = id;
    const art = ARTWORKS.find(a => a.id === id);
    setActiveNav(null, art ? art.chapterId : null);
    closeSidebar();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderArtworkCard(art) {
    const isLearned = learnedSet.has(art.id);
    return `
      <article class="art-card" data-art-id="${art.id}">
        <div class="art-thumb-wrap">
          <span class="art-num-badge">#${art.id}</span>
          ${isLearned ? '<span class="art-learned-badge">Learned</span>' : ''}
          <img src="${escapeHtml(art.image)}" alt="${escapeHtml(art.title)} by ${escapeHtml(art.artist)}" loading="lazy" decoding="async" />
        </div>
        <div class="art-card-body">
          <h3 class="art-card-title">${escapeHtml(art.title)}</h3>
          <div class="art-card-artist">${escapeHtml(art.artist)}</div>
          <div class="art-card-school">${escapeHtml(art.school)} • ${escapeHtml(art.subSchool)}</div>
        </div>
      </article>
    `;
  }

  function bindCardClicks() {
    contentEl.querySelectorAll('.art-card').forEach(card => {
      card.addEventListener('click', () => openArtwork(Number(card.dataset.artId)));
    });
    attach3DTilt('.art-card', 14);
  }

  // === SWIPE HELPER FOR TOUCH DEVICES (PHONE & TABLET) ===
  function attachSwipe(el, onLeft, onRight) {
    let startX = 0, startY = 0;
    el.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) onLeft();
        else onRight();
      }
    }, { passive: true });
  }

  // === 3D DASHBOARD ===
  function renderDashboard() {
    const pct = Math.round((learnedSet.size / ARTWORKS.length) * 100);
    const totalPyqs = totalPyqCount();
    const bestRapid = safeGet(STORAGE_BEST_RAPID, '0');

    contentEl.innerHTML = `
      <section class="av-launch-banner">
        <span class="brand-badge">ARTVAULT – ONE DAY MASTER REVISION • CBSE Painting (049)</span>
        <h2 class="av-launch-title">Revise the Entire Class 12 Painting Syllabus in One Guided Flow</h2>
        <p class="av-launch-sub">Click one button to revise all 36 CBSE syllabus topics (all 29 artworks + 6 schools + Indian National Flag) at 10-min, 30-min, or 60-min speed with 3D scenes, Hinglish notes, active recall, and auto-repeating mistake lists.</p>
        <div class="av-cta-row">
          <button class="btn btn-revise-hero" id="heroReviseAllBtn">REVISE ENTIRE SYLLABUS &rarr;</button>
          <button class="btn btn-exam-hero" id="heroExamTomorrowBtn">EXAM TOMORROW</button>
        </div>
        <div class="quick-tiles-grid">
          <button class="quick-tile-btn" id="heroBook3dBtn"><span>3D NCERT Book</span><span>&rarr;</span></button>
          <button class="quick-tile-btn" id="heroPyqBtn"><span>Practice Qs (${totalPyqs})</span><span>&rarr;</span></button>
          <button class="quick-tile-btn" id="heroQuizBtn"><span>Quiz Arena</span><span>&rarr;</span></button>
          <button class="quick-tile-btn" id="heroImBtn"><span>3D Visual Notes</span><span>&rarr;</span></button>
        </div>
        ${(() => {
          const av = window.ArtVault ? window.ArtVault.getStats() : null;
          if (!av) return '';
          return `
            <div class="av-metrics-grid">
              <div class="av-metric-box">
                <div class="av-metric-label">Syllabus Completion</div>
                <div class="av-metric-val">${av.pct}%</div>
                <div class="av-metric-sub">${av.completed} completed • ${av.remaining} remaining</div>
              </div>
              <div class="av-metric-box">
                <div class="av-metric-label">Est. Time Remaining</div>
                <div class="av-metric-val">~${av.estMin}m</div>
                <div class="av-metric-sub">At ${av.speedMode}-min revision speed</div>
              </div>
              <div class="av-metric-box">
                <div class="av-metric-label">Correct Quiz Answers</div>
                <div class="av-metric-val">${av.correctQuiz}</div>
                <div class="av-metric-sub">Out of ${av.totalQuiz} answered</div>
              </div>
              <div class="av-metric-box">
                <div class="av-metric-label">Weak Topics / Mistakes</div>
                <div class="av-metric-val" style="color:${av.weakCount + av.mistakesCount > 0 ? '#ef4444' : 'var(--ok)'};">${av.weakCount + av.mistakesCount}</div>
                <div class="av-metric-sub">${av.weakCount} weak • ${av.mistakesCount} mistakes</div>
              </div>
            </div>
          `;
        })()}
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Artworks Loaded</div>
          <div class="stat-value">29 / 29</div>
          <div class="stat-sub">100% Complete + Flag</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Practice Qs</div>
          <div class="stat-value">${pyqDoneSet.size} / ${totalPyqs}</div>
          <div class="stat-sub">1M, 2M &amp; 6M Board Qs</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Study Progress</div>
          <div class="stat-value">${pct}%</div>
          <div class="stat-sub">${learnedSet.size} of 29 Learned</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Quiz &amp; Rapid Best</div>
          <div class="stat-value">${MCQ_QUESTIONS.length} Qs</div>
          <div class="stat-sub">Rapid High Score: ${bestRapid}</div>
        </div>
      </section>

      <div class="section-heading">
        <span>Explore Chapters (Artworks + Practice Qs)</span>
        <button class="btn btn-primary" id="dashAllBtn">All 29 Artworks</button>
      </div>
      <section class="chapter-grid">
        ${CHAPTERS.map(ch => {
          const chArts = ARTWORKS.filter(a => a.chapterId === ch.id);
          const chLearned = chArts.filter(a => learnedSet.has(a.id)).length;
          const chPyq = CHAPTER_PYQS.find(p => p.chapterId === ch.id);
          const pyqLen = chPyq ? chPyq.questions.length : 0;
          return `
            <div class="chapter-card" data-open-ch="${ch.id}">
              <h3>${escapeHtml(ch.title)}</h3>
              <p>${escapeHtml(ch.desc)}</p>
              <div class="chapter-meta">
                <span>${ch.count} Artworks • ${pyqLen} Practice Qs</span>
                <span>${chLearned}/${ch.count} Learned</span>
              </div>
            </div>
          `;
        }).join('')}
      </section>
    `;

    document.getElementById('heroReviseAllBtn').addEventListener('click', () => { if (window.ArtVault) window.ArtVault.jumpToFirstIncomplete(); navigateTo('artvault'); });
    document.getElementById('heroExamTomorrowBtn').addEventListener('click', () => navigateTo('exam'));
    document.getElementById('heroBook3dBtn').addEventListener('click', () => navigateTo('book3d'));
    const _heroHoloBtn = document.getElementById('heroHoloBtn'); if (_heroHoloBtn) _heroHoloBtn.addEventListener('click', () => navigateTo('holo'));
    document.getElementById('heroImBtn').addEventListener('click', () => navigateTo('imagination'));
    const _hero3dBtn = document.getElementById('hero3dBtn'); if (_hero3dBtn) _hero3dBtn.addEventListener('click', () => navigateTo('gallery3d'));
    document.getElementById('heroPyqBtn').addEventListener('click', () => { pyqChapterFilter = 'all'; pyqMarksFilter = 'all'; navigateTo('pyqs'); });
    document.getElementById('heroQuizBtn').addEventListener('click', () => navigateTo('quiz'));
    const _heroFlashBtn = document.getElementById('heroFlashBtn'); if (_heroFlashBtn) _heroFlashBtn.addEventListener('click', () => navigateTo('flashcards'));
    document.getElementById('dashAllBtn').addEventListener('click', () => navigateTo('all'));
    contentEl.querySelectorAll('[data-open-ch]').forEach(card => {
      card.addEventListener('click', () => navigateTo('chapter', Number(card.dataset.openCh)));
    });

    attach3DTilt('.stat-card', 10);
    attach3DTilt('.chapter-card', 13);
  }

  // === 3D VIRTUAL MUSEUM GALLERY (TOUCH SWIPE + RESPONSIVE SPACING) ===
  function render3DGallery() {
    contentEl.innerHTML = `
      <div class="gallery3d-shell">
        <span class="brand-badge">Swipe Left / Right • Arrow Keys • Slider</span>
        <h2 style="font-family:var(--font-serif);font-size:clamp(21px,3vw,28px);margin-top:6px;">3D Virtual Indian Art Museum</h2>
        <div class="stage-3d" id="stage3d">
          ${ARTWORKS.map((art, i) => `
            <div class="slide-3d" data-sidx="${i}">
              <img src="${escapeHtml(art.image)}" alt="${escapeHtml(art.title)}" loading="lazy" decoding="async" />
              <div class="slide-3d-meta">
                <h3>#${art.id} ${escapeHtml(art.title)}</h3>
                <p>${escapeHtml(art.artist)} • ${escapeHtml(art.subSchool)}</p>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="gallery3d-controls">
          <button class="btn" id="g3dPrev">&larr; Prev</button>
          <button class="btn btn-primary" id="g3dOpen">Open Notes</button>
          <button class="btn" id="g3dZoom">Zoom</button>
          <button class="btn" id="g3dNext">Next &rarr;</button>
        </div>
        <input type="range" class="gallery3d-slider" id="g3dRange" min="0" max="${ARTWORKS.length - 1}" value="${galleryIdx}" />
      </div>
    `;

    const goPrev = () => { galleryIdx = (galleryIdx - 1 + ARTWORKS.length) % ARTWORKS.length; update3DStage(); };
    const goNext = () => { galleryIdx = (galleryIdx + 1) % ARTWORKS.length; update3DStage(); };

    document.getElementById('g3dPrev').addEventListener('click', goPrev);
    document.getElementById('g3dNext').addEventListener('click', goNext);
    document.getElementById('g3dOpen').addEventListener('click', () => openArtwork(ARTWORKS[galleryIdx].id));
    document.getElementById('g3dZoom').addEventListener('click', () => {
      const a = ARTWORKS[galleryIdx];
      openLightbox(a.image, `#${a.id} ${a.title} — ${a.artist}`);
    });
    document.getElementById('g3dRange').addEventListener('input', (e) => {
      galleryIdx = Number(e.target.value); update3DStage();
    });

    attachSwipe(document.getElementById('stage3d'), goNext, goPrev);

    contentEl.querySelectorAll('.slide-3d').forEach(el => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.sidx);
        if (idx === galleryIdx) openArtwork(ARTWORKS[idx].id);
        else { galleryIdx = idx; update3DStage(); }
      });
    });

    update3DStage();
  }

  function update3DStage() {
    const slides = contentEl.querySelectorAll('.slide-3d');
    const range = document.getElementById('g3dRange');
    if (range) range.value = galleryIdx;

    const vw = window.innerWidth;
    const spacing = vw < 480 ? 115 : (vw < 768 ? 148 : (vw < 1080 ? 185 : 220));
    const maxVisible = vw < 640 ? 2 : 3;

    slides.forEach((el, i) => {
      const offset = i - galleryIdx;
      const abs = Math.abs(offset);
      if (abs > maxVisible) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        el.style.transform = `translateX(${offset > 0 ? spacing * 2.5 : -spacing * 2.5}px) translateZ(-420px) rotateY(${offset > 0 ? -55 : 55}deg) scale(0.6)`;
        el.classList.remove('is-center');
        return;
      }
      el.style.pointerEvents = 'auto';
      const tx = offset * spacing;
      const tz = -abs * (vw < 640 ? 120 : 155);
      const ry = offset === 0 ? 0 : (offset > 0 ? -36 : 36);
      const sc = offset === 0 ? 1.03 : Math.max(0.72, 1 - abs * 0.13);
      el.style.zIndex = String(20 - abs);
      el.style.opacity = String(Math.max(0.28, 1 - abs * 0.27));
      el.style.filter = offset === 0 ? 'none' : `brightness(${Math.max(0.55, 1 - abs * 0.18)})`;
      el.style.transform = `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${sc})`;
      el.classList.toggle('is-center', offset === 0);
    });
  }

  // === CHAPTER-WISE PYQs HELPER ===
  function renderPyqCardHtml(item) {
    const isDone = pyqDoneSet.has(item.id);
    return `
      <div class="pyq-card ${isDone ? 'done' : ''}" data-pyq-card="${item.id}">
        <div class="pyq-card-top">
          <span class="marks-badge marks-${item.marks}">${escapeHtml(item.tag)}</span>
          <button class="btn ${isDone ? 'btn-ok' : ''}" style="min-height:32px;padding:4px 11px;font-size:12px;" data-toggle-pyq="${item.id}">
            ${isDone ? '✓ Practised' : 'Mark Practised'}
          </button>
        </div>
        <div class="pyq-q-text">${escapeHtml(item.q)}</div>
        <details class="qa-item" style="margin-bottom:0;">
          <summary>View Full CBSE Model Answer &amp; Marking Tip</summary>
          <div class="qa-ans">
            <div>${escapeHtml(item.a)}</div>
            <div class="pyq-tip"><strong>CBSE Examiner Tip:</strong> ${escapeHtml(item.tip)}</div>
          </div>
        </details>
      </div>
    `;
  }

  function bindPyqButtons(rerenderFn) {
    contentEl.querySelectorAll('[data-toggle-pyq]').forEach(btn => {
      btn.addEventListener('click', () => {
        togglePyqDone(btn.dataset.togglePyq);
        rerenderFn();
      });
    });
  }

  // === DEDICATED CHAPTER-WISE PYQs VIEW ===
  function renderPyqs() {
    const total = totalPyqCount();
    const visibleChapters = CHAPTER_PYQS.filter(ch =>
      pyqChapterFilter === 'all' || String(ch.chapterId) === String(pyqChapterFilter)
    );

    contentEl.innerHTML = `
      <div class="hero">
        <span class="brand-badge">CBSE Board Exam Bank • All 8 Chapters + Flag</span>
        <h2>CBSE Board-Style Practice Questions (1, 2 &amp; 6 Marks)</h2>
        <p>CBSE Class 12 Painting (049) Board-Style Practice Questions (not claiming unverified past paper years) with model answers &amp; examiner tips. Practised: <strong>${pyqDoneSet.size} / ${total}</strong>.</p>
      </div>

      <div class="pyq-filter-bar">
        <div class="pyq-pills-row">
          <span style="font-size:12px;font-weight:800;color:var(--ink-muted);margin-right:4px;">CHAPTER:</span>
          <button class="pyq-pill-btn ${pyqChapterFilter === 'all' ? 'active' : ''}" data-pch="all">All 8</button>
          ${CHAPTERS.map(ch => `
            <button class="pyq-pill-btn ${String(pyqChapterFilter) === String(ch.id) ? 'active' : ''}" data-pch="${ch.id}">Ch ${ch.id}</button>
          `).join('')}
        </div>
        <div class="pyq-pills-row" style="justify-content:space-between;">
          <div class="pyq-pills-row">
            <span style="font-size:12px;font-weight:800;color:var(--ink-muted);margin-right:4px;">MARKS:</span>
            <button class="pyq-pill-btn ${pyqMarksFilter === 'all' ? 'active' : ''}" data-pm="all">All</button>
            <button class="pyq-pill-btn ${pyqMarksFilter === '1' ? 'active' : ''}" data-pm="1">1M</button>
            <button class="pyq-pill-btn ${pyqMarksFilter === '2' ? 'active' : ''}" data-pm="2">2M</button>
            <button class="pyq-pill-btn ${pyqMarksFilter === '6' ? 'active' : ''}" data-pm="6">6M</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn" id="expandAllPyqBtn">Expand All</button>
            <button class="btn btn-primary" onclick="window.print()">Print Practice Qs</button>
          </div>
        </div>
      </div>

      ${visibleChapters.map(ch => {
        const qs = ch.questions.filter(q => pyqMarksFilter === 'all' || String(q.marks) === String(pyqMarksFilter));
        if (!qs.length) return '';
        return `
          <section class="pyq-chapter-block">
            <div class="pyq-chapter-head">
              <div>
                <h3>${escapeHtml(ch.chapterTitle)}</h3>
                <div class="pyq-weightage">${escapeHtml(ch.weightageNote)}</div>
              </div>
              <button class="btn" data-jump-ch="${ch.chapterId}">Chapter Artworks &rarr;</button>
            </div>
            ${qs.map(renderPyqCardHtml).join('')}
          </section>
        `;
      }).join('')}
    `;

    contentEl.querySelectorAll('[data-pch]').forEach(btn => {
      btn.addEventListener('click', () => { pyqChapterFilter = btn.dataset.pch; renderPyqs(); });
    });
    contentEl.querySelectorAll('[data-pm]').forEach(btn => {
      btn.addEventListener('click', () => { pyqMarksFilter = btn.dataset.pm; renderPyqs(); });
    });
    contentEl.querySelectorAll('[data-jump-ch]').forEach(btn => {
      btn.addEventListener('click', () => navigateTo('chapter', Number(btn.dataset.jumpCh)));
    });
    document.getElementById('expandAllPyqBtn').addEventListener('click', () => {
      const dets = contentEl.querySelectorAll('details.qa-item');
      const allOpen = Array.from(dets).every(d => d.open);
      dets.forEach(d => d.open = !allOpen);
    });
    bindPyqButtons(renderPyqs);
  }

  // === GALLERY / CHAPTER / SEARCH (Searches BOTH Artworks AND PYQs!) ===
  function renderGallery(list, title, subtitle, chapterObj, matchingPyqs) {
    const chPyq = chapterObj ? CHAPTER_PYQS.find(p => p.chapterId === chapterObj.id) : null;
    const hasPyqResults = matchingPyqs && matchingPyqs.length > 0;

    contentEl.innerHTML = `
      <div class="section-heading">
        <div>
          <h2 style="font-family:var(--font-serif);font-size:clamp(21px,2.8vw,27px);">${escapeHtml(title)}</h2>
          <p style="font-size:13.5px;color:var(--ink-muted);font-family:var(--font-sans);font-weight:400;">${escapeHtml(subtitle)}</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${chPyq ? `<a href="#chapterPyqSection" class="btn btn-pyq" style="text-decoration:none;">Ch ${chapterObj.id} Practice Qs (${chPyq.questions.length})</a>` : ''}
          <span class="nav-pill">${list.length} Artworks</span>
        </div>
      </div>

      ${list.length ? `<section class="artwork-grid">${list.map(renderArtworkCard).join('')}</section>`
        : (!hasPyqResults ? `<div class="hero"><p>No artworks or questions matched "<strong>${escapeHtml(searchQuery)}</strong>".</p></div>` : '')}

      ${hasPyqResults ? `
        <section class="pyq-chapter-block" style="margin-top:26px;">
          <div class="pyq-chapter-head">
            <div>
              <span class="brand-badge">Matching Practice Questions</span>
              <h3>${matchingPyqs.length} Practice Question Result(s) for "${escapeHtml(searchQuery)}"</h3>
            </div>
          </div>
          ${matchingPyqs.map(renderPyqCardHtml).join('')}
        </section>
      ` : ''}

      ${chPyq ? `
        <section class="pyq-chapter-block" id="chapterPyqSection" style="margin-top:28px;">
          <div class="pyq-chapter-head">
            <div>
              <span class="brand-badge">CBSE Board Exam Questions</span>
              <h3>Chapter ${chapterObj.id} CBSE Board-Style Practice Questions</h3>
              <div class="pyq-weightage">${escapeHtml(chPyq.weightageNote)}</div>
            </div>
            <button class="btn btn-pyq" id="openFullPyqBankBtn">Open Full Practice Qs Bank &rarr;</button>
          </div>
          ${chPyq.questions.map(renderPyqCardHtml).join('')}
        </section>
      ` : ''}
    `;

    bindCardClicks();
    if (chPyq) {
      document.getElementById('openFullPyqBankBtn').addEventListener('click', () => {
        pyqChapterFilter = String(chapterObj.id); pyqMarksFilter = 'all';
        navigateTo('pyqs');
      });
      bindPyqButtons(() => renderGallery(list, title, subtitle, chapterObj, matchingPyqs));
    } else if (hasPyqResults) {
      bindPyqButtons(() => renderGallery(list, title, subtitle, chapterObj, matchingPyqs));
    }
  }

  // === ARTWORK DETAIL (Fixes Prev #0 / Next #30 Boundary Bug) ===
  function renderDetail(id) {
    const art = ARTWORKS.find(a => a.id === id);
    if (!art) return renderDashboard();
    const ch = CHAPTERS.find(c => c.id === art.chapterId);
    const isLearned = learnedSet.has(art.id);

    contentEl.innerHTML = `
      <div class="detail-nav-bar">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn" id="backToChBtn">&larr; ${escapeHtml(ch.short)}</button>
          <button class="btn" id="prevArtBtn" ${art.id === 1 ? 'disabled' : ''}>${art.id === 1 ? '&larr; Prev' : `&larr; #${art.id - 1}`}</button>
          <button class="btn" id="nextArtBtn" ${art.id === ARTWORKS.length ? 'disabled' : ''}>${art.id === ARTWORKS.length ? 'Next &rarr;' : `#${art.id + 1} &rarr;`}</button>
          <button class="btn btn-pyq" id="detailPyqBtn">Ch ${ch.id} Practice Qs</button>
        </div>
        <button class="btn ${isLearned ? 'btn-ok' : 'btn-primary'}" id="toggleLearnBtn">
          ${isLearned ? '✓ Learned' : 'Mark Learned'}
        </button>
      </div>

      <div class="detail-layout">
        <div class="detail-frame-card">
          <div class="detail-image-box" id="detailImgBox" title="Click for Full-Screen Zoom">
            <img src="${escapeHtml(art.image)}" alt="${escapeHtml(art.title)}" decoding="async" />
          </div>
          ${art.imageNotice ? `<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--warn-soft);border:1px solid var(--warn);color:var(--warn);font-size:12.5px;line-height:1.45;"><strong>Audit Notice:</strong> ${escapeHtml(art.imageNotice)}</div>` : ''}
          <div class="detail-image-actions">
            <button class="btn btn-primary" id="openZoomBtn">Full-Screen / Zoom</button>
            <button class="btn" onclick="window.print()">Print Sheet</button>
          </div>
          <table class="detail-meta-table">
            <tr><th>Artwork No.</th><td>#${art.id} of 29</td></tr>
            <tr><th>Artist</th><td><strong>${escapeHtml(art.artist)}</strong></td></tr>
            <tr><th>School</th><td>${escapeHtml(art.school)}</td></tr>
            <tr><th>Sub-School</th><td>${escapeHtml(art.subSchool)}</td></tr>
            <tr><th>Medium</th><td>${escapeHtml(art.medium)}</td></tr>
            <tr><th>Period / Year</th><td>${escapeHtml(art.period)}</td></tr>
            <tr><th>Collection</th><td>${escapeHtml(art.collection)}</td></tr>
          </table>
        </div>

        <div class="detail-info-card">
          <div class="detail-header-tag">${escapeHtml(ch.title)} • Artwork #${art.id}</div>
          <h1 class="detail-title">${escapeHtml(art.title)}</h1>
          <div class="detail-subtitle">By <strong>${escapeHtml(art.artist)}</strong> — ${escapeHtml(art.school)} (${escapeHtml(art.subSchool)})</div>

          <div class="hinglish-box"><strong>Quick Hinglish Memory Hook:</strong> ${escapeHtml(art.hinglishNote)}</div>

          <div class="info-block"><h3>Subject / Theme</h3><p>${escapeHtml(art.theme)}</p></div>
          <div class="info-block"><h3>Detailed Visual Description</h3><p>${escapeHtml(art.visualDescription)}</p></div>
          <div class="info-block"><h3>Main Characteristics &amp; Identification Points</h3><ul>${art.characteristics.map(c => `<li>${escapeHtml(c)}</li>`).join('')}</ul></div>
          <div class="info-block"><h3>Colour Scheme &amp; Composition</h3><p>${escapeHtml(art.colourComposition)}</p></div>
          <div class="info-block"><h3>Historical &amp; Cultural Importance</h3><p>${escapeHtml(art.importance)}</p></div>
          <div class="info-block"><h3>High-Yield Facts for CBSE Exam</h3><ul>${art.examFacts.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul></div>
          <div class="info-block">
            <h3>5 Likely CBSE Exam Questions &amp; Answers</h3>
            ${art.questions.map((qa, i) => `
              <details class="qa-item">
                <summary>Q${i + 1}. ${escapeHtml(qa.q)}</summary>
                <div class="qa-ans"><strong>Ans:</strong> ${escapeHtml(qa.a)}</div>
              </details>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    attach3DTilt('#detailImgBox', 10);

    document.getElementById('backToChBtn').addEventListener('click', () => navigateTo('chapter', art.chapterId));
    document.getElementById('detailPyqBtn').addEventListener('click', () => {
      pyqChapterFilter = String(ch.id); pyqMarksFilter = 'all'; navigateTo('pyqs');
    });
    if (art.id > 1) document.getElementById('prevArtBtn').addEventListener('click', () => openArtwork(art.id - 1));
    if (art.id < ARTWORKS.length) document.getElementById('nextArtBtn').addEventListener('click', () => openArtwork(art.id + 1));
    document.getElementById('toggleLearnBtn').addEventListener('click', () => { toggleLearned(art.id); renderDetail(art.id); });
    const openFn = () => openLightbox(art.image, `#${art.id} ${art.title} — ${art.artist} (${art.school})`);
    document.getElementById('detailImgBox').addEventListener('click', openFn);
    document.getElementById('openZoomBtn').addEventListener('click', openFn);
  }

  // === INDIAN NATIONAL FLAG ===
  function renderFlag() {
    const f = NATIONAL_FLAG;
    contentEl.innerHTML = `
      <div class="detail-layout">
        <div class="detail-frame-card">
          <div class="detail-image-box" id="flagImgBox"><img src="${escapeHtml(f.image)}" alt="${escapeHtml(f.title)}" /></div>
          <div class="detail-image-actions"><button class="btn btn-primary" id="flagZoomBtn">Full-Screen / Zoom</button></div>
          <table class="detail-meta-table">
            <tr><th>Adopted On</th><td><strong>${escapeHtml(f.adoptedDate)}</strong></td></tr>
            <tr><th>Standard Ratio</th><td>${escapeHtml(f.ratio)}</td></tr>
            <tr><th>Ashoka Chakra</th><td>Navy Blue, 24 Spokes (Sarnath Lion Capital)</td></tr>
          </table>
        </div>
        <div class="detail-info-card">
          <div class="detail-header-tag">Separate Prescribed Theory Topic</div>
          <h1 class="detail-title">${escapeHtml(f.title)}</h1>
          <div class="detail-subtitle">${escapeHtml(f.subtitle)}</div>
          <p>${escapeHtml(f.overview)}</p>
          <div class="hinglish-box"><strong>Quick Hinglish Memory Hook:</strong> ${escapeHtml(f.hinglishNote)}</div>
          <div class="info-block"><h3>Historical Evolution Stages (1906 – 1947)</h3><ul>${f.stages.map(s => `<li><strong>${escapeHtml(s.year)}:</strong> ${escapeHtml(s.details)}</li>`).join('')}</ul></div>
          <div class="info-block"><h3>Symbolism of Colours &amp; Ashoka Chakra</h3><ul>${f.symbolism.map(sym => `<li><strong>${escapeHtml(sym.part)}:</strong> ${escapeHtml(sym.meaning)}</li>`).join('')}</ul></div>
          <div class="info-block"><h3>5 Likely CBSE Exam Questions &amp; Answers</h3>${f.questions.map((qa, i) => `<details class="qa-item"><summary>Q${i + 1}. ${escapeHtml(qa.q)}</summary><div class="qa-ans"><strong>Ans:</strong> ${escapeHtml(qa.a)}</div></details>`).join('')}</div>
        </div>
      </div>
    `;
    attach3DTilt('#flagImgBox', 10);
    const zoomFn = () => openLightbox(f.image, f.title);
    document.getElementById('flagImgBox').addEventListener('click', zoomFn);
    document.getElementById('flagZoomBtn').addEventListener('click', zoomFn);
  }

  // === QUICK REVISION ===
  function renderRevision() {
    contentEl.innerHTML = `
      <div class="section-heading">
        <span>Rapid CBSE Exam Revision Table (All 29 Artworks)</span>
        <button class="btn btn-primary" onclick="window.print()">Print Sheet</button>
      </div>
      <div class="rev-table-wrap">
        <table class="rev-table">
          <thead><tr><th>#</th><th>Artwork Title</th><th>Artist</th><th>School / Sub-School</th><th>Medium</th><th>Status</th></tr></thead>
          <tbody>
            ${ARTWORKS.map(a => `
              <tr style="cursor:pointer;" data-rev-id="${a.id}">
                <td><strong>${a.id}</strong></td>
                <td><strong>${escapeHtml(a.title)}</strong></td>
                <td>${escapeHtml(a.artist)}</td>
                <td>${escapeHtml(a.school)} (${escapeHtml(a.subSchool)})</td>
                <td>${escapeHtml(a.medium)}</td>
                <td>${learnedSet.has(a.id) ? '<span style="color:var(--ok);font-weight:800;">Learned</span>' : 'Pending'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    contentEl.querySelectorAll('[data-rev-id]').forEach(tr => {
      tr.addEventListener('click', () => openArtwork(Number(tr.dataset.revId)));
    });
  }

  // === 3D FLIP FLASHCARDS (SWIPE + ZERO CLIPPING) ===
  function renderFlashcards() {
    const art = ARTWORKS[flashcardIdx];
    contentEl.innerHTML = `
      <div class="section-heading">
        <span>3D Glass Flashcards (${flashcardIdx + 1} / ${ARTWORKS.length})</span>
        <button class="btn" id="shuffleCardBtn">Random Card</button>
      </div>
      <div class="flashcard-scene" id="flashcardScene">
        <div class="flashcard-3d ${flashcardFlipped ? 'is-flipped' : ''}" id="flashcard3d">
          <div class="flashcard-face front">
            <span class="brand-badge">Artwork #${art.id} • Tap to Flip • Swipe for Next</span>
            <img src="${escapeHtml(art.image)}" alt="Identify artwork" />
            <div style="font-size:14.5px;color:var(--ink-muted);">Guess the <strong>Title, Artist, School &amp; Medium</strong>!</div>
          </div>
          <div class="flashcard-face back">
            <span class="brand-badge">Answer Revealed • Artwork #${art.id}</span>
            <h2 style="font-family:var(--font-serif);font-size:clamp(22px,3vw,28px);">${escapeHtml(art.title)}</h2>
            <div style="font-size:18px;font-weight:800;color:var(--accent);">${escapeHtml(art.artist)}</div>
            <div style="font-size:14.5px;"><strong>School:</strong> ${escapeHtml(art.school)} — ${escapeHtml(art.subSchool)}</div>
            <div style="font-size:13.5px;color:var(--ink-muted);"><strong>Medium:</strong> ${escapeHtml(art.medium)}</div>
            <div class="hinglish-box" style="text-align:left;max-width:560px;margin:8px 0 0;">${escapeHtml(art.hinglishNote)}</div>
          </div>
        </div>
      </div>
      <div class="flashcard-controls">
        <button class="btn" id="prevCardBtn">&larr; Prev</button>
        <button class="btn btn-primary" id="flipCardBtn">3D Flip</button>
        <button class="btn" id="nextCardBtn">Next &rarr;</button>
        <button class="btn" id="openDetailFromCardBtn">Full Notes</button>
      </div>
    `;

    const doFlip = () => {
      flashcardFlipped = !flashcardFlipped;
      document.getElementById('flashcard3d').classList.toggle('is-flipped', flashcardFlipped);
    };
    const prevCard = () => { flashcardIdx = (flashcardIdx - 1 + ARTWORKS.length) % ARTWORKS.length; flashcardFlipped = false; renderFlashcards(); };
    const nextCard = () => { flashcardIdx = (flashcardIdx + 1) % ARTWORKS.length; flashcardFlipped = false; renderFlashcards(); };

    document.getElementById('flashcard3d').addEventListener('click', doFlip);
    document.getElementById('flipCardBtn').addEventListener('click', doFlip);
    document.getElementById('prevCardBtn').addEventListener('click', prevCard);
    document.getElementById('nextCardBtn').addEventListener('click', nextCard);
    document.getElementById('shuffleCardBtn').addEventListener('click', () => {
      flashcardIdx = Math.floor(Math.random() * ARTWORKS.length);
      flashcardFlipped = false; renderFlashcards();
    });
    document.getElementById('openDetailFromCardBtn').addEventListener('click', () => openArtwork(art.id));
    attachSwipe(document.getElementById('flashcardScene'), nextCard, prevCard);
  }

  // === MULTI-MODE QUIZ ARENA (FIXED RAPID-FIRE ACCURACY BUG) ===
  function buildVisualQuizList() {
    const picked = shuffle(ARTWORKS).slice(0, 15);
    return picked.map((art, idx) => {
      const askArtist = idx % 2 === 0 && art.artist !== 'Unknown';
      if (askArtist) {
        const pool = Array.from(new Set(ARTWORKS.map(a => a.artist).filter(x => x !== art.artist && x !== 'Unknown')));
        const opts = shuffle([art.artist, ...shuffle(pool).slice(0, 3)]);
        return {
          image: art.image,
          q: `Identify the ARTIST of this prescribed artwork ("${art.title}"):`,
          options: opts,
          answer: opts.indexOf(art.artist),
          exp: `"${art.title}" (#${art.id}) was created by ${art.artist} (${art.school} — ${art.subSchool}).`
        };
      } else {
        const pool = ARTWORKS.map(a => a.title).filter(x => x !== art.title);
        const opts = shuffle([art.title, ...shuffle(pool).slice(0, 3)]);
        return {
          image: art.image,
          q: 'Identify the exact TITLE of this CBSE Class 12 prescribed artwork:',
          options: opts,
          answer: opts.indexOf(art.title),
          exp: `This is "${art.title}" (#${art.id}) by ${art.artist} (${art.school} — ${art.subSchool}).`
        };
      }
    });
  }

  function startQuiz(mode, chFilter) {
    stopRapidTimer();
    quizMode = mode; quizIndex = 0; quizScore = 0; quizAttempted = 0; quizStreak = 0; quizBestStreak = 0; quizAnswered = false;
    if (mode === 'visual') quizList = buildVisualQuizList();
    else if (mode === 'chapter') {
      quizChapterFilter = chFilter || 'all';
      quizList = shuffle(quizChapterFilter === 'all' ? MCQ_QUESTIONS : MCQ_QUESTIONS.filter(q => String(q.chapterId) === String(quizChapterFilter)));
    } else if (mode === 'rapid') {
      quizList = shuffle(MCQ_QUESTIONS.concat(buildVisualQuizList()));
      rapidSeconds = 60;
      rapidTimerId = setInterval(() => {
        rapidSeconds--;
        const tEl = document.getElementById('rapidTimerDisplay');
        if (tEl) tEl.textContent = `${rapidSeconds}s`;
        if (rapidSeconds <= 0) { stopRapidTimer(); quizIndex = quizList.length; renderQuiz(); }
      }, 1000);
    }
    renderQuiz();
  }

  function renderQuiz() {
    if (quizMode === 'menu') {
      const bestRapid = safeGet(STORAGE_BEST_RAPID, '0');
      contentEl.innerHTML = `
        <div class="hero">
          <span class="brand-badge">3D Glass Quiz Arena • 3 Modes</span>
          <h2>Quiz Arena — Test Your CBSE Board Readiness</h2>
          <p>Identify real paintings visually, master all 45 CBSE MCQs chapter-by-chapter, or beat your 60-second Rapid-Fire high score.</p>
        </div>

        <section class="quiz-mode-grid">
          <div class="quiz-mode-card" id="startVisualBtn">
            <span class="brand-badge">Mode 1 • Picture Based</span>
            <h3>Visual Picture Quiz</h3>
            <p>15 random real artwork images from your 29 paintings. Guess the Artist or exact Title!</p>
          </div>
          <div class="quiz-mode-card" id="startChapterAllBtn">
            <span class="brand-badge">Mode 2 • 45 CBSE MCQs</span>
            <h3>Full Syllabus MCQ Test</h3>
            <p>All 45 verified NCERT/CBSE MCQs with instant explanations and streak tracking.</p>
          </div>
          <div class="quiz-mode-card" id="startRapidBtn">
            <span class="brand-badge">Mode 3 • 60s Timer</span>
            <h3>60-Second Rapid Fire</h3>
            <p>Mix of MCQs + Picture IDs under a 60s countdown! Current Best: <strong>${bestRapid}</strong></p>
          </div>
        </section>

        <div class="section-heading"><span>Practice Chapter-Wise MCQs</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${CHAPTERS.map(ch => `<button class="btn" data-qch="${ch.id}">Ch ${ch.id}: ${escapeHtml(ch.short)}</button>`).join('')}
        </div>
      `;

      document.getElementById('startVisualBtn').addEventListener('click', () => startQuiz('visual'));
      document.getElementById('startChapterAllBtn').addEventListener('click', () => startQuiz('chapter', 'all'));
      document.getElementById('startRapidBtn').addEventListener('click', () => startQuiz('rapid'));
      contentEl.querySelectorAll('[data-qch]').forEach(btn => {
        btn.addEventListener('click', () => startQuiz('chapter', btn.dataset.qch));
      });
      attach3DTilt('.quiz-mode-card', 12);
      return;
    }

    if (quizIndex >= quizList.length) {
      stopRapidTimer();
      if (quizMode === 'rapid') {
        const prevBest = Number(safeGet(STORAGE_BEST_RAPID, '0'));
        if (quizScore > prevBest) safeSet(STORAGE_BEST_RAPID, String(quizScore));
      }
      const denom = quizMode === 'rapid' ? Math.max(1, quizAttempted) : quizList.length;
      const pct = quizAttempted === 0 && quizMode === 'rapid' ? 0 : Math.round((quizScore / denom) * 100);
      contentEl.innerHTML = `
        <div class="quiz-box" style="text-align:center;">
          <span class="brand-badge">Quiz Completed</span>
          <h2 style="font-family:var(--font-serif);font-size:clamp(26px,4vw,34px);margin:10px 0;">Score: ${quizScore} / ${quizMode === 'rapid' ? quizAttempted : quizList.length} (${pct}%)</h2>
          <p style="color:var(--ink-muted);margin-bottom:18px;">Best Streak: <strong>${quizBestStreak}</strong> in a row! ${pct >= 80 ? 'Board Exam Topper level!' : 'Keep revising and try another round!'}</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" id="retryQuizBtn">Play Again</button>
            <button class="btn" id="backQuizMenuBtn">Back to Quiz Arena</button>
          </div>
        </div>
      `;
      document.getElementById('retryQuizBtn').addEventListener('click', () => startQuiz(quizMode, quizChapterFilter));
      document.getElementById('backQuizMenuBtn').addEventListener('click', () => { quizMode = 'menu'; renderQuiz(); });
      return;
    }

    const item = quizList[quizIndex];
    contentEl.innerHTML = `
      <div class="detail-nav-bar">
        <button class="btn" id="exitQuizBtn">&larr; Quiz Arena</button>
        <div class="quiz-hud">
          <span class="hud-chip">Q ${quizIndex + 1} / ${quizList.length}</span>
          <span class="hud-chip">Score: ${quizScore}</span>
          <span class="hud-chip streak">Streak: ${quizStreak}</span>
          ${quizMode === 'rapid' ? `<span class="hud-chip timer">Time: <span id="rapidTimerDisplay">${rapidSeconds}s</span></span>` : ''}
        </div>
      </div>

      <div class="quiz-box">
        ${item.image ? `<div class="quiz-visual-frame"><img src="${escapeHtml(item.image)}" alt="Quiz artwork" /></div>` : ''}
        <h3 style="font-family:var(--font-serif);font-size:clamp(18px,2.5vw,21px);margin-bottom:14px;">Q${quizIndex + 1}. ${escapeHtml(item.q)}</h3>
        <div id="quizOptions">
          ${item.options.map((opt, idx) => `
            <button class="quiz-option" data-opt="${idx}">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>
          `).join('')}
        </div>
        <div id="quizFeedback" style="margin-top:16px;"></div>
      </div>
    `;

    document.getElementById('exitQuizBtn').addEventListener('click', () => {
      stopRapidTimer(); quizMode = 'menu'; renderQuiz();
    });

    contentEl.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        quizAttempted++;
        const chosen = Number(btn.dataset.opt);
        const allBtns = contentEl.querySelectorAll('.quiz-option');
        allBtns.forEach(b => b.disabled = true);
        allBtns[item.answer].classList.add('correct');
        if (chosen === item.answer) {
          quizScore++; quizStreak++;
          if (quizStreak > quizBestStreak) quizBestStreak = quizStreak;
        } else {
          quizStreak = 0; btn.classList.add('wrong');
        }
        document.getElementById('quizFeedback').innerHTML = `
          <div class="hinglish-box"><strong>${chosen === item.answer ? 'Correct!' : 'Incorrect.'}</strong> ${escapeHtml(item.exp)}</div>
          <button class="btn btn-primary" id="nextQuizBtn">${quizIndex + 1 === quizList.length ? 'See Final Score' : 'Next Question &rarr;'}</button>
        `;
        document.getElementById('nextQuizBtn').addEventListener('click', () => {
          quizIndex++; quizAnswered = false; renderQuiz();
        });
      });
    });
  }

  function render() {
    if (currentView === 'dashboard') return renderDashboard();
    if (currentView === 'book3d') return window.Book3D.render(contentEl, { openLightbox, openArtwork, escapeHtml, navigateTo });
    if (currentView === 'holo') return window.HoloMuseum.render(contentEl, { openLightbox, openArtwork, escapeHtml, navigateTo });
    if (currentView === 'artvault') return window.ArtVault.renderArtVault(contentEl, { openLightbox, openArtwork, escapeHtml, navigateTo });
    if (currentView === 'exam') return window.ArtVault.renderExamMode(contentEl, { openLightbox, openArtwork, escapeHtml, navigateTo });
    if (currentView === 'imagination') return window.ImaginationNotes.render(contentEl, { openLightbox, openArtwork, escapeHtml });
    if (currentView === 'gallery3d') return render3DGallery();
    if (currentView === 'pyqs') return renderPyqs();
    if (currentView === 'flag') return renderFlag();
    if (currentView === 'revision') return renderRevision();
    if (currentView === 'flashcards') return renderFlashcards();
    if (currentView === 'quiz') return renderQuiz();
    if (currentView === 'detail') return renderDetail(currentArtworkId);

    if (currentView === 'chapter') {
      const ch = CHAPTERS.find(c => c.id === currentChapterId);
      const list = ARTWORKS.filter(a => a.chapterId === currentChapterId);
      return renderGallery(list, ch.title, ch.desc, ch, null);
    }

    const filteredArts = searchQuery
      ? ARTWORKS.filter(a =>
          `${a.id} ${a.title} ${a.artist} ${a.school} ${a.subSchool} ${a.medium}`.toLowerCase().includes(searchQuery)
        )
      : ARTWORKS;

    const matchingPyqs = searchQuery
      ? CHAPTER_PYQS.flatMap(ch => ch.questions.filter(q =>
          `${ch.chapterTitle} ${q.q} ${q.a} ${q.tip}`.toLowerCase().includes(searchQuery)
        ))
      : null;

    renderGallery(
      filteredArts,
      searchQuery ? `Search Results for "${searchQuery}"` : 'All 29 Prescribed Artworks (Exact Sequence 1–29)',
      'Tap any artwork card to open full NCERT/CBSE notes, Hinglish memory hooks, 5 exam Q&As, and full-screen zoom.',
      null,
      matchingPyqs
    );
  }

  initTheme();
  initAmbientCanvas();
  renderSidebarChapters();
  updateProgressUI();
  render();
})();
