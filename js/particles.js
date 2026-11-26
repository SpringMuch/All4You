/**
 * ============================================================================
 * A LITTLE WORLD OF US — CANVAS 2D PARTICLE ENGINE (js/particles.js)
 * ============================================================================
 * Xử lý cánh hoa bay, hạt sáng, ngôi sao lơ lửng và pháo giấy Confetti.
 * Tối ưu hiệu năng cho thiết bị di động & hỗ trợ prefers-reduced-motion.
 * ============================================================================
 */

class ParticleSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    this.ambient = [];
    this.effects = [];
    this.colors = ["#A9DDF5", "#FFE5A3", "#FFBFC4", "#C9B9F3", "#FFF7E9", "#FFFFFF"];
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.initAmbient();
    this.animate();
  }

  resize() {
    if (!this.canvas) return;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  initAmbient() {
    const count = this.reducedMotion ? 8 : (this.width < 600 ? 18 : 28);
    this.ambient = [];
    for (let i = 0; i < count; i++) {
      this.ambient.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: Math.random() * 4 + 2.5,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -Math.random() * 0.35 - 0.12,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.015,
        type: i % 3 === 0 ? "petal" : (i % 3 === 1 ? "star" : "orb"),
        color: this.colors[i % this.colors.length],
        alpha: Math.random() * 0.45 + 0.25
      });
    }
  }

  burst(x, y, count = 24, mode = "sparkle") {
    if (!this.canvas || this.reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = Math.random() * 4.5 + 1.8;
      this.effects.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (mode === "confetti" ? 2.5 : 0.8),
        gravity: mode === "confetti" ? 0.09 : 0.04,
        r: mode === "confetti" ? Math.random() * 5 + 4 : Math.random() * 4 + 2.5,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.14,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        alpha: 1,
        decay: mode === "confetti" ? 0.008 : 0.018,
        type: mode === "confetti" ? "confetti" : (i % 2 === 0 ? "petal" : "star")
      });
    }
  }

  confettiShower() {
    if (!this.canvas || this.reducedMotion) return;
    const bursts = [0.2, 0.5, 0.8];
    bursts.forEach((ratio, idx) => {
      setTimeout(() => {
        this.burst(this.width * ratio, this.height * 0.28, 32, "confetti");
      }, idx * 260);
    });
  }

  drawStar(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 1.4);
      const a2 = a + Math.PI / 4;
      ctx.lineTo(x + Math.cos(a2) * r * 0.45, y + Math.sin(a2) * r * 0.45);
    }
    ctx.closePath();
    ctx.fill();
  }

  drawPetal(ctx, x, y, r, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.35, r * 0.75, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  animate() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Vẽ hạt môi trường (cánh hoa, ngôi sao nhỏ, đốm sáng)
    for (let p of this.ambient) {
      if (!this.reducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.vAngle;

        if (p.y < -15) p.y = this.height + 15;
        if (p.x < -15) p.x = this.width + 15;
        if (p.x > this.width + 15) p.x = -15;
      }

      this.ctx.save();
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fillStyle = p.color;

      if (p.type === "petal") {
        this.drawPetal(this.ctx, p.x, p.y, p.r, p.angle);
      } else if (p.type === "star") {
        this.drawStar(this.ctx, p.x, p.y, p.r);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    }

    // Vẽ hiệu ứng tương tác / pháo giấy
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.x += e.vx;
      e.y += e.vy;
      e.vy += e.gravity;
      e.angle += e.vAngle;
      e.alpha -= e.decay;

      if (e.alpha <= 0) {
        this.effects.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, e.alpha);
      this.ctx.fillStyle = e.color;

      if (e.type === "confetti") {
        this.ctx.translate(e.x, e.y);
        this.ctx.rotate(e.angle);
        this.ctx.fillRect(-e.r, -e.r * 0.5, e.r * 2, e.r);
      } else if (e.type === "petal") {
        this.drawPetal(this.ctx, e.x, e.y, e.r, e.angle);
      } else {
        this.drawStar(this.ctx, e.x, e.y, e.r);
      }
      this.ctx.restore();
    }

    requestAnimationFrame(() => this.animate());
  }
}

window.initParticles = () => {
  window.particleSystem = new ParticleSystem("dream-canvas");
};
