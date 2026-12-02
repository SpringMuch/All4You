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

    // Nút Quay lại ở góc trên
    const btnBack = document.getElementById("btn-nav-back");
    if (btnBack) {
      btnBack.addEventListener("click", () => {
        if (this.state.currentChapter > 1) {
          this.goToChapter(this.state.currentChapter - 1);
        }
      });
    }

    // Các nút chuyển chương tiếp theo
    document.querySelectorAll("[data-goto-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = parseInt(btn.getAttribute("data-goto-chapter"), 10);
        if (!isNaN(target)) {
          this.goToChapter(target);
        }
      });
    });

    // Đóng các Modal
    document.getElementById("btn-close-lock")?.addEventListener("click", () => this.closeDialLockModal());
    document.getElementById("lock-modal-backdrop")?.addEventListener("click", () => this.closeDialLockModal());

    document.getElementById("btn-close-photo")?.addEventListener("click", () => this.closePhotoModal());
    document.getElementById("photo-modal-backdrop")?.addEventListener("click", () => this.closePhotoModal());

    document.getElementById("btn-close-game")?.addEventListener("click", () => this.gamesController.closeModal());
    document.getElementById("game-modal-backdrop")?.addEventListener("click", () => this.gamesController.closeModal());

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
    const ch = Math.min(5, rawCh);
    const total = 5;
    const pct = Math.round((ch / total) * 100);
    const chMeta = window.WORLD_DATA.chapters.find((c) => c.id === ch) || window.WORLD_DATA.chapters[0];

    const stepEl = document.getElementById("hud-step");
    const nameEl = document.getElementById("hud-chapter-name");
    const pctEl = document.getElementById("hud-pct");
    const barFill = document.getElementById("hud-bar-fill");
    const btnBack = document.getElementById("btn-nav-back");

    if (stepEl) stepEl.textContent = `${ch} / ${total}`;
    if (nameEl) nameEl.textContent = `Chương 0${ch} • ${chMeta.name}`;
    if (pctEl) pctEl.textContent = `${pct}% hoàn thành`;
    if (barFill) barFill.style.width = `${pct}%`;

    if (btnBack) {
      btnBack.classList.toggle("is-hidden", rawCh <= 1 || rawCh === 6);
    }

    // Đổi màu nền bầu trời theo chương (Chương 5 là Hoàng hôn, Chương 6 là Đêm đầy sao)
    document.body.setAttribute("data-chapter", String(rawCh));
  }

  goToChapter(chapterNum, animate = true) {
    const target = Math.max(1, Math.min(6, chapterNum));
    this.state.currentChapter = target <= 5 ? target : 5;
    if (this.state.currentChapter > this.state.maxChapterReached) {
      this.state.maxChapterReached = this.state.currentChapter;
    }
    this.saveState();
    document.body.setAttribute("data-chapter", String(target));
    window.soundManager.setChapterMood(Math.min(5, target));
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

    if (target === 5) {
      this.refreshChapter6StarsAndMemories();
    }
  }

  // ==========================================================================
  // CHƯƠNG 01 — KHỞI ĐẦU (PHONG BÌ 3D + Ổ KHÓA XOAY 4 SỐ 0512)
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
    const envelopePocket = document.getElementById("envelope-pocket") || envelope;

    this.dialDigits = [0, 0, 0, 0];

    const triggerOpenLock = (e) => {
      if (e) e.stopPropagation();
      if (envelope.classList.contains("is-opening")) return;
      this.openDialLockModal();
    };

    envelopePocket.addEventListener("click", triggerOpenLock);
    envelope.addEventListener("click", triggerOpenLock);
    envelope.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpenLock();
      }
    });
  }

  openDialLockModal() {
    window.soundManager.play("paper");
    const modal = document.getElementById("lock-modal");
    const row = document.getElementById("dial-wheels-row");
    const feedback = document.getElementById("lock-feedback");
    const frame = document.getElementById("dial-lock-frame");

    feedback.textContent = "Vuốt lên/xuống trên từng bánh số để xoay";
    feedback.className = "lock-feedback";

    const updateWheelDisplay = (wheel, idx) => {
      const val = this.dialDigits[idx];
      const prev = (val + 9) % 10;
      const next = (val + 1) % 10;
      wheel.querySelector(".dial-digit-prev").textContent = String(prev);
      wheel.querySelector(".dial-digit-curr").textContent = String(val);
      wheel.querySelector(".dial-digit-next").textContent = String(next);
      wheel.setAttribute("aria-valuenow", String(val));
    };

    const stepDigit = (wheel, idx, dir) => {
      window.soundManager.play("click");
      this.dialDigits[idx] = (this.dialDigits[idx] + dir + 10) % 10;
      updateWheelDisplay(wheel, idx);
      feedback.textContent = `Mã hiện tại: ${this.dialDigits.join("")}`;
      feedback.className = "lock-feedback";
    };

    const renderWheels = () => {
      row.innerHTML = "";
      this.dialDigits.forEach((val, idx) => {
        const wheel = document.createElement("div");
        wheel.className = "dial-wheel";
        wheel.tabIndex = 0;
        wheel.setAttribute("role", "spinbutton");
        wheel.setAttribute("aria-label", `Bánh số thứ ${idx + 1}`);
        wheel.setAttribute("aria-valuemin", "0");
        wheel.setAttribute("aria-valuemax", "9");
        wheel.innerHTML = `
          <div class="dial-center-band"></div>
          <div class="dial-drum">
            <span class="dial-digit-slot dial-digit-prev"></span>
            <span class="dial-digit-slot dial-digit-curr"></span>
            <span class="dial-digit-slot dial-digit-next"></span>
          </div>
        `;
        updateWheelDisplay(wheel, idx);

        const drum = wheel.querySelector(".dial-drum");
        let startY = 0;
        let dragging = false;
        const stepPx = 28;

        wheel.addEventListener("pointerdown", (e) => {
          dragging = true;
          startY = e.clientY;
          wheel.classList.add("is-dragging");
          wheel.setPointerCapture(e.pointerId);
        });

        wheel.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          const dy = e.clientY - startY;
          if (Math.abs(dy) >= stepPx) {
            const steps = dy > 0 ? -1 : 1;
            stepDigit(wheel, idx, steps);
            startY = e.clientY;
          }
          const clamped = Math.max(-14, Math.min(14, e.clientY - startY));
          drum.style.transform = `translateY(${clamped}px)`;
        });

        const endDrag = () => {
          if (!dragging) return;
          dragging = false;
          wheel.classList.remove("is-dragging");
          drum.style.transform = "translateY(0)";
        };

        wheel.addEventListener("pointerup", endDrag);
        wheel.addEventListener("pointercancel", endDrag);

        wheel.addEventListener("wheel", (e) => {
          e.preventDefault();
          stepDigit(wheel, idx, e.deltaY > 0 ? 1 : -1);
        }, { passive: false });

        wheel.addEventListener("keydown", (e) => {
          if (e.key === "ArrowUp") {
            e.preventDefault();
            stepDigit(wheel, idx, -1);
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            stepDigit(wheel, idx, 1);
          }
        });

        row.appendChild(wheel);
      });
    };

    renderWheels();

    document.getElementById("btn-unlock-envelope").onclick = () => {
      const code = this.dialDigits.join("");
      if (code === "0512") {
        window.soundManager.play("sparkle");
        feedback.textContent = "Chính xác! Đang mở khóa bức thư Nhân Mã... ♐";
        feedback.className = "lock-feedback is-success";
        setTimeout(() => {
          this.closeDialLockModal();
          this.animateEnvelopeAndEnterChapter2();
        }, 550);
      } else {
        window.soundManager.play("pop");
        frame.classList.remove("is-shake");
        void frame.offsetWidth;
        frame.classList.add("is-shake");
        feedback.textContent = "Mật mã chưa đúng, hãy thử lại nhé!";
        feedback.className = "lock-feedback is-error";
      }
    };

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  closeDialLockModal() {
    window.soundManager.play("click");
    const modal = document.getElementById("lock-modal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  animateEnvelopeAndEnterChapter2() {
    const envelope = document.getElementById("dream-envelope");
    if (!envelope || envelope.classList.contains("is-opening")) return;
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
              ${isDone ? "✓ Hoàn thành" : "Đã mở"}
            </span>
          </div>
          <h3 class="gcard-title">${g.title}</h3>
          <p class="gcard-sub">${g.subtitle}</p>
          <p class="gcard-desc">${g.desc}</p>
          <button type="button" class="btn-play-game">
            ${isDone ? "CHƠI LẠI ↻" : "CHƠI NGAY →"}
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
  // CHƯƠNG 04 — VƯỜN HOA TRI ÂN (NGÀN ĐIỀU NHỎ BÉ)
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
  // CHƯƠNG 06 — HIỆU ỨNG CHÁY TRONG .final-letter-card -> CHUYỂN TRANG ĐÊM SAO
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
    const cardEmbersBox = document.getElementById("card-embers-box");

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
    // Hiệu ứng pháo giấy & ngọn lửa cháy chạy trực tiếp bên trong .final-letter-card
    // Sau khi cháy hết bức thư trong card -> chuyển sang trang tiếp theo (Cô gái & Máy bay giấy)
    btnCelebrate.addEventListener("click", () => {
      if (finalLetterCard.classList.contains("is-burning-letter")) return;

      window.soundManager.play("celebration");
      if (window.particleSystem) {
        const rect = finalLetterCard.getBoundingClientRect();
        window.particleSystem.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 36, "confetti");
      }

      // Reset trạng thái trang đêm sao
      btnPaperPlane.classList.remove("is-launching");
      shootingStarsLayer.innerHTML = "";
      starryCaption.textContent =
        "Chạm vào chiếc máy bay giấy bên cạnh để gửi điều ước bay lên bầu trời đầy sao...";

      // Chạy hiệu ứng ngọn lửa cháy bên trong .final-letter-card
      finalLetterCard.classList.add("is-burning-letter");
      cardEmbersBox.innerHTML = "";
      window.soundManager.play("paper");

      // Tạo tàn lửa bay lên ngay trong khung .final-letter-card
      for (let i = 0; i < 32; i++) {
        setTimeout(() => {
          const ember = document.createElement("span");
          ember.className = "fire-ember-spark";
          const sz = Math.random() * 6 + 3.5;
          ember.style.width = `${sz}px`;
          ember.style.height = `${sz}px`;
          ember.style.left = `${Math.random() * 92 + 4}%`;
          ember.style.bottom = `${Math.random() * 35}%`;
          ember.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 90}px`);
          cardEmbersBox.appendChild(ember);
        }, i * 55);
      }

      // Khi ngọn lửa cháy hết bức thư trong .final-letter-card (~2.8s): chuyển sang trang tiếp theo
      setTimeout(() => {
        this.goToChapter(6, true);
        window.soundManager.play("sparkle");
      }, 2800);

      setTimeout(() => {
        finalLetterCard.classList.remove("is-burning-letter");
        cardEmbersBox.innerHTML = "";
      }, 3300);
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
