/**
 * ============================================================================
 * A LITTLE WORLD OF US — MAIN APPLICATION CONTROLLER (js/app.js)
 * ============================================================================
 * Điều phối chuyển chương, lưu trữ tiến trình LocalStorage, GSAP animations,
 * tương tác phong bì 3D, Scrapbook Lightbox, Hộp bí mật, Vườn hoa & Chương kết.
 * ============================================================================
 */

class LittleWorldApp {
  constructor() {
    this.storageKey = "little_world_state_v1";
    this.state = this.loadState();
    this.gamesController = null;
    this.activeBoxId = null;
  }

  loadState() {
    const defaultState = {
      currentChapter: 1,
      maxChapterReached: 1,
      envelopeOpened: false,
      completedGames: [],
      unlockedBoxes: [],
      bloomedFlowers: []
    };
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        return { ...defaultState, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("LocalStorage unavailable:", e);
    }
    return defaultState;
  }

  saveState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch (e) {
      // Ignore storage quota errors
    }
    this.updateHUD();
  }

  init() {
    window.initParticles();
    window.soundManager.updateSoundUI();
    this.gamesController = new window.MinigamesController(this);

    this.renderChapter1();
    this.renderChapter2();
    this.renderChapter3();
    this.renderChapter4();
    this.renderChapter5();
    this.renderChapter6();

    this.bindGlobalEvents();
    this.goToChapter(this.state.currentChapter, false);
  }

  bindGlobalEvents() {
    // Mở khóa âm thanh ở thao tác chạm đầu tiên của người dùng
    const unlockAudio = () => {
      window.soundManager.unlockByUserGesture();
      window.removeEventListener("pointerdown", unlockAudio);
    };
    window.addEventListener("pointerdown", unlockAudio, { passive: true });

    // Nút bật/tắt âm thanh
    const btnSound = document.getElementById("btn-sound");
    if (btnSound) {
      btnSound.addEventListener("click", () => {
        window.soundManager.toggleMute();
      });
    }

    // Nút Back ở góc trên
    const btnBack = document.getElementById("btn-nav-back");
    if (btnBack) {
      btnBack.addEventListener("click", () => {
        if (this.state.currentChapter > 1) {
          this.goToChapter(this.state.currentChapter - 1);
        }
      });
    }

    // Các nút chuyển chương tiếp theo (.btn-next-chapter)
    document.querySelectorAll("[data-goto-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = parseInt(btn.getAttribute("data-goto-chapter"), 10);
        if (!isNaN(target)) {
          this.goToChapter(target);
        }
      });
    });

    // Đóng các Modal
    document.getElementById("btn-close-photo")?.addEventListener("click", () => this.closePhotoModal());
    document.getElementById("photo-modal-backdrop")?.addEventListener("click", () => this.closePhotoModal());

    document.getElementById("btn-close-game")?.addEventListener("click", () => this.gamesController.closeModal());
    document.getElementById("game-modal-backdrop")?.addEventListener("click", () => this.gamesController.closeModal());

    document.getElementById("btn-close-secret")?.addEventListener("click", () => this.closeSecretModal());
    document.getElementById("secret-modal-backdrop")?.addEventListener("click", () => this.closeSecretModal());

    // Hiệu ứng Parallax nhẹ cho mây và vật thể nổi khi di chuyển chuột hoặc cuộn
    window.addEventListener("mousemove", (e) => {
      const xRatio = (e.clientX / window.innerWidth - 0.5) * 16;
      const yRatio = (e.clientY / window.innerHeight - 0.5) * 12;
      document.querySelectorAll(".parallax-layer").forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "1");
        el.style.transform = `translate3d(${xRatio * speed}px, ${yRatio * speed}px, 0)`;
      });
    }, { passive: true });
  }

  // ==========================================================================
  // ĐIỀU HƯỚNG CHƯƠNG & PROGRESS HUD
  // ==========================================================================
  updateHUD() {
    const rawCh = this.state.currentChapter;
    const ch = Math.min(6, rawCh);
    const total = 6;
    const pct = Math.round((ch / total) * 100);
    const chMeta = window.WORLD_DATA.chapters.find((c) => c.id === ch) || window.WORLD_DATA.chapters[0];

    const stepEl = document.getElementById("hud-step");
    const nameEl = document.getElementById("hud-chapter-name");
    const pctEl = document.getElementById("hud-pct");
    const barFill = document.getElementById("hud-bar-fill");
    const btnBack = document.getElementById("btn-nav-back");

    if (stepEl) stepEl.textContent = `${ch} / ${total}`;
    if (nameEl) nameEl.textContent = `Chapter 0${ch} • ${chMeta.emotion}`;
    if (pctEl) pctEl.textContent = `${pct}% completed`;
    if (barFill) barFill.style.width = `${pct}%`;

    if (btnBack) {
      btnBack.classList.toggle("is-hidden", rawCh <= 1 || rawCh === 7);
    }

    // Đổi màu nền bầu trời theo chương (Đặc biệt Chương 6 là Hoàng hôn, Chương 7 là Đêm đầy sao)
    document.body.setAttribute("data-chapter", String(rawCh));
  }

  goToChapter(chapterNum, animate = true) {
    const target = Math.max(1, Math.min(7, chapterNum));
    this.state.currentChapter = target <= 6 ? target : 6;
    if (this.state.currentChapter > this.state.maxChapterReached) {
      this.state.maxChapterReached = this.state.currentChapter;
    }
    this.saveState();
    document.body.setAttribute("data-chapter", String(target));
    window.soundManager.setChapterMood(Math.min(6, target));
    if (animate) {
      window.soundManager.play("paper");
    }

    const sections = document.querySelectorAll(".chapter-section");
    sections.forEach((sec) => {
      const idNum = parseInt(sec.dataset.chapterId, 10);
      if (idNum === target) {
        sec.classList.add("is-active");
        const container = sec.querySelector(".chapter-container");
        if (window.gsap && animate && container) {
          window.gsap.fromTo(
            container,
            { opacity: 0, y: 28, scale: 0.98 },
            { opacity: 1, y: 0, scale: 1, duration: 0.72, ease: "power2.out" }
          );
        }
      } else {
        sec.classList.remove("is-active");
      }
    });

    window.scrollTo({ top: 0, behavior: animate ? "smooth" : "auto" });

    if (target === 6) {
      this.refreshChapter6StarsAndMemories();
    }
  }

  // ==========================================================================
  // CHAPTER 01 — THE BEGINNING (PHONG BÌ 3D LÃNG MẠN)
  // ==========================================================================
  renderChapter1() {
    const d = window.WORLD_DATA.chapter1;
    document.getElementById("ch1-badge").textContent = d.badge;
    document.getElementById("ch1-title").textContent = d.title;
    document.getElementById("ch1-handwriting").textContent = d.handwriting;
    document.getElementById("ch1-line1").textContent = d.greetingLines[0];
    document.getElementById("ch1-line2").textContent = d.greetingLines[1];
    document.getElementById("ch1-seal-text").textContent = d.sealText;
    document.getElementById("ch1-hint").textContent = d.envelopeHint;

    const envelope = document.getElementById("dream-envelope");

    const triggerOpenWorld = () => {
      if (envelope.classList.contains("is-opening")) return;
      envelope.classList.add("is-opening");
      this.state.envelopeOpened = true;
      this.saveState();

      window.soundManager.play("paper");
      setTimeout(() => {
        window.soundManager.play("sparkle");
        if (window.particleSystem) {
          const rect = envelope.getBoundingClientRect();
          window.particleSystem.burst(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            42,
            "sparkle"
          );
        }
      }, 320);

      setTimeout(() => {
        envelope.classList.remove("is-opening");
        this.goToChapter(2);
      }, 1400);
    };

    envelope.addEventListener("click", triggerOpenWorld);
    envelope.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpenWorld();
      }
    });
  }

  // ==========================================================================
  // CHAPTER 02 — REMEMBER WHEN? (SCRAPBOOK ALBUM & LIGHTBOX)
  // ==========================================================================
  renderChapter2() {
    const d = window.WORLD_DATA.chapter2;
    document.getElementById("ch2-badge").textContent = d.badge;
    document.getElementById("ch2-title").textContent = d.title;
    document.getElementById("ch2-handwriting").textContent = d.handwriting;
    document.getElementById("ch2-intro").textContent = d.intro;

    const timeline = document.getElementById("scrapbook-timeline");
    timeline.innerHTML = "";

    d.memories.forEach((mem, idx) => {
      const item = document.createElement("article");
      item.className = "scrapbook-item";
      item.style.setProperty("--rot", `${mem.rotation || (idx % 2 === 0 ? -2 : 2)}deg`);
      item.style.setProperty("--tape-color", mem.tapeColor || "#FFE5A3");

      item.innerHTML = `
        <div class="timeline-dot-wrap">
          <span class="timeline-milestone-tag">${mem.milestone}</span>
        </div>
        <div class="polaroid-card" role="button" tabindex="0" aria-label="Xem kỷ niệm ${mem.title}">
          <div class="washi-tape"></div>
          <span class="polaroid-sticker">${mem.sticker || "✨"}</span>
          <div class="polaroid-img-wrap">
            <img src="${mem.image}" alt="${mem.title}" loading="lazy" />
            <div class="film-grain"></div>
          </div>
          <div class="polaroid-caption-area">
            <span class="polaroid-date">${mem.date}</span>
            <h3 class="polaroid-title">${mem.title}</h3>
            <p class="polaroid-tap-hint">Chạm để mở ghi chú →</p>
          </div>
        </div>
      `;

      const card = item.querySelector(".polaroid-card");
      card.addEventListener("click", () => this.openPhotoModal(mem));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.openPhotoModal(mem);
        }
      });

      timeline.appendChild(item);
    });
  }

  openPhotoModal(mem) {
    window.soundManager.play("paper");
    const modal = document.getElementById("photo-modal");
    document.getElementById("lightbox-img").src = mem.image;
    document.getElementById("lightbox-img").alt = mem.title;
    document.getElementById("lightbox-milestone").textContent = mem.milestone;
    document.getElementById("lightbox-date").textContent = mem.date;
    document.getElementById("lightbox-title").textContent = mem.title;
    document.getElementById("lightbox-caption").textContent = `"${mem.caption}"`;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  closePhotoModal() {
    window.soundManager.play("click");
    const modal = document.getElementById("photo-modal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // ==========================================================================
  // CHAPTER 03 — LITTLE GAMES, BIG MEMORIES (5 MINIGAMES CARDS)
  // ==========================================================================
  renderChapter3() {
    const d = window.WORLD_DATA.chapter3;
    document.getElementById("ch3-badge").textContent = d.badge;
    document.getElementById("ch3-title").textContent = d.title;
    document.getElementById("ch3-handwriting").textContent = d.handwriting;
    document.getElementById("ch3-intro").textContent = d.intro;

    this.updateGamesListUI();
  }

  updateGamesListUI() {
    const d = window.WORLD_DATA.chapter3;
    const container = document.getElementById("games-cards-list");
    if (!container) return;
    container.innerHTML = "";

    const completed = new Set(this.state.completedGames);
    const starsCountEl = document.getElementById("ch3-stars-count");
    if (starsCountEl) {
      starsCountEl.textContent = `${completed.size} / ${d.gamesList.length}`;
    }

    d.gamesList.forEach((g) => {
      const isDone = completed.has(g.id);
      const card = document.createElement("div");
      card.className = `game-select-card ${isDone ? "is-completed" : ""}`;
      card.style.setProperty("--game-accent", g.color);

      card.innerHTML = `
        <div class="gcard-left">
          <div class="gcard-icon">${g.icon}</div>
          <div class="gcard-star-badge" title="${isDone ? "Đã nhận sao" : "Chưa hoàn thành"}">
            ${isDone ? "⭐" : "☆"}
          </div>
        </div>
        <div class="gcard-body">
          <div class="gcard-top-row">
            <span class="gcard-num">${g.number}</span>
            <span class="gcard-status ${isDone ? "status-done" : "status-open"}">
              ${isDone ? "✓ Completed" : "Unlocked"}
            </span>
          </div>
          <h3 class="gcard-title">${g.title}</h3>
          <p class="gcard-sub">${g.subtitle}</p>
          <p class="gcard-desc">${g.desc}</p>
          <button type="button" class="btn-play-game">
            ${isDone ? "CHƠI LẠI ↻" : "PLAY GAME →"}
          </button>
        </div>
      `;

      card.querySelector(".btn-play-game").addEventListener("click", () => {
        this.gamesController.openGame(g.id);
      });

      container.appendChild(card);
    });
  }

  markGameCompleted(gameId) {
    if (!this.state.completedGames.includes(gameId)) {
      this.state.completedGames.push(gameId);
      this.saveState();
    }
    this.updateGamesListUI();
  }

  // ==========================================================================
  // CHAPTER 04 — THINGS ONLY WE KNOW (HỘP BÍ MẬT)
  // ==========================================================================
  renderChapter4() {
    const d = window.WORLD_DATA.chapter4;
    document.getElementById("ch4-badge").textContent = d.badge;
    document.getElementById("ch4-title").textContent = d.title;
    document.getElementById("ch4-handwriting").textContent = d.handwriting;
    document.getElementById("ch4-intro").textContent = d.intro;

    this.updateSecretBoxesUI();
  }

  updateSecretBoxesUI() {
    const d = window.WORLD_DATA.chapter4;
    const grid = document.getElementById("secret-boxes-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const unlocked = new Set(this.state.unlockedBoxes);
    const countEl = document.getElementById("ch4-unlocked-count");
    if (countEl) {
      countEl.textContent = `${unlocked.size} / ${d.boxes.length}`;
    }

    d.boxes.forEach((box) => {
      const isOpen = unlocked.has(box.id);
      const card = document.createElement("div");
      card.className = `secret-box-card ${isOpen ? "is-unlocked" : "is-locked"}`;
      card.style.setProperty("--box-color", box.color);

      card.innerHTML = `
        <div class="sbox-header">
          <span class="sbox-icon">${isOpen ? box.secretIcon : "🔒"}</span>
          <span class="sbox-tag">${isOpen ? "ĐÃ MỞ KHÓA" : "ĐANG KHÓA"}</span>
        </div>
        <h3 class="sbox-title">${box.title}</h3>
        <p class="sbox-sub">${box.subtitle}</p>
        ${
          isOpen
            ? `<div class="sbox-revealed-note">
                <p>"${box.secretNote}"</p>
              </div>`
            : `<p class="sbox-prompt-preview">${box.question}</p>`
        }
        <button type="button" class="btn-sbox-action">
          ${isOpen ? "XEM LẠI CÂU HỎI" : "MỞ HỘP BÍ MẬT 🗝️"}
        </button>
      `;

      card.querySelector(".btn-sbox-action").addEventListener("click", () => {
        this.openSecretModal(box);
      });

      grid.appendChild(card);
    });
  }

  openSecretModal(box) {
    this.activeBoxId = box.id;
    window.soundManager.play("paper");

    const modal = document.getElementById("secret-modal");
    document.getElementById("secret-modal-title").textContent = `${box.title} • ${box.subtitle}`;
    document.getElementById("secret-modal-question").textContent = box.question;

    const optionsWrap = document.getElementById("secret-options-wrap");
    const customInput = document.getElementById("secret-custom-input");
    const hintBox = document.getElementById("secret-hint-text");
    const unlockedView = document.getElementById("secret-unlocked-view");
    const unlockedNote = document.getElementById("secret-unlocked-note");

    customInput.value = "";
    hintBox.textContent = `💡 Gợi ý: ${box.hint}`;
    hintBox.classList.add("hidden");
    unlockedView.classList.add("hidden");

    optionsWrap.innerHTML = "";
    box.options.forEach((optText) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "secret-option-btn";
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        this.unlockSecretBox(box);
      });
      optionsWrap.appendChild(btn);
    });

    document.getElementById("btn-secret-hint").onclick = () => {
      window.soundManager.play("click");
      hintBox.classList.toggle("hidden");
    };

    document.getElementById("btn-secret-submit").onclick = () => {
      const val = customInput.value.trim();
      if (!val) {
        hintBox.classList.remove("hidden");
        return;
      }
      this.unlockSecretBox(box);
    };

    if (this.state.unlockedBoxes.includes(box.id)) {
      unlockedNote.textContent = `"${box.secretNote}"`;
      unlockedView.classList.remove("hidden");
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  unlockSecretBox(box) {
    window.soundManager.play("sparkle");
    if (window.particleSystem) {
      window.particleSystem.burst(window.innerWidth / 2, window.innerHeight / 2, 26, "sparkle");
    }

    if (!this.state.unlockedBoxes.includes(box.id)) {
      this.state.unlockedBoxes.push(box.id);
      this.saveState();
    }

    this.updateSecretBoxesUI();

    const unlockedView = document.getElementById("secret-unlocked-view");
    const unlockedNote = document.getElementById("secret-unlocked-note");
    unlockedNote.textContent = `"${box.secretNote}"`;
    unlockedView.classList.remove("hidden");
  }

  closeSecretModal() {
    window.soundManager.play("click");
    const modal = document.getElementById("secret-modal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // ==========================================================================
  // CHAPTER 05 — A THOUSAND LITTLE THINGS (KHU VƯỜN HOA NỞ)
  // ==========================================================================
  renderChapter5() {
    const d = window.WORLD_DATA.chapter5;
    document.getElementById("ch5-badge").textContent = d.badge;
    document.getElementById("ch5-title").textContent = d.title;
    document.getElementById("ch5-handwriting").textContent = d.handwriting;
    document.getElementById("ch5-intro").textContent = d.intro;
    document.getElementById("grand-bloom-quote").textContent = d.grandBloomMessage;

    this.updateGardenUI();
  }

  updateGardenUI() {
    const d = window.WORLD_DATA.chapter5;
    const grid = document.getElementById("garden-flowers-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const bloomed = new Set(this.state.bloomedFlowers);
    const countEl = document.getElementById("ch5-bloom-count");
    if (countEl) {
      countEl.textContent = `${bloomed.size} / ${d.flowers.length}`;
    }

    const activeNoteCard = document.getElementById("garden-floating-note");
    const noteCategory = document.getElementById("gnote-category");
    const noteText = document.getElementById("gnote-text");

    d.flowers.forEach((fl) => {
      const isBloomed = bloomed.has(fl.id);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `flower-plot ${isBloomed ? "is-bloomed" : ""}`;
      card.style.setProperty("--flower-color", fl.color);

      card.innerHTML = `
        <span class="flower-cat-pill">${fl.category}</span>
        <div class="flower-visual">
          <span class="flower-bud">${isBloomed ? "🌸" : "🌷"}</span>
          <span class="flower-glow"></span>
        </div>
        <span class="flower-label">${fl.label}</span>
        ${isBloomed ? `<p class="flower-mini-msg">"${fl.message}"</p>` : `<span class="flower-tap-hint">Chạm để nở hoa</span>`}
      `;

      card.addEventListener("click", () => {
        const firstTime = !bloomed.has(fl.id);
        if (firstTime) {
          this.state.bloomedFlowers.push(fl.id);
          this.saveState();
          window.soundManager.play("sparkle");
          if (window.particleSystem) {
            const rect = card.getBoundingClientRect();
            window.particleSystem.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22, "sparkle");
          }
        } else {
          window.soundManager.play("pop");
        }

        noteCategory.textContent = `✿ Nhóm: ${fl.category} — ${fl.label}`;
        noteText.textContent = `"${fl.message}"`;
        activeNoteCard.classList.remove("hidden");

        this.updateGardenUI();
      });

      grid.appendChild(card);
    });

    const grandBox = document.getElementById("grand-flower-box");
    if (grandBox) {
      grandBox.classList.toggle("is-revealed", bloomed.size === d.flowers.length);
    }
  }

  // ==========================================================================
  // CHAPTER 06 — CHÁY TOÀN BỘ MÀN HÌNH BỨC THƯ -> CHUYỂN TRANG CÔ GÁI & MÁY BAY GIẤY
  // ==========================================================================
  renderChapter6() {
    const d = window.WORLD_DATA.chapter6;
    document.getElementById("ch6-badge").textContent = d.badge;
    document.getElementById("ch6-title").textContent = d.title;
    document.getElementById("ch6-handwriting").textContent = d.handwriting;
    document.getElementById("ch6-letter-title").textContent = d.letterTitle;

    const bodyEl = document.getElementById("ch6-letter-body");
    bodyEl.innerHTML = d.letterParagraphs.map((p) => `<p>${p}</p>`).join("");

    document.getElementById("ch6-signoff").textContent = d.signOff;
    document.getElementById("ch6-footer-tag").textContent = d.footerTag;

    const btnCelebrate = document.getElementById("btn-trigger-celebration");
    const finalLetterCard = document.getElementById("final-letter-card");
    const fireOverlay = document.getElementById("screen-fire-overlay");
    const fireEmbersBox = document.getElementById("fire-embers-box");

    const nightStarsField = document.getElementById("night-stars-field");
    const shootingStarsLayer = document.getElementById("shooting-stars-layer");
    const btnPaperPlane = document.getElementById("btn-night-paper-plane");
    const starryCaption = document.getElementById("starry-caption");
    const fadeOverlay = document.getElementById("finale-fade-overlay");

    // Khởi tạo bầu trời đầy sao lấp lánh trên trang tiếp theo (Chương 7)
    if (nightStarsField && nightStarsField.children.length === 0) {
      for (let i = 0; i < 65; i++) {
        const star = document.createElement("span");
        star.className = "night-star-dot";
        const size = Math.random() * 3 + 1.5;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 96 + 2}%`;
        star.style.top = `${Math.random() * 76 + 3}%`;
        star.style.animationDelay = `${(Math.random() * 2.5).toFixed(2)}s`;
        nightStarsField.appendChild(star);
      }
    }

    // Khi ấn nút "Thắp sáng pháo giấy & lời chúc":
    // 1. Nổ pháo giấy + Bức thư và toàn màn hình bốc cháy rực rỡ
    // 2. Ngọn lửa cháy hết toàn màn hình và chuyển sang trang tiếp theo (Cô gái tóc dài & Máy bay giấy)
    btnCelebrate.addEventListener("click", () => {
      if (finalLetterCard.classList.contains("is-burning-letter")) return;

      window.soundManager.play("celebration");
      if (window.particleSystem) {
        window.particleSystem.confettiShower();
      }

      // Reset trạng thái trang đêm sao
      btnPaperPlane.classList.remove("is-launching");
      shootingStarsLayer.innerHTML = "";
      starryCaption.textContent =
        "Chạm vào chiếc máy bay giấy bên cạnh để gửi điều ước bay lên bầu trời đầy sao...";

      // Bắt đầu hiệu ứng cháy bức thư & cháy lan toàn màn hình
      finalLetterCard.classList.add("is-burning-letter");
      window.soundManager.play("paper");

      setTimeout(() => {
        fireOverlay.classList.add("is-active", "is-burning");
        fireEmbersBox.innerHTML = "";

        // Tạo hàng loạt tàn lửa ấm áp bay lên khắp màn hình
        for (let i = 0; i < 45; i++) {
          setTimeout(() => {
            const ember = document.createElement("span");
            ember.className = "fire-ember-spark";
            const sz = Math.random() * 7 + 4;
            ember.style.width = `${sz}px`;
            ember.style.height = `${sz}px`;
            ember.style.left = `${Math.random() * 96 + 2}%`;
            ember.style.bottom = `${Math.random() * 45}%`;
            ember.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 120}px`);
            fireEmbersBox.appendChild(ember);
          }, i * 45);
        }
      }, 450);

      // Khi ngọn lửa đã phủ kín màn hình (~1.8s): chuyển sang trang tiếp theo (Chương 7 - Bầu trời đêm)
      setTimeout(() => {
        this.goToChapter(7, false);
        window.soundManager.play("sparkle");
      }, 1850);

      // Khi ngọn lửa cháy hết hoàn toàn (~3.7s): tắt lớp phủ lửa, để lộ trang Cô gái & Máy bay giấy
      setTimeout(() => {
        fireOverlay.classList.remove("is-active", "is-burning");
        finalLetterCard.classList.remove("is-burning-letter");
      }, 3750);
    });

    // Trên trang tiếp theo: Khi ấn vào chiếc máy bay giấy bên cạnh cô gái
    btnPaperPlane.addEventListener("click", () => {
      if (btnPaperPlane.classList.contains("is-launching")) return;
      btnPaperPlane.classList.add("is-launching");
      window.soundManager.play("sparkle");
      setTimeout(() => window.soundManager.play("celebration"), 350);

      starryCaption.textContent = "Chiếc máy bay giấy đang vút bay giữa cơn mưa sao băng lấp lánh... ✨";

      // Tạo cơn mưa sao băng (Shooting Stars) & các ngôi sao bay đầy trời
      shootingStarsLayer.innerHTML = "";
      for (let i = 0; i < 18; i++) {
        setTimeout(() => {
          const streak = document.createElement("div");
          streak.className = "shooting-star-streak";
          streak.style.left = `${Math.random() * 88 + 8}%`;
          streak.style.top = `${Math.random() * 58 + 4}%`;
          shootingStarsLayer.appendChild(streak);
        }, i * 105);
      }

      const starSymbols = ["⭐", "🌟", "✦", "✧", "✨"];
      for (let j = 0; j < 32; j++) {
        setTimeout(() => {
          const fStar = document.createElement("span");
          fStar.className = "flying-sky-star";
          fStar.textContent = starSymbols[j % starSymbols.length];
          fStar.style.left = `${Math.random() * 92 + 4}%`;
          fStar.style.bottom = `${Math.random() * 48 + 12}%`;
          shootingStarsLayer.appendChild(fStar);
        }, j * 60);
      }

      if (window.particleSystem) {
        const rect = btnPaperPlane.getBoundingClientRect();
        window.particleSystem.burst(rect.left + rect.width / 2, rect.top, 45, "sparkle");
      }

      // Sau khi máy bay phóng lên và sao băng bay đầy trời (~2.5s): bật hiệu ứng mờ dần rồi chuyển về trang đầu tiên
      setTimeout(() => {
        fadeOverlay.classList.add("is-active");
      }, 2450);

      setTimeout(() => {
        this.goToChapter(1, false);
      }, 3800);

      setTimeout(() => {
        fadeOverlay.classList.remove("is-active");
      }, 4250);
    });

    this.refreshChapter6StarsAndMemories();
  }

  refreshChapter6StarsAndMemories() {
    // 1. Render 5 ngôi sao từ 5 minigames
    const constellation = document.getElementById("ch6-constellation");
    if (constellation) {
      const games = window.WORLD_DATA.chapter3.gamesList;
      const completed = new Set(this.state.completedGames);
      constellation.innerHTML = games
        .map((g, idx) => {
          const earned = completed.has(g.id);
          return `
            <div class="sky-star-node ${earned ? "is-earned" : ""}" style="--star-delay: ${idx * 0.2}s">
              <span class="sky-star-icon">⭐</span>
              <span class="sky-star-name">${g.title}</span>
            </div>
          `;
        })
        .join("");
    }

    // 2. Render dải ảnh kỷ niệm bay lơ lửng trên bầu trời hoàng hôn
    const skyMemories = document.getElementById("ch6-sky-memories");
    if (skyMemories) {
      const mems = window.WORLD_DATA.chapter2.memories;
      skyMemories.innerHTML = mems
        .map(
          (m, idx) => `
          <div class="floating-sky-polaroid" style="--float-delay: ${idx * 0.35}s">
            <img src="${m.image}" alt="${m.title}" loading="lazy" />
            <span>${m.milestone}</span>
          </div>
        `
        )
        .join("");
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.app = new LittleWorldApp();
  window.app.init();
});
