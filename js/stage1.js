// Stage 1: Gift Catching (6 Levels, Timer, Faster Drops, Compact Stockings, x2=15s / x3=10s)

import {
  LEVEL_DEFS,
  LEVEL_TARGETS,
  LEVEL_TIMERS,
  CATEGORY_META,
  CANDY_VARIANTS,
  ORNAMENT_VARIANTS,
  TOY_VARIANTS,
  MINI_CHAR_VARIANTS,
  GIFT_BOX_COLORS,
  PRIZE_META,
  SANTA_DECOR_VARIANTS,
  DEFAULT_SLEIGH_CONFIG,
} from './catalog.js';
import {
  drawStage1Item,
  drawStockingPair,
  drawCustomSleighSet,
  drawReindeer,
  drawSnowflake,
  drawPrize,
} from './sprites.js';
import { audio } from './audio.js';

const W = 450;
const H = 800;
const STOCKING_WIDTHS = {
  1: 64,
  2: 100,
  3: 128,
};
const POWERUP_DURATIONS = {
  2: 15,
  3: 10,
};

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export class Stage1Game {
  constructor(canvas, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cb = callbacks; // { onComplete(score), onMenu(), onCollectionChange, onToast }
    this.running = false;
    this.paused = false;
    this.rafId = null;
    this.lastTime = 0;
    this.time = 0;

    this.mode = 'fast';
    this.levelIdx = 0;
    this.score = 0;
    this.counts = {};
    this.target = LEVEL_TARGETS.fast;
    this.levelTimeLeft = LEVEL_TIMERS.fast;

    // Player stocking pair
    this.stockingX = W / 2;
    this.targetX = W / 2;
    this.stockingY = H - 78;
    this.powerMult = 1;
    this.powerTimer = 0;
    this.powerMaxDuration = 15;

    // Entities
    this.snowflakes = [];
    this.caravans = [];
    this.gifts = [];
    this.popups = [];
    this.particles = [];
    this.confetti = [];
    this.keys = { left: false, right: false };
    this.dragging = false;
    this.revealTimeout = null;
    this.levelAdvanceTimeout = null;

    // UI elements
    this.elLevel = document.getElementById('s1-level-text');
    this.elTimer = document.getElementById('s1-timer');
    this.elTimerPill = document.getElementById('s1-timer-pill');
    this.elScore = document.getElementById('s1-score');
    this.elProgress = document.getElementById('s1-progress-strip');
    this.elPowerBar = document.getElementById('s1-powerup-bar');
    this.elPowerLabel = document.getElementById('s1-powerup-label');
    this.elPowerFill = document.getElementById('s1-powerup-fill');
    this.elPowerTimer = document.getElementById('s1-powerup-timer');
    this.elBoxReveal = document.getElementById('s1-box-reveal');
    this.elRevealTitle = document.getElementById('reveal-box-title');
    this.elRevealName = document.getElementById('reveal-item-name');
    this.elRevealBonus = document.getElementById('reveal-bonus');
    this.elRevealCanvas = document.getElementById('reveal-item-canvas');
    this.elLevelBanner = document.getElementById('s1-levelup-banner');
    this.elLvEmoji = document.getElementById('levelup-emoji');
    this.elLvTitle = document.getElementById('levelup-title');
    this.elLvDesc = document.getElementById('levelup-desc');
    this.elLvActions = document.getElementById('levelup-actions');

    this.initScenery();
    this.bindEvents();
  }

  getStockingWidth() {
    return STOCKING_WIDTHS[this.powerMult] || STOCKING_WIDTHS[1];
  }

  initScenery() {
    this.snowflakes = Array.from({ length: 48 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1.5 + Math.random() * 3,
      speed: 24 + Math.random() * 52,
      drift: Math.random() * 20 - 10,
      alpha: 0.45 + Math.random() * 0.5,
    }));
    this.caravans = [
      { x: -160, y: 158, speed: 78, scale: 0.58, dropTimer: 0.4 },
      { x: 140, y: 235, speed: 64, scale: 0.50, dropTimer: 0.7 },
      { x: -420, y: 310, speed: 72, scale: 0.54, dropTimer: 0.9 },
    ];
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = W * dpr;
    this.canvas.height = H * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start(mode = 'fast') {
    this.mode = mode;
    this.target = LEVEL_TARGETS[mode] || 15;
    this.levelIdx = 0;
    this.score = 0;
    this.startLevelState();
    this.resize();
    this.updateHUD();
    this.running = true;
    this.lastTime = performance.now();
    cancelAnimationFrame(this.rafId);
    this.loop(this.lastTime);
  }

  startLevelState() {
    this.resetLevelCounts();
    this.levelTimeLeft = LEVEL_TIMERS[this.mode] || 120;
    this.gifts = [];
    this.popups = [];
    this.particles = [];
    this.confetti = [];
    this.powerMult = 1;
    this.powerTimer = 0;
    this.stockingX = W / 2;
    this.targetX = W / 2;
    this.paused = false;
    this.elLevelBanner.classList.add('hidden');
    this.elBoxReveal.classList.add('hidden');
    if (this.levelAdvanceTimeout) {
      clearTimeout(this.levelAdvanceTimeout);
      this.levelAdvanceTimeout = null;
    }
  }

  retryLevel() {
    this.startLevelState();
    this.updateHUD();
    this.lastTime = performance.now();
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
    if (this.revealTimeout) clearTimeout(this.revealTimeout);
    if (this.levelAdvanceTimeout) clearTimeout(this.levelAdvanceTimeout);
  }

  resetLevelCounts() {
    this.counts = {};
    const cats = LEVEL_DEFS[this.levelIdx].categories;
    cats.forEach(c => { this.counts[c] = 0; });
  }

  spawnConfettiBurst(count = 75) {
    const palette = ['#ffd54f', '#ef5350', '#66bb6a', '#42a5f5', '#ff80ab', '#ffffff'];
    for (let i = 0; i < count; i++) {
      this.confetti.push({
        x: W / 2 + (Math.random() - 0.5) * 140,
        y: H * 0.42 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 280,
        vy: -140 - Math.random() * 220,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 10,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1.6 + Math.random() * 1.1,
        maxLife: 2.7,
      });
    }
  }

  skipToNextLevel() {
    if (this.levelIdx < LEVEL_DEFS.length - 1) {
      this.advanceToNextLevel();
    } else {
      this.finishStage1();
    }
  }

  advanceToNextLevel() {
    this.paused = true;
    const clearedLevel = LEVEL_DEFS[this.levelIdx].level;
    this.spawnConfettiBurst(80);
    audio.playLevelUp();

    this.levelIdx++;
    const nextDef = LEVEL_DEFS[this.levelIdx];
    this.elLvEmoji.textContent = '🎉';
    this.elLvTitle.textContent = `LEVEL ${clearedLevel} CLEAR!`;
    this.elLvDesc.textContent = `Next: LV ${nextDef.level} — ${nextDef.unlockText}`;
    this.elLvActions.innerHTML = `<button id="btn-levelup-ok" class="btn-primary">Next Level →</button>`;
    this.elLevelBanner.classList.remove('hidden');

    const goNext = () => {
      if (this.levelAdvanceTimeout) {
        clearTimeout(this.levelAdvanceTimeout);
        this.levelAdvanceTimeout = null;
      }
      this.startLevelState();
      this.updateHUD();
      this.lastTime = performance.now();
    };
    document.getElementById('btn-levelup-ok').onclick = goNext;
    this.levelAdvanceTimeout = setTimeout(goNext, 2600);
  }

  finishStage1() {
    this.paused = true;
    this.spawnConfettiBurst(110);
    audio.playFinaleFanfare();
    this.elLvEmoji.textContent = '🏆';
    this.elLvTitle.textContent = 'ALL LEVELS CLEAR!';
    this.elLvDesc.textContent = `Score: ${this.score} ★`;
    this.elLvActions.innerHTML = `<button id="btn-levelup-ok" class="btn-primary">Decorate Card ✨</button>`;
    this.elLevelBanner.classList.remove('hidden');
    document.getElementById('btn-levelup-ok').onclick = () => {
      this.elLevelBanner.classList.add('hidden');
      this.stop();
      this.cb.onComplete(this.score);
    };
  }

  showFailBanner() {
    this.paused = true;
    audio.playFail();
    const def = LEVEL_DEFS[this.levelIdx];
    const summary = def.categories
      .map(c => `${CATEGORY_META[c].icon} ${Math.min(this.counts[c] || 0, this.target)}/${this.target}`)
      .join('  ');
    this.elLvEmoji.textContent = '⏰';
    this.elLvTitle.textContent = "TIME'S UP!";
    this.elLvDesc.textContent = summary;
    this.elLvActions.innerHTML = `
      <button id="btn-retry-lv" class="btn-primary">↻ Retry Level</button>
      <button id="btn-fail-menu" class="btn-secondary">Menu</button>
    `;
    this.elLevelBanner.classList.remove('hidden');
    document.getElementById('btn-retry-lv').onclick = () => this.retryLevel();
    document.getElementById('btn-fail-menu').onclick = () => {
      this.elLevelBanner.classList.add('hidden');
      this.stop();
      this.cb.onMenu();
    };
  }

  getClientXToLogical(clientX) {
    const rect = this.canvas.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * W;
  }

  bindEvents() {
    const startDrag = (clientX) => {
      this.dragging = true;
      this.targetX = this.getClientXToLogical(clientX);
    };
    const moveDrag = (clientX) => {
      if (!this.dragging) return;
      this.targetX = this.getClientXToLogical(clientX);
    };
    const endDrag = () => { this.dragging = false; };

    this.canvas.addEventListener('pointerdown', (e) => {
      audio.ensureCtx();
      startDrag(e.clientX);
    });
    window.addEventListener('pointermove', (e) => moveDrag(e.clientX));
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    window.addEventListener('keydown', (e) => {
      if (!this.running) return;
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') this.keys.left = true;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') this.keys.right = true;
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') this.keys.left = false;
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') this.keys.right = false;
    });
  }

  pickRandomGift(spawnX, spawnY) {
    // 7% chance for x2 / x3 power-up
    const r = Math.random();
    if (r < 0.07) {
      const mult = r < 0.025 ? 3 : 2;
      return {
        x: spawnX, y: spawnY,
        vy: 165 + Math.random() * 65,
        swayAmp: 14, swaySpeed: 2.6, phase: Math.random() * 6,
        rot: 0, vrot: 0,
        category: 'powerup', mult,
      };
    }

    const cats = LEVEL_DEFS[this.levelIdx].categories;
    const unfinished = cats.filter(c => (this.counts[c] || 0) < this.target);
    const poolCats = (unfinished.length > 0 && Math.random() < 0.74) ? unfinished : cats;
    const category = poolCats[Math.floor(Math.random() * poolCats.length)];

    let variant;
    if (category === 'candy') variant = CANDY_VARIANTS[Math.floor(Math.random() * CANDY_VARIANTS.length)];
    else if (category === 'ornament') variant = ORNAMENT_VARIANTS[Math.floor(Math.random() * ORNAMENT_VARIANTS.length)];
    else if (category === 'toy') variant = TOY_VARIANTS[Math.floor(Math.random() * TOY_VARIANTS.length)];
    else if (category === 'miniChar') variant = MINI_CHAR_VARIANTS[Math.floor(Math.random() * MINI_CHAR_VARIANTS.length)];
    else if (category === 'giftBox') variant = GIFT_BOX_COLORS[Math.floor(Math.random() * GIFT_BOX_COLORS.length)];
    else variant = SANTA_DECOR_VARIANTS[Math.floor(Math.random() * SANTA_DECOR_VARIANTS.length)];

    // Faster falling gifts scaled subtly by level for exciting pacing
    const levelBoost = this.levelIdx * 12;
    const speedBase = (this.mode === 'classic' ? 185 : 155) + levelBoost;
    return {
      x: spawnX, y: spawnY,
      vy: speedBase + Math.random() * 115,
      swayAmp: 10 + Math.random() * 18,
      swaySpeed: 1.6 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      rot: (Math.random() - 0.5) * 0.45,
      vrot: (Math.random() - 0.5) * 1.6,
      category,
      variant,
    };
  }

  spawnSparkles(x, y, color = '#ffd54f', count = 12) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 110;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 35,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
        r: 2.5 + Math.random() * 3,
        color,
      });
    }
  }

  revealGiftBox(boxVariant) {
    const prizeId = boxVariant.prizes[Math.floor(Math.random() * boxVariant.prizes.length)];
    const prize = PRIZE_META[prizeId];
    this.score += prize.bonus;
    audio.playGiftReveal();
    this.cb.onCollectionChange(prizeId);

    this.elRevealTitle.textContent = `${prize.box}!`;
    this.elRevealName.textContent = prize.name;
    this.elRevealBonus.textContent = `+${prize.bonus} pts`;
    const rctx = this.elRevealCanvas.getContext('2d');
    rctx.clearRect(0, 0, 180, 180);
    rctx.save();
    rctx.translate(90, 92);
    rctx.scale(1.18, 1.18);
    drawPrize(rctx, prizeId);
    rctx.restore();
    this.elBoxReveal.classList.remove('hidden');

    if (this.revealTimeout) clearTimeout(this.revealTimeout);
    this.revealTimeout = setTimeout(() => {
      this.elBoxReveal.classList.add('hidden');
    }, 1200);
  }

  updateConfetti(dt) {
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.vy += 320 * dt;
      c.rot += c.vrot * dt;
      c.life -= dt;
      if (c.life <= 0) this.confetti.splice(i, 1);
    }
  }

  update(dt) {
    this.time += dt;

    // Level countdown timer
    this.levelTimeLeft -= dt;
    if (this.levelTimeLeft <= 0) {
      this.levelTimeLeft = 0;
      const allDone = this.isLevelComplete();
      this.updateHUD();
      if (allDone) {
        if (this.levelIdx < LEVEL_DEFS.length - 1) this.advanceToNextLevel();
        else this.finishStage1();
      } else {
        this.showFailBanner();
      }
      return;
    }

    // Keyboard movement
    const moveSpd = 410;
    if (this.keys.left) this.targetX -= moveSpd * dt;
    if (this.keys.right) this.targetX += moveSpd * dt;

    const currentW = this.getStockingWidth();
    const minX = Math.min(W / 2, currentW * 0.44);
    const maxX = Math.max(W / 2, W - currentW * 0.44);
    this.targetX = Math.max(minX, Math.min(maxX, this.targetX));
    this.stockingX += (this.targetX - this.stockingX) * Math.min(1, dt * 16);

    // Power-up timer (15s for x2, 10s for x3)
    if (this.powerTimer > 0) {
      this.powerTimer -= dt;
      if (this.powerTimer <= 0) {
        this.powerTimer = 0;
        this.powerMult = 1;
        this.cb.onToast('Power-up ended!');
      }
    }

    // Snowflakes
    this.snowflakes.forEach(s => {
      s.y += s.speed * dt;
      s.x += (s.drift + Math.sin(this.time + s.y * 0.02) * 14) * dt;
      if (s.y > H + 8) { s.y = -8; s.x = Math.random() * W; }
      if (s.x < -10) s.x = W + 10;
      if (s.x > W + 10) s.x = -10;
    });

    // Sleigh caravans flying left -> right and dropping gifts
    const dropInterval = this.mode === 'classic' ? 0.24 : 0.48;
    this.caravans.forEach(c => {
      c.x += c.speed * dt;
      if (c.x > W + 210) {
        c.x = -210 - Math.random() * 120;
      }
      c.dropTimer -= dt;
      if (c.dropTimer <= 0 && c.x > 26 && c.x < W - 26) {
        c.dropTimer = dropInterval * (0.65 + Math.random() * 0.75);
        this.gifts.push(this.pickRandomGift(c.x - 16, c.y + 18));
      }
    });

    // Catch zone scaled tightly to compact stockings
    const catchHalfW = currentW * 0.5;
    const catchTop = this.stockingY - 18;
    const catchBot = this.stockingY + 22;

    for (let i = this.gifts.length - 1; i >= 0; i--) {
      const g = this.gifts[i];
      g.y += g.vy * dt;
      g.phase += g.swaySpeed * dt;
      g.x += Math.sin(g.phase) * g.swayAmp * dt;
      g.rot += g.vrot * dt;

      if (
        g.y >= catchTop && g.y <= catchBot &&
        Math.abs(g.x - this.stockingX) <= catchHalfW
      ) {
        if (g.category === 'powerup') {
          const dur = POWERUP_DURATIONS[g.mult] || 15;
          this.powerMult = g.mult;
          this.powerMaxDuration = dur;
          this.powerTimer = dur;
          audio.playPowerUp();
          this.spawnSparkles(g.x, g.y, g.mult === 3 ? '#ff4081' : '#ffd54f', 18);
          this.popups.push({ x: g.x, y: g.y - 14, text: `x${g.mult} (${dur}s)`, color: '#ffeb3b', life: 1.0 });
        } else {
          this.counts[g.category] = (this.counts[g.category] || 0) + 1;
          const pts = g.category === 'giftBox' ? 50 : g.category === 'santaDecor' ? 35 : 15;
          this.score += pts;
          this.spawnSparkles(g.x, g.y, '#ffffff', 10);
          this.popups.push({ x: g.x, y: g.y - 10, text: `+${pts}`, color: '#fff', life: 0.65 });

          if (g.category === 'giftBox') {
            this.revealGiftBox(g.variant);
          } else {
            audio.playCatch();
          }
          if (this.isLevelComplete()) {
            this.gifts.splice(i, 1);
            this.updateHUD();
            if (this.levelIdx < LEVEL_DEFS.length - 1) this.advanceToNextLevel();
            else this.finishStage1();
            return;
          }
        }
        this.gifts.splice(i, 1);
        this.updateHUD();
        continue;
      }

      if (g.y > H + 40) {
        this.gifts.splice(i, 1);
      }
    }

    // Popups & particles
    for (let i = this.popups.length - 1; i >= 0; i--) {
      this.popups[i].y -= 42 * dt;
      this.popups[i].life -= dt;
      if (this.popups[i].life <= 0) this.popups.splice(i, 1);
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 180 * dt;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    this.updateHUD();
  }

  isLevelComplete() {
    const def = LEVEL_DEFS[this.levelIdx];
    return def.categories.every(c => (this.counts[c] || 0) >= this.target);
  }

  updateHUD() {
    const def = LEVEL_DEFS[this.levelIdx];
    this.elLevel.textContent = `LV ${def.level}/6`;
    this.elScore.textContent = this.score;
    if (this.elTimer) {
      this.elTimer.textContent = formatTime(this.levelTimeLeft);
    }
    if (this.elTimerPill) {
      this.elTimerPill.classList.toggle('urgent', this.levelTimeLeft <= 20);
    }

    this.elProgress.innerHTML = def.categories.map(cat => {
      const meta = CATEGORY_META[cat];
      const val = Math.min(this.counts[cat] || 0, this.target);
      const done = val >= this.target ? 'done' : '';
      return `<div class="prog-pill ${done}">${meta.icon} ${val}/${this.target}</div>`;
    }).join('');

    if (this.powerTimer > 0) {
      this.elPowerBar.classList.remove('hidden');
      this.elPowerLabel.textContent = `🧦 x${this.powerMult}`;
      this.elPowerFill.style.width = `${(this.powerTimer / this.powerMaxDuration) * 100}%`;
      this.elPowerTimer.textContent = `${Math.ceil(this.powerTimer)}s`;
    } else {
      this.elPowerBar.classList.add('hidden');
    }
  }

  drawBackground(ctx) {
    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.56);
    sky.addColorStop(0, '#5faef5');
    sky.addColorStop(0.55, '#8ec9fb');
    sky.addColorStop(1, '#e1f5fe');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H * 0.62);

    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    [[75, 110, 46], [115, 115, 34], [340, 145, 42], [380, 150, 32]].forEach(([cx, cy, r]) => {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    });

    ctx.fillStyle = '#e8f4fc';
    ctx.beginPath();
    ctx.moveTo(0, H * 0.56);
    ctx.quadraticCurveTo(W * 0.25, H * 0.49, W * 0.55, H * 0.55);
    ctx.quadraticCurveTo(W * 0.82, H * 0.60, W, H * 0.52);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

    const drawBgPine = (px, py, s) => {
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(s, s);
      ctx.fillStyle = '#6d4c41'; ctx.fillRect(-5, 16, 10, 18);
      ctx.fillStyle = '#2e7d32';
      ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(-26, -8); ctx.lineTo(26, -8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1b5e20';
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(-34, 20); ctx.lineTo(34, 20); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(-12, -30); ctx.lineTo(12, -30); ctx.closePath(); ctx.fill();
      ctx.restore();
    };
    drawBgPine(52, H * 0.58, 1.05);
    drawBgPine(122, H * 0.60, 0.8);
    drawBgPine(335, H * 0.59, 0.88);
    drawBgPine(402, H * 0.57, 1.12);

    const ground = ctx.createLinearGradient(0, H * 0.62, 0, H);
    ground.addColorStop(0, '#f4faff');
    ground.addColorStop(1, '#cfe4f5');
    ctx.fillStyle = ground;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.64);
    ctx.quadraticCurveTo(W * 0.5, H * 0.60, W, H * 0.65);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

    // Cute background snowman (left)
    ctx.save();
    ctx.translate(76, H * 0.72);
    ctx.scale(0.85, 0.85);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#b9cedf'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 26, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -8, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d32f2f'; ctx.fillRect(-18, 6, 36, 7); ctx.fillRect(6, 9, 8, 18);
    ctx.fillStyle = '#263238'; ctx.fillRect(-14, -38, 28, 16); ctx.fillRect(-20, -24, 40, 5);
    ctx.beginPath(); ctx.arc(-6, -11, 2.2, 0, Math.PI * 2); ctx.arc(6, -11, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fb8c00'; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(14, -4); ctx.lineTo(0, -1); ctx.closePath(); ctx.fill();
    ctx.restore();

    // Cute background reindeer (right)
    drawReindeer(ctx, 372, H * 0.73, 1.0, '#8d6e63', 'classic', 'sparkle', this.time * 2, false);
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, W, H);
    this.drawBackground(ctx);

    this.snowflakes.forEach(s => {
      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      if (s.r > 3.6) {
        ctx.translate(s.x, s.y);
        drawSnowflake(ctx, s.r * 2.1, 'rgba(255,255,255,0.85)');
      }
      ctx.restore();
    });

    this.caravans.forEach(c => {
      drawCustomSleighSet(ctx, c.x, c.y, c.scale, DEFAULT_SLEIGH_CONFIG, this.time * 6);
    });

    this.gifts.forEach(g => {
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.rot);
      drawStage1Item(ctx, g);
      ctx.restore();
    });

    drawStockingPair(
      ctx,
      this.stockingX,
      this.stockingY,
      this.getStockingWidth(),
      this.powerMult,
      this.time * 6
    );

    this.particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });

    this.popups.forEach(p => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.font = '800 16px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(0,0,0,0.45)';
      ctx.lineWidth = 3;
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    });

    // Celebration confetti overlay
    this.confetti.forEach(c => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, c.life / c.maxLife));
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    });
  }

  loop(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    if (!this.paused) {
      this.update(dt);
    } else if (this.confetti.length > 0) {
      this.updateConfetti(dt);
    }
    this.render();
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }
}
