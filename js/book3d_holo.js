(function () {
  'use strict';

  const KEY_LANG = 'cbse_painting_049_lang_v1';

  function safeGet(k, fb) {
    try { const v = localStorage.getItem(k); return v !== null ? v : fb; } catch (e) { return fb; }
  }
  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }

  // =========================================================================
  // 1. GLOBAL LANGUAGE MANAGER (English / Hinglish)
  // =========================================================================
  let currentLang = safeGet(KEY_LANG, 'en'); // 'en' | 'hinglish'

  const AppLang = {
    get: () => currentLang,
    isHinglish: () => currentLang === 'hinglish',
    t: (enText, hiText) => (currentLang === 'hinglish' && hiText ? hiText : enText),
    toggle: () => {
      currentLang = currentLang === 'hinglish' ? 'en' : 'hinglish';
      safeSet(KEY_LANG, currentLang);
      AppLang.syncButton();
      return currentLang;
    },
    syncButton: () => {
      const btn = document.getElementById('langToggleBtn');
      if (!btn) return;
      const isHi = currentLang === 'hinglish';
      btn.textContent = isHi ? 'Hinglish: ON' : 'EN / Hinglish';
      btn.classList.toggle('is-hinglish', isHi);
    }
  };

  // =========================================================================
  // 2. FULL 3D NCERT BOOK MODEL (Closed 360° Inspect + Open 3D Flip Reader)
  // =========================================================================
  let bookMode = 'closed'; // 'closed' | 'open'
  let bookRotX = -12;
  let bookRotY = -28;
  let bookSpin = false;
  let bookRaf = null;
  let pageIdx = 0; // 0..29 (29 artworks + Indian National Flag)
  let flipAnim = '';

  function stopBookAnim() {
    if (bookRaf) { cancelAnimationFrame(bookRaf); bookRaf = null; }
  }

  function getBookPages() {
    const pages = ARTWORKS.map(a => ({
      num: a.id,
      chapterId: a.chapterId,
      badge: `Chapter ${a.chapterId} • Artwork #${a.id}`,
      title: a.title,
      artist: a.artist,
      school: `${a.school} (${a.subSchool})`,
      medium: a.medium,
      period: a.period,
      collection: a.collection,
      image: a.image,
      enSummary: a.visualDescription,
      hiSummary: a.hinglishNote,
      enExam: a.theme,
      facts: a.examFacts,
      artworkId: a.id
    }));
    pages.push({
      num: 30,
      chapterId: 5,
      badge: 'Unit 3 Theory • Indian National Flag',
      title: NATIONAL_FLAG.title,
      artist: 'Pingali Venkayya (1921) / Constituent Assembly (1947)',
      school: 'Freedom Movement & Bengal School Unit',
      medium: 'Ratio 3 : 2 • Saffron, White, Green + 24-Spoke Navy Blue Chakra',
      period: 'Adopted 22 July 1947',
      collection: 'Constituent Assembly of India',
      image: NATIONAL_FLAG.image,
      enSummary: NATIONAL_FLAG.overview,
      hiSummary: NATIONAL_FLAG.hinglishNote,
      enExam: '1906 Calcutta Flag → 1921 Bezwada Charkha Flag → 22 July 1947 Present Tiranga.',
      facts: NATIONAL_FLAG.symbolism.map(s => `${s.part}: ${s.meaning}`),
      artworkId: null
    });
    return pages;
  }

  function applyBookTransform(smooth) {
    const obj = document.getElementById('book3dObject');
    if (!obj) return;
    obj.classList.toggle('smooth', !!smooth);
    obj.style.transform = `rotateX(${bookRotX.toFixed(1)}deg) rotateY(${bookRotY.toFixed(1)}deg)`;
  }

  function startBookSpin() {
    if (bookRaf) cancelAnimationFrame(bookRaf);
    function tick() {
      if (!bookSpin) return;
      bookRotY = (bookRotY + 0.5) % 360;
      applyBookTransform(false);
      bookRaf = requestAnimationFrame(tick);
    }
    if (bookSpin) bookRaf = requestAnimationFrame(tick);
  }

  function renderBook3D(container, helpers) {
    stopBookAnim();
    const { escapeHtml, openLightbox, openArtwork } = helpers;
    const isHi = AppLang.isHinglish();
    const pages = getBookPages();
    const cur = pages[pageIdx] || pages[0];

    container.innerHTML = `
      <section class="book3d-shell">
        <div class="book3d-header">
          <div>
            <span class="brand-badge">FULL 3D NCERT BOOK MODEL • CBSE Code 049</span>
            <h2 style="font-family:var(--font-serif);font-size:clamp(21px,3vw,29px);margin-top:4px;">
              ${isHi ? '3D Indian Art Book — Ghumao, Kholo aur Padho' : 'An Introduction to Indian Art — Interactive 3D Book'}
            </h2>
            <p style="font-size:13.5px;color:var(--ink-muted);">
              ${isHi ? 'Closed 3D book ko 360° drag karke dekho ya Open Book mode mein saare 29 artworks + National Flag page-by-page palat kar padho.' : 'Drag to rotate the 3D hardcover model 360°, or open the book to flip through all 29 artworks and the Indian National Flag.'}
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn ${bookMode === 'closed' ? 'btn-primary' : ''}" id="bkClosedModeBtn">3D Book Model</button>
            <button class="btn ${bookMode === 'open' ? 'btn-primary' : ''}" id="bkOpenModeBtn">${isHi ? 'Book Kholo (Pages)' : 'Open 3D Flip Book'}</button>
          </div>
        </div>

        ${bookMode === 'closed' ? `
          <div class="book3d-stage" id="book3dStage">
            <div class="im-drag-hint">${isHi ? '360° Drag karo • Double-click se Book khulegi' : 'Drag 360° to Inspect • Double-click to Open'}</div>
            <div class="book3d-object" id="book3dObject">
              <div class="book3d-front">
                <p>CBSE Class 12 • Code 049</p>
                <img class="book3d-cover-art" src="assets/images/04_radha_bani_thani.jpg" alt="Radha Bani-Thani Cover" />
                <div>
                  <h3>An Introduction to Indian Art</h3>
                  <p style="margin-top:4px;">Part II • All 29 Artworks + Flag</p>
                </div>
                <p style="color:#fde68a;font-weight:800;">Harsh Labs 3D Edition</p>
              </div>
              <div class="book3d-back">
                <div>
                  <strong style="color:#fde68a;font-size:13px;">CBSE Class 12 Painting (049)</strong>
                  <p style="margin-top:8px;line-height:1.5;">Includes all 8 chapters: Rajasthani, Pahari, Mughal, Deccan, Bengal School, Modern Paintings, Graphic Prints, Sculptures, and the Indian National Flag.</p>
                </div>
                <div style="border-top:1px dashed rgba(212,163,89,0.5);padding-top:10px;">
                  <strong>Mode:</strong> English &amp; Hinglish Ready<br/>
                  <strong>Edition:</strong> ArtVault 3D Studio
                </div>
              </div>
              <div class="book3d-spine">CBSE PAINTING 049 • INDIAN ART PART II</div>
              <div class="book3d-pages-right"></div>
              <div class="book3d-pages-top"></div>
              <div class="book3d-pages-bottom"></div>
            </div>
          </div>

          <div class="im-stage-controls" style="margin-top:14px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-primary" id="bkOpenNowBtn">${isHi ? '3D Book Kholo &rarr;' : 'Open Book &amp; Read &rarr;'}</button>
              <button class="btn ${bookSpin ? 'btn-ok' : ''}" id="bkSpinBtn">${bookSpin ? 'Stop 360° Spin' : 'Auto 360° Spin'}</button>
              <button class="btn" id="bkShowSpineBtn">View Spine</button>
              <button class="btn" id="bkShowBackBtn">View Back Cover</button>
              <button class="btn" id="bkResetRotBtn">Reset Front</button>
            </div>
          </div>
        ` : `
          <div class="openbook-stage">
            <div class="openbook-spread ${flipAnim}" id="openBookSpread">
              <!-- LEFT PAGE: FRAMED ARTWORK -->
              <div class="openbook-page left">
                <div>
                  <div style="font-size:11.5px;font-weight:800;text-transform:uppercase;color:#8f2d1e;">${escapeHtml(cur.badge)}</div>
                  <h3 style="font-family:var(--font-serif);font-size:22px;margin-top:2px;">${escapeHtml(cur.title)}</h3>
                  <div style="font-size:13.5px;font-weight:700;color:#5c2018;">${escapeHtml(cur.artist)}</div>
                  <div class="openbook-img-frame" id="bkPageImgFrame" title="Click to zoom">
                    <img src="${escapeHtml(cur.image)}" alt="${escapeHtml(cur.title)}" decoding="async" />
                  </div>
                  <div style="font-size:12.5px;color:#4a3b2c;">
                    <strong>School:</strong> ${escapeHtml(cur.school)}<br/>
                    <strong>Medium:</strong> ${escapeHtml(cur.medium)}<br/>
                    <strong>Period:</strong> ${escapeHtml(cur.period)}
                  </div>
                </div>
                <div class="openbook-page-num">
                  <span>NCERT Painting 049</span>
                  <span>Page ${pageIdx * 2 + 1}</span>
                </div>
              </div>

              <!-- RIGHT PAGE: ENGLISH / HINGLISH NOTES -->
              <div class="openbook-page right">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                    <span style="font-size:11.5px;font-weight:800;text-transform:uppercase;color:#8f2d1e;">
                      ${isHi ? 'Hinglish Easy Explanation' : 'CBSE Exam Notes (English)'}
                    </span>
                    <button class="btn" id="bkFlipLangBtn" style="min-height:30px;padding:3px 10px;font-size:11.5px;background:#2b1812;color:#fde68a;border:none;">
                      ${isHi ? 'Switch to English' : 'Switch to Hinglish'}
                    </button>
                  </div>

                  <p style="font-size:13.8px;line-height:1.58;">
                    ${escapeHtml(isHi ? cur.hiSummary : cur.enSummary)}
                  </p>

                  <div class="openbook-note-block">
                    <strong>${isHi ? 'Exam Mein Kya Likhein:' : 'Core Theme:'}</strong> ${escapeHtml(cur.enExam)}
                  </div>

                  <div style="margin-top:12px;">
                    <strong style="font-size:12.5px;color:#8f2d1e;text-transform:uppercase;">${isHi ? 'Zaroori Exam Points:' : 'Key Exam Facts:'}</strong>
                    <ul style="padding-left:18px;margin-top:4px;font-size:13px;">
                      ${cur.facts.slice(0, 4).map(f => `<li style="margin-bottom:3px;">${escapeHtml(f)}</li>`).join('')}
                    </ul>
                  </div>

                  ${cur.artworkId ? `<button class="btn" id="bkOpenFullArtBtn" style="margin-top:10px;background:#8f2d1e;color:#fff;border:none;font-size:12px;">Open Complete Artwork Page &rarr;</button>` : ''}
                </div>
                <div class="openbook-page-num">
                  <span>Collection: ${escapeHtml(cur.collection)}</span>
                  <span>Page ${pageIdx * 2 + 2}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="im-stage-controls" style="justify-content:center;margin-top:10px;">
            <button class="btn" id="bkPrevPageBtn" ${pageIdx === 0 ? 'disabled' : ''}>&larr; Prev Page</button>
            <span class="hud-chip">Spread ${pageIdx + 1} / ${pages.length}</span>
            <button class="btn btn-primary" id="bkNextPageBtn" ${pageIdx === pages.length - 1 ? 'disabled' : ''}>Turn Page &rarr;</button>
          </div>

          <div class="im-room-tabs" style="justify-content:center;margin-top:12px;">
            ${CHAPTERS.map(ch => {
              const firstArt = ARTWORKS.findIndex(a => a.chapterId === ch.id);
              return `<button class="im-room-chip ${cur.chapterId === ch.id && cur.num !== 30 ? 'active' : ''}" data-bkch="${firstArt}">Ch ${ch.id}: ${escapeHtml(ch.short)}</button>`;
            }).join('')}
            <button class="im-room-chip ${cur.num === 30 ? 'active' : ''}" data-bkch="29">National Flag</button>
          </div>
        `}
      </section>
    `;

    flipAnim = '';

    document.getElementById('bkClosedModeBtn').addEventListener('click', () => { bookMode = 'closed'; renderBook3D(container, helpers); });
    document.getElementById('bkOpenModeBtn').addEventListener('click', () => { bookMode = 'open'; renderBook3D(container, helpers); });

    if (bookMode === 'closed') {
      const stage = document.getElementById('book3dStage');
      let dragging = false, lx = 0, ly = 0;
      stage.addEventListener('pointerdown', (e) => {
        dragging = true; bookSpin = false; lx = e.clientX; ly = e.clientY;
        stage.setPointerCapture(e.pointerId);
      });
      stage.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        bookRotY += (e.clientX - lx) * 0.6;
        bookRotX = Math.max(-55, Math.min(55, bookRotX - (e.clientY - ly) * 0.45));
        lx = e.clientX; ly = e.clientY;
        applyBookTransform(false);
      });
      stage.addEventListener('pointerup', () => { dragging = false; });
      stage.addEventListener('dblclick', () => { bookMode = 'open'; renderBook3D(container, helpers); });

      document.getElementById('bkOpenNowBtn').addEventListener('click', () => { bookMode = 'open'; renderBook3D(container, helpers); });
      document.getElementById('bkSpinBtn').addEventListener('click', () => { bookSpin = !bookSpin; renderBook3D(container, helpers); });
      document.getElementById('bkShowSpineBtn').addEventListener('click', () => { bookSpin = false; bookRotX = -4; bookRotY = 82; applyBookTransform(true); });
      document.getElementById('bkShowBackBtn').addEventListener('click', () => { bookSpin = false; bookRotX = -6; bookRotY = 180; applyBookTransform(true); });
      document.getElementById('bkResetRotBtn').addEventListener('click', () => { bookSpin = false; bookRotX = -12; bookRotY = -28; applyBookTransform(true); });

      applyBookTransform(false);
      if (bookSpin) startBookSpin();
    } else {
      document.getElementById('bkPrevPageBtn').addEventListener('click', () => {
        if (pageIdx > 0) { pageIdx--; flipAnim = 'flip-prev'; renderBook3D(container, helpers); }
      });
      document.getElementById('bkNextPageBtn').addEventListener('click', () => {
        if (pageIdx < pages.length - 1) { pageIdx++; flipAnim = 'flip-next'; renderBook3D(container, helpers); }
      });
      document.getElementById('bkPageImgFrame').addEventListener('click', () => openLightbox(cur.image, `${cur.title} — ${cur.artist}`));
      document.getElementById('bkFlipLangBtn').addEventListener('click', () => {
        AppLang.toggle();
        renderBook3D(container, helpers);
      });
      const fullBtn = document.getElementById('bkOpenFullArtBtn');
      if (fullBtn && cur.artworkId) fullBtn.addEventListener('click', () => openArtwork(cur.artworkId));

      container.querySelectorAll('[data-bkch]').forEach(btn => {
        btn.addEventListener('click', () => {
          pageIdx = Number(btn.dataset.bkch);
          flipAnim = 'flip-next';
          renderBook3D(container, helpers);
        });
      });
    }
  }

  // =========================================================================
  // 3. HOLOGRAPHIC MUSEUM HALL (Inspired by Reference Design)
  // =========================================================================
  let holoArtIdx = 0;
  let holoPinIdx = 0;

  function renderHoloMuseum(container, helpers) {
    const { escapeHtml, openLightbox, openArtwork, navigateTo } = helpers;
    const isHi = AppLang.isHinglish();
    const art = ARTWORKS[holoArtIdx] || ARTWORKS[0];

    const pins = [
      {
        x: '22%', y: '24%', label: isHi ? 'Artist aur School' : 'Artist & School',
        en: `${art.title} (#${art.id}) was created by ${art.artist} in the ${art.school} (${art.subSchool}). Medium: ${art.medium}. Period: ${art.period}.`,
        hi: `Ye painting "${art.title}" (#${art.id}) artist ${art.artist} ne ${art.school} (${art.subSchool}) mein banayi thi. Medium: ${art.medium}.`
      },
      {
        x: '76%', y: '26%', label: isHi ? 'Visual Scene' : 'Visual Composition',
        en: art.visualDescription,
        hi: art.hinglishNote
      },
      {
        x: '50%', y: '50%', label: isHi ? 'Main Theme & Colours' : 'Theme & Colour Scheme',
        en: `${art.theme} ${art.colourComposition}`,
        hi: `Main Theme: ${art.theme} — Colours & Composition: ${art.colourComposition}`
      },
      {
        x: '26%', y: '74%', label: isHi ? 'Key Exam Facts' : 'CBSE Exam Facts',
        en: art.examFacts.join(' • '),
        hi: `Exam ke liye yaad rakho: ${art.examFacts.join(' • ')}`
      },
      {
        x: '74%', y: '74%', label: isHi ? 'Collection & Importance' : 'Historical Importance',
        en: `${art.importance} (Collection: ${art.collection})`,
        hi: `${art.importance} — Ye abhi ${art.collection} mein rakhi hui hai.`
      }
    ];
    const activePin = pins[holoPinIdx] || pins[0];

    container.innerHTML = `
      <!-- 10 / 30 / 60 MIN SPEED BAR (Reference Design Style) -->
      <div class="holo-speed-strip">
        <button class="holo-speed-pill" data-hspeed="10">
          <div class="holo-speed-num">10</div>
          <div class="holo-speed-label">MIN QUICK RECALL</div>
        </button>
        <button class="holo-speed-pill" data-hspeed="30">
          <div class="holo-speed-num" style="color:#f8fafc;">30</div>
          <div class="holo-speed-label">MIN SMART REVISION</div>
        </button>
        <button class="holo-speed-pill" data-hspeed="60">
          <div class="holo-speed-num" style="color:#f7c873;">60</div>
          <div class="holo-speed-label">MIN COMPLETE REVISION</div>
        </button>
      </div>

      <!-- HOLOGRAPHIC MUSEUM HALL -->
      <section class="holo-hall">
        <div class="holo-wave-bg"></div>
        <div style="position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
          <div>
            <span class="brand-badge" style="border-color:#38bdf8;color:#7dd3fc;">HOLOGRAPHIC MUSEUM HALL • ${isHi ? 'Hinglish Mode' : 'English Mode'}</span>
            <h2 style="font-family:var(--font-serif);font-size:clamp(20px,3vw,27px);color:#fff;margin-top:4px;">#${art.id} ${escapeHtml(art.title)} — ${escapeHtml(art.artist)}</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn" id="holoPrevArt">&larr; Prev</button>
            <button class="btn" id="holoNextArt">Next &rarr;</button>
            <button class="btn btn-primary" id="holoOpenBook">Open in 3D Book</button>
          </div>
        </div>

        <div class="holo-stage-grid">
          <div class="holo-painting-frame" id="holoFrame">
            <img src="${escapeHtml(art.image)}" alt="${escapeHtml(art.title)}" decoding="async" />
            ${pins.map((p, idx) => `
              <button class="holo-pin ${idx === holoPinIdx ? 'active' : ''}" data-hpin="${idx}"
                style="left:${p.x};top:${p.y};transform:translate(-50%,-50%);"
                title="${escapeHtml(p.label)}">${idx + 1}</button>
            `).join('')}
          </div>

          <div class="holo-hud-card">
            <div class="holo-hud-tag">HOLOGRAM NODE ${holoPinIdx + 1} / 5 • ${escapeHtml(activePin.label)}</div>
            <h3 style="font-family:var(--font-serif);font-size:21px;margin:6px 0 10px;color:#fff;">${escapeHtml(art.title)}</h3>
            <p style="font-size:14px;line-height:1.6;color:#e2e8f0;">${escapeHtml(isHi ? activePin.hi : activePin.en)}</p>

            <div class="im-room-tabs" style="margin-top:14px;">
              ${pins.map((p, idx) => `
                <button class="im-room-chip ${idx === holoPinIdx ? 'active' : ''}" data-hpin="${idx}">${idx + 1}. ${escapeHtml(p.label)}</button>
              `).join('')}
            </div>

            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;">
              <button class="btn btn-primary" id="holoZoomBtn">Full-Screen Zoom</button>
              <button class="btn" id="holoFullNotesBtn">Open Full Notes</button>
            </div>
          </div>
        </div>

        <input type="range" class="gallery3d-slider" id="holoRange" min="0" max="${ARTWORKS.length - 1}" value="${holoArtIdx}" style="position:relative;z-index:2;" />
      </section>
    `;

    container.querySelectorAll('[data-hspeed]').forEach(btn => {
      btn.addEventListener('click', () => {
        safeSet('artvault_speed_v1', btn.dataset.hspeed);
        if (window.ArtVault) window.ArtVault.jumpToFirstIncomplete();
        navigateTo('artvault');
      });
    });
    container.querySelectorAll('[data-hpin]').forEach(btn => {
      btn.addEventListener('click', () => {
        holoPinIdx = Number(btn.dataset.hpin);
        renderHoloMuseum(container, helpers);
      });
    });
    document.getElementById('holoPrevArt').addEventListener('click', () => {
      holoArtIdx = (holoArtIdx - 1 + ARTWORKS.length) % ARTWORKS.length;
      holoPinIdx = 0;
      renderHoloMuseum(container, helpers);
    });
    document.getElementById('holoNextArt').addEventListener('click', () => {
      holoArtIdx = (holoArtIdx + 1) % ARTWORKS.length;
      holoPinIdx = 0;
      renderHoloMuseum(container, helpers);
    });
    document.getElementById('holoRange').addEventListener('input', (e) => {
      holoArtIdx = Number(e.target.value);
      holoPinIdx = 0;
      renderHoloMuseum(container, helpers);
    });
    document.getElementById('holoZoomBtn').addEventListener('click', () => openLightbox(art.image, `#${art.id} ${art.title} — ${art.artist}`));
    document.getElementById('holoFullNotesBtn').addEventListener('click', () => openArtwork(art.id));
    document.getElementById('holoOpenBook').addEventListener('click', () => {
      bookMode = 'open';
      pageIdx = holoArtIdx;
      navigateTo('book3d');
    });
  }

  window.AppLang = AppLang;
  window.Book3D = { render: renderBook3D, stopAnimations: stopBookAnim };
  window.HoloMuseum = { render: renderHoloMuseum };
})();
