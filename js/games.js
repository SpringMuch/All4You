/**
 * ============================================================================
 * A LITTLE WORLD OF US — 5 MINIGAMES ENGINE (js/games.js)
 * ============================================================================
 * Thiết kế tối ưu cho thao tác 1 tay trên điện thoại (Tap & Drag-Drop),
 * không tính giờ, không gây áp lực, tập trung vào cảm xúc & kỷ niệm.
 * ============================================================================
 */

class MinigamesController {
  constructor(app) {
    this.app = app;
    this.activeGameId = null;
    this.modal = document.getElementById("game-modal");
    this.stage = document.getElementById("game-stage-body");
    this.titleEl = document.getElementById("game-modal-title");
    this.subEl = document.getElementById("game-modal-sub");
    this.resultBox = document.getElementById("game-result-box");
    this.resultQuote = document.getElementById("game-result-quote");
    this.btnNextAfterGame = document.getElementById("btn-game-finish");
  }

  openGame(gameId) {
    const data = window.WORLD_DATA.chapter3;
    const gameMeta = data.gamesList.find((g) => g.id === gameId);
    if (!gameMeta) return;

    this.activeGameId = gameId;
    window.soundManager.play("paper");

    this.titleEl.textContent = `${gameMeta.number} — ${gameMeta.title}`;
    this.subEl.textContent = gameMeta.subtitle;
    this.resultBox.classList.add("hidden");
    this.stage.innerHTML = "";

    this.modal.classList.add("is-open");
    this.modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (gameId === "game1") this.renderGame1(data.game1Data, gameMeta);
    else if (gameId === "game2") this.renderGame2(data.game2Data, gameMeta);
    else if (gameId === "game4") this.renderGame4(data.game4Data, gameMeta);
    else if (gameId === "game5") this.renderGame5(data.game5Data, gameMeta);
  }

  closeModal() {
    window.soundManager.play("click");
    this.modal.classList.remove("is-open");
    this.modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    this.activeGameId = null;
  }

  completeCurrentGame(quote, isFinalGame = false) {
    window.soundManager.play("celebration");
    if (window.particleSystem) {
      window.particleSystem.burst(window.innerWidth / 2, window.innerHeight * 0.42, 32, "sparkle");
    }

    this.app.markGameCompleted(this.activeGameId);
    this.resultQuote.textContent = `"${quote}"`;
    this.resultBox.classList.remove("hidden");

    if (isFinalGame) {
      this.btnNextAfterGame.textContent = "ĐẾN CHƯƠNG 04 →";
      this.btnNextAfterGame.onclick = () => {
        this.closeModal();
        this.app.goToChapter(4);
      };
    } else {
      this.btnNextAfterGame.textContent = "NHẬN NGÔI SAO ⭐ & QUAY LẠI";
      this.btnNextAfterGame.onclick = () => {
        this.closeModal();
      };
    }

    setTimeout(() => {
      this.resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 150);
  }

  // ==========================================================================
  // GAME 01 — THE MISSING PIECES (JIGSAW PUZZLE 3x3)
  // ==========================================================================
  renderGame1(gData, meta) {
    const size = 3;
    const total = size * size;
    // Khởi tạo mảng vị trí ban đầu bị xáo trộn nhưng đảm bảo chưa đúng hết
    let pieces = Array.from({ length: total }, (_, i) => i);
    do {
      pieces.sort(() => Math.random() - 0.5);
    } while (pieces.every((val, idx) => val === idx));

    let selectedSlot = null;
    let isSolved = false;

    const wrapper = document.createElement("div");
    wrapper.className = "g1-wrapper";
    wrapper.innerHTML = `
      <p class="game-instruction">${gData.hintText}</p>
      <div class="jigsaw-board" id="jigsaw-board"></div>
    `;
    this.stage.appendChild(wrapper);

    const board = wrapper.querySelector("#jigsaw-board");

    const renderTiles = () => {
      board.innerHTML = "";
      pieces.forEach((pieceIndex, slotIndex) => {
        const tile = document.createElement("button");
        tile.type = "button";
        const isCorrect = pieceIndex === slotIndex;
        tile.className = `jigsaw-tile ${isCorrect ? "is-correct" : ""} ${selectedSlot === slotIndex ? "is-selected" : ""}`;
        tile.draggable = !isCorrect && !isSolved;

        const row = Math.floor(pieceIndex / size);
        const col = pieceIndex % size;
        tile.style.backgroundImage = `url("${gData.puzzleImage}")`;
        tile.style.backgroundSize = `${size * 100}% ${size * 100}%`;
        tile.style.backgroundPosition = `${(col / (size - 1)) * 100}% ${(row / (size - 1)) * 100}%`;

        tile.innerHTML = `<span class="tile-badge">${isCorrect ? "✓" : pieceIndex + 1}</span>`;

        // Click / Tap để đổi chỗ 2 mảnh
        tile.addEventListener("click", () => {
          if (isSolved || isCorrect) return;
          window.soundManager.play("click");

          if (selectedSlot === null) {
            selectedSlot = slotIndex;
            renderTiles();
          } else if (selectedSlot === slotIndex) {
            selectedSlot = null;
            renderTiles();
          } else {
            swapPieces(selectedSlot, slotIndex);
            selectedSlot = null;
          }
        });

        // Hỗ trợ kéo thả trên PC
        tile.addEventListener("dragstart", (e) => {
          if (isSolved || isCorrect) return;
          e.dataTransfer.setData("text/plain", String(slotIndex));
        });
        tile.addEventListener("dragover", (e) => e.preventDefault());
        tile.addEventListener("drop", (e) => {
          e.preventDefault();
          if (isSolved || isCorrect) return;
          const fromSlot = parseInt(e.dataTransfer.getData("text/plain"), 10);
          if (!isNaN(fromSlot) && fromSlot !== slotIndex) {
            swapPieces(fromSlot, slotIndex);
          }
        });

        board.appendChild(tile);
      });
    };

    const swapPieces = (idxA, idxB) => {
      const temp = pieces[idxA];
      pieces[idxA] = pieces[idxB];
      pieces[idxB] = temp;

      const nowCorrect = pieces[idxA] === idxA || pieces[idxB] === idxB;
      window.soundManager.play(nowCorrect ? "sparkle" : "pop");

      renderTiles();

      if (pieces.every((val, idx) => val === idx)) {
        isSolved = true;
        board.classList.add("is-solved");
        setTimeout(() => {
          this.completeCurrentGame(meta.completionQuote);
        }, 450);
      }
    };

    renderTiles();
  }

  // ==========================================================================
  // GAME 02 — DO YOU REMEMBER? (MEMORY MATCHING 12 THẺ)
  // ==========================================================================
  renderGame2(gData, meta) {
    const deck = [...gData.pairs, ...gData.pairs]
      .map((item, idx) => ({ ...item, uid: idx }))
      .sort(() => Math.random() - 0.5);

    let flippedCards = [];
    let matchedCount = 0;
    let lockBoard = false;

    const wrapper = document.createElement("div");
    wrapper.className = "g2-wrapper";
    wrapper.innerHTML = `
      <p class="game-instruction">Chạm vào các tấm thẻ để tìm đủ ${gData.pairs.length} cặp biểu tượng kỷ niệm nhé!</p>
      <div class="memory-grid" id="memory-grid"></div>
    `;
    this.stage.appendChild(wrapper);

    const grid = wrapper.querySelector("#memory-grid");

    deck.forEach((cardData) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "memory-card";
      card.dataset.pairId = cardData.id;
      card.innerHTML = `
        <div class="memory-card-inner">
          <div class="memory-card-front">
            <span class="card-back-star">✦</span>
          </div>
          <div class="memory-card-back">
            ${
              cardData.svg
                ? `<span class="card-icon-svg">${cardData.svg}</span>`
                : `<span class="card-icon">${cardData.icon}</span>`
            }
            <span class="card-label">${cardData.label}</span>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        if (lockBoard || card.classList.contains("is-flipped") || card.classList.contains("is-matched")) {
          return;
        }

        window.soundManager.play("paper");
        card.classList.add("is-flipped");
        flippedCards.push(card);

        if (flippedCards.length === 2) {
          lockBoard = true;
          const [c1, c2] = flippedCards;
          if (c1.dataset.pairId === c2.dataset.pairId) {
            setTimeout(() => {
              c1.classList.add("is-matched");
              c2.classList.add("is-matched");
              window.soundManager.play("sparkle");
              flippedCards = [];
              lockBoard = false;
              matchedCount++;

              if (matchedCount === gData.pairs.length) {
                grid.classList.add("all-matched");
                setTimeout(() => {
                  this.completeCurrentGame(meta.completionQuote);
                }, 500);
              }
            }, 320);
          } else {
            setTimeout(() => {
              c1.classList.remove("is-flipped");
              c2.classList.remove("is-flipped");
              window.soundManager.play("pop");
              flippedCards = [];
              lockBoard = false;
            }, 720);
          }
        }
      });

      grid.appendChild(card);
    });
  }

  // ==========================================================================
  // GAME 03 — FIND OUR LITTLE THINGS (HIDDEN OBJECT)
  // ==========================================================================
  renderGame3(gData, meta) {
    const foundIds = new Set();

    const wrapper = document.createElement("div");
    wrapper.className = "g3-wrapper";
    wrapper.innerHTML = `
      <p class="game-instruction">Chạm vào 5 món đồ nhỏ đang ẩn mình trong khung cảnh bên dưới:</p>
      <div class="hidden-scene" id="hidden-scene">
        <!-- Bức tranh căn phòng & khung cửa sổ Pastel Dreamscape -->
        <svg class="scene-bg-svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#A9DDF5"/>
              <stop offset="100%" stop-color="#FFF7E9"/>
            </linearGradient>
          </defs>
          <!-- Tường phòng màu kem pastel -->
          <rect width="600" height="400" fill="#FFF7E9"/>
          <rect y="285" width="600" height="115" fill="#F5E6D3"/>
          <!-- Khung cửa sổ lớn nhìn ra bầu trời mây -->
          <rect x="210" y="35" width="290" height="190" rx="18" fill="url(#skyG)" stroke="#ffffff" stroke-width="8"/>
          <line x1="355" y1="35" x2="355" y2="225" stroke="#ffffff" stroke-width="6"/>
          <line x1="210" y1="130" x2="500" y2="130" stroke="#ffffff" stroke-width="6"/>
          <!-- Đám mây và mặt trăng ngoài cửa sổ -->
          <circle cx="280" cy="85" r="22" fill="#FFE5A3" opacity="0.85"/>
          <ellipse cx="420" cy="170" rx="45" ry="18" fill="#ffffff" opacity="0.85"/>
          <ellipse cx="290" cy="185" rx="38" ry="15" fill="#ffffff" opacity="0.75"/>
          <!-- Kệ sách bên trái -->
          <rect x="35" y="75" width="135" height="220" rx="10" fill="#E8D7F1" stroke="#C9B9F3" stroke-width="4"/>
          <line x1="35" y1="145" x2="170" y2="145" stroke="#C9B9F3" stroke-width="4"/>
          <line x1="35" y1="215" x2="170" y2="215" stroke="#C9B9F3" stroke-width="4"/>
          <!-- Đồ trang trí phụ đánh lạc hướng -->
          <rect x="52" y="100" width="18" height="42" rx="3" fill="#FFBFC4"/>
          <rect x="74" y="95" width="20" height="47" rx="3" fill="#A9DDF5"/>
          <rect x="98" y="105" width="16" height="37" rx="3" fill="#FFE5A3"/>
          <!-- Chiếc bàn gỗ pastel ở giữa -->
          <rect x="165" y="255" width="290" height="22" rx="8" fill="#E2C2B9"/>
          <rect x="195" y="277" width="16" height="88" rx="5" fill="#D4B2A7"/>
          <rect x="405" y="277" width="16" height="88" rx="5" fill="#D4B2A7"/>
          <!-- Thảm tròn dưới sàn -->
          <ellipse cx="310" cy="360" rx="170" ry="26" fill="#FFBFC4" opacity="0.55"/>
        </svg>

        <!-- Các vật thể trang trí phụ (Decoys) -->
        <span class="scene-decoy" style="left: 11%; top: 44%;">📚</span>
        <span class="scene-decoy" style="left: 24%; top: 20%;">☁️</span>
        <span class="scene-decoy" style="left: 63%; top: 58%;">☕</span>
        <span class="scene-decoy" style="left: 88%; top: 75%;">🧸</span>
        <span class="scene-decoy" style="left: 42%; top: 82%;">🧶</span>
        <span class="scene-decoy" style="left: 14%; top: 80%;">🪴</span>

        <!-- Khung hiển thị ghi chú nhỏ khi tìm thấy vật thể -->
        <div class="hidden-toast hidden" id="hidden-toast"></div>
      </div>

      <div class="hidden-checklist" id="hidden-checklist"></div>
    `;
    this.stage.appendChild(wrapper);

    const scene = wrapper.querySelector("#hidden-scene");
    const toast = wrapper.querySelector("#hidden-toast");
    const checklist = wrapper.querySelector("#hidden-checklist");

    gData.items.forEach((item) => {
      // Tag trong danh sách cần tìm
      const tag = document.createElement("div");
      tag.className = "check-tag";
      tag.id = `check-${item.id}`;
      tag.innerHTML = `<span class="check-icon">${item.icon}</span> <span>${item.name}</span>`;
      checklist.appendChild(tag);

      // Nút vật thể trong bức tranh
      const objBtn = document.createElement("button");
      objBtn.type = "button";
      objBtn.className = "hidden-object-btn";
      objBtn.style.left = `${item.x}%`;
      objBtn.style.top = `${item.y}%`;
      objBtn.setAttribute("aria-label", item.name);
      objBtn.innerHTML = `<span>${item.icon}</span>`;

      objBtn.addEventListener("click", (e) => {
        if (foundIds.has(item.id)) return;
        foundIds.add(item.id);

        objBtn.classList.add("is-found");
        tag.classList.add("is-found");
        window.soundManager.play("sparkle");

        if (window.particleSystem) {
          const rect = objBtn.getBoundingClientRect();
          window.particleSystem.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18, "sparkle");
        }

        toast.textContent = `${item.icon} ${item.name}: "${item.note}"`;
        toast.classList.remove("hidden");

        if (foundIds.size === gData.items.length) {
          scene.classList.add("scene-complete");
          setTimeout(() => {
            this.completeCurrentGame(meta.completionQuote);
          }, 650);
        }
      });

      scene.appendChild(objBtn);
    });
  }

  // ==========================================================================
  // GAME 04 — OUR TIMELINE (SẮP XẾP CỘT MỐC ĐOÀN TÀU KỶ NIỆM)
  // ==========================================================================
  renderGame4(gData, meta) {
    const events = gData.events;
    let currentOrder = [...events];
    do {
      currentOrder.sort(() => Math.random() - 0.5);
    } while (currentOrder.every((ev, idx) => ev.order === idx + 1));

    let selectedIdx = null;
    let isCompleted = false;

    const wrapper = document.createElement("div");
    wrapper.className = "g4-wrapper";
    wrapper.innerHTML = `
      <p class="game-instruction">Chạm vào 2 thẻ sự kiện để đổi vị trí sao cho đúng thứ tự thời gian từ Ga 01 đến Ga 04:</p>
      <div class="train-track-box" id="train-track-box">
        <div class="steam-train" id="steam-train">🚂💨</div>
        <div class="track-stations" id="track-stations">
          ${events.map((ev, i) => `
            <div class="station-node" data-idx="${i}">
              <span class="station-dot"></span>
              <span class="station-label">Ga 0${i + 1}</span>
            </div>
          `).join("")}
        </div>
        <div class="track-line"><div class="track-line-fill" id="track-line-fill"></div></div>
      </div>
      <div class="timeline-cards" id="timeline-cards"></div>
    `;
    this.stage.appendChild(wrapper);

    const cardsContainer = wrapper.querySelector("#timeline-cards");
    const trackBox = wrapper.querySelector("#train-track-box");
    const trackFill = wrapper.querySelector("#track-line-fill");
    const stationNodes = wrapper.querySelectorAll(".station-node");

    const renderList = () => {
      cardsContainer.innerHTML = "";
      let correctCount = 0;

      currentOrder.forEach((item, idx) => {
        const isCorrectPos = item.order === idx + 1;
        if (isCorrectPos) correctCount++;

        if (stationNodes[idx]) {
          stationNodes[idx].classList.toggle("is-lit", isCorrectPos);
        }

        const card = document.createElement("button");
        card.type = "button";
        card.className = `timeline-sort-card ${isCorrectPos ? "is-correct" : ""} ${selectedIdx === idx ? "is-selected" : ""}`;
        card.innerHTML = `
          <div class="ts-slot-num">Vị trí #0${idx + 1}</div>
          <div class="ts-main">
            <span class="ts-icon">${item.icon}</span>
            <div class="ts-text">
              <strong>${item.title}</strong>
              <p>${item.desc}</p>
            </div>
          </div>
          <div class="ts-status">${isCorrectPos ? "✓ Đúng ga" : "⇅ Đổi chỗ"}</div>
        `;

        card.addEventListener("click", () => {
          if (isCompleted) return;
          window.soundManager.play("click");

          if (selectedIdx === null) {
            selectedIdx = idx;
            renderList();
          } else if (selectedIdx === idx) {
            selectedIdx = null;
            renderList();
          } else {
            const tmp = currentOrder[selectedIdx];
            currentOrder[selectedIdx] = currentOrder[idx];
            currentOrder[idx] = tmp;
            selectedIdx = null;
            window.soundManager.play("pop");
            renderList();
          }
        });

        cardsContainer.appendChild(card);
      });

      trackFill.style.width = `${(correctCount / events.length) * 100}%`;

      if (correctCount === events.length && !isCompleted) {
        isCompleted = true;
        trackBox.classList.add("train-running");
        window.soundManager.play("sparkle");
        setTimeout(() => {
          this.completeCurrentGame(meta.completionQuote);
        }, 1200);
      }
    };

    renderList();
  }

  // ==========================================================================
  // GAME 05 — A LETTER FOR TOMORROW (LÁ THƯ NGÀY MAI & MÁY BAY GIẤY)
  // ==========================================================================
  renderGame5(gData, meta) {
    const selections = {};

    const wrapper = document.createElement("div");
    wrapper.className = "g5-wrapper";
    wrapper.innerHTML = `
      <p class="game-instruction">Chọn một mảnh ghép từ ngữ cho mỗi câu để hoàn thiện bức thư gửi ngày mai:</p>
      <div class="tomorrow-letter-card" id="tomorrow-letter-card">
        <div class="letter-paper-content" id="letter-paper-content">
          <p class="letter-salutation">${gData.greeting}</p>
          <div id="letter-prompts-area"></div>
          <p class="letter-signoff">${gData.signOff}</p>
        </div>
        <div class="paper-plane-stage hidden" id="paper-plane-stage">
          <div class="flying-plane">✈️</div>
          <div class="plane-stars">
            <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
          </div>
          <p class="plane-caption">Lá thư đã hóa thành máy bay giấy bay vào bầu trời...</p>
        </div>
      </div>
      <div class="g5-actions">
        <button type="button" class="btn-primary" id="btn-send-letter" disabled>
          CHỌN ĐỦ 3 CÂU ĐỂ GỬI THƯ ✈️
        </button>
      </div>
    `;
    this.stage.appendChild(wrapper);

    const promptsArea = wrapper.querySelector("#letter-prompts-area");
    const sendBtn = wrapper.querySelector("#btn-send-letter");
    const paperContent = wrapper.querySelector("#letter-paper-content");
    const planeStage = wrapper.querySelector("#paper-plane-stage");

    gData.prompts.forEach((p) => {
      const block = document.createElement("div");
      block.className = "letter-prompt-block";
      block.innerHTML = `
        <p class="prompt-prefix">${p.prefix} <span class="prompt-blank" id="blank-${p.id}">...</span>.</p>
        <div class="prompt-chips">
          ${p.options.map((opt) => `
            <button type="button" class="word-chip" data-opt="${opt}">${opt}</button>
          `).join("")}
        </div>
      `;

      const blankEl = block.querySelector(`#blank-${p.id}`);
      const chips = block.querySelectorAll(".word-chip");

      chips.forEach((chip) => {
        chip.addEventListener("click", () => {
          window.soundManager.play("click");
          chips.forEach((c) => c.classList.remove("is-active"));
          chip.classList.add("is-active");

          selections[p.id] = chip.dataset.opt;
          blankEl.textContent = chip.dataset.opt;
          blankEl.classList.add("is-filled");

          const ready = Object.keys(selections).length === gData.prompts.length;
          sendBtn.disabled = !ready;
          if (ready) {
            sendBtn.textContent = "GẤP THƯ & THẢ MÁY BAY GIẤY ✈️";
          }
        });
      });

      promptsArea.appendChild(block);
    });

    sendBtn.addEventListener("click", () => {
      sendBtn.disabled = true;
      window.soundManager.play("paper");
      paperContent.classList.add("is-folding");

      setTimeout(() => {
        paperContent.classList.add("hidden");
        planeStage.classList.remove("hidden");
        window.soundManager.play("sparkle");
      }, 550);

      setTimeout(() => {
        this.completeCurrentGame(meta.completionQuote, true);
      }, 1500);
    });
  }
}

window.MinigamesController = MinigamesController;
