// Main App Controller for GameNoel

import { audio } from './audio.js';
import { PRIZE_META, DEFAULT_SLEIGH_CONFIG } from './catalog.js';
import { drawCustomSleighSet, drawPrize, drawSnowflake } from './sprites.js';
import { Stage1Game } from './stage1.js';
import { Stage2Decorator } from './stage2.js';

const GALLERY_KEY = 'gamenoel_gallery_v1';
const COLLECTION_KEY = 'gamenoel_collection_v1';
const SCORE_KEY = 'gamenoel_last_score_v1';

class GameNoelApp {
  constructor() {
    this.mode = 'fast';
    this.gallery = this.loadJSON(GALLERY_KEY, []);
    this.collection = this.loadJSON(COLLECTION_KEY, { robot: 0, ipad: 0, iphone: 0, handheld: 0 });
    this.lastScore = Number(localStorage.getItem(SCORE_KEY) || 0);
    this.toastTimer = null;

    this.screens = {
      menu: document.getElementById('screen-menu'),
      stage1: document.getElementById('screen-stage1'),
      stage2: document.getElementById('screen-stage2'),
    };

    this.stage1 = new Stage1Game(document.getElementById('stage1-canvas'), {
      onComplete: (score) => {
        this.lastScore = score;
        try { localStorage.setItem(SCORE_KEY, String(score)); } catch {}
        this.showStage2(1, score);
      },
      onMenu: () => this.showMenu(),
      onCollectionChange: (prizeId) => {
        this.collection[prizeId] = (this.collection[prizeId] || 0) + 1;
        this.saveJSON(COLLECTION_KEY, this.collection);
        this.updateCounts();
      },
      onToast: (msg) => this.showToast(msg),
    });

    this.stage2 = new Stage2Decorator(document.getElementById('stage2-canvas'), {
      onSaveCard: (card) => {
        this.gallery.unshift(card);
        if (this.gallery.length > 24) this.gallery.pop();
        this.saveJSON(GALLERY_KEY, this.gallery);
        this.updateCounts();
      },
      onToast: (msg) => this.showToast(msg),
    });

    // Unlock audio smoothly on first interaction
    const unlockOnce = () => {
      audio.ensureCtx();
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce, { passive: true });

    this.initMenuBackground();
    this.bindUI();
    this.updateCounts();
    this.syncSoundButtons();
  }

  loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      this.showToast('Storage full — delete old cards first.');
    }
  }

  showScreen(name) {
    Object.entries(this.screens).forEach(([k, el]) => {
      el.classList.toggle('active', k === name);
    });
  }

  showMenu() {
    this.stage1.stop();
    this.stage2.stop();
    this.showScreen('menu');
    this.updateCounts();
  }

  showStage1() {
    audio.setMuted(false);
    audio.startMusic();
    audio.playChime();
    this.syncSoundButtons();
    this.stage2.stop();
    this.showScreen('stage1');
    this.stage1.start(this.mode);
  }

  showStage2(sceneNum = 1, score = this.lastScore) {
    audio.ensureCtx();
    audio.startMusic();
    this.syncSoundButtons();
    this.stage1.stop();
    this.showScreen('stage2');
    this.stage2.start(sceneNum, score);
  }

  updateCounts() {
    const totalBox = Object.values(this.collection).reduce((a, b) => a + b, 0);
    document.getElementById('menu-gallery-count').textContent = this.gallery.length;
    document.getElementById('menu-collection-count').textContent = totalBox;
    document.getElementById('s1-box-count').textContent = totalBox;
  }

  syncSoundButtons() {
    const pct = audio.getVolumePercent();
    const icon = audio.muted || pct === 0 ? '🔇' : '🔊';
    const menuBtn = document.getElementById('btn-toggle-sound-menu');
    if (menuBtn) menuBtn.textContent = `${icon} ${pct}%`;
    document.getElementById('btn-s1-sound').textContent = icon;
    document.getElementById('btn-s2-sound').textContent = icon;
    const muteBtn = document.getElementById('btn-vol-mute');
    if (muteBtn) muteBtn.textContent = icon;
    const slider = document.getElementById('vol-slider');
    if (slider) slider.value = String(pct);
    const pctLabel = document.getElementById('vol-percent');
    if (pctLabel) pctLabel.textContent = `${pct}%`;
  }

  toggleVolumePopover() {
    audio.ensureCtx();
    if (!audio.playing) {
      audio.startMusic();
      audio.playChime();
    }
    const pop = document.getElementById('modal-volume');
    pop.classList.toggle('hidden');
    this.syncSoundButtons();
  }

  openQuitModal() {
    const prevPaused = this.stage1.paused;
    this.stage1.paused = true;
    document.getElementById('modal-volume').classList.add('hidden');
    document.getElementById('modal-quit').classList.remove('hidden');
    document.getElementById('btn-quit-resume').onclick = () => {
      document.getElementById('modal-quit').classList.add('hidden');
      this.stage1.paused = prevPaused;
      this.stage1.lastTime = performance.now();
    };
  }

  showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.add('hidden'), 1800);
  }

  openGallery() {
    const modal = document.getElementById('modal-gallery');
    const list = document.getElementById('gallery-list');
    const empty = document.getElementById('gallery-empty');
    list.innerHTML = '';

    if (this.gallery.length === 0) {
      empty.classList.remove('hidden');
    } else {
      empty.classList.add('hidden');
      this.gallery.forEach(card => {
        const div = document.createElement('div');
        div.className = 'gallery-card';
        div.innerHTML = `
          <img src="${card.dataUrl}" alt="${card.title}" />
          <div class="gallery-card-meta">
            <div class="gallery-card-title">${card.title}</div>
            <div class="gallery-card-actions">
              <button class="btn-dl">Save PNG</button>
              <button class="btn-del">Delete</button>
            </div>
          </div>
        `;
        div.querySelector('.btn-dl').onclick = () => {
          const a = document.createElement('a');
          a.href = card.dataUrl;
          a.download = `${card.title.replace(/\s+/g, '_')}.png`;
          a.click();
        };
        div.querySelector('.btn-del').onclick = () => {
          this.gallery = this.gallery.filter(c => c.id !== card.id);
          this.saveJSON(GALLERY_KEY, this.gallery);
          this.updateCounts();
          this.openGallery();
        };
        list.appendChild(div);
      });
    }
    modal.classList.remove('hidden');
  }

  openCollection() {
    const modal = document.getElementById('modal-collection');
    const list = document.getElementById('collection-list');
    list.innerHTML = '';
    Object.values(PRIZE_META).forEach(p => {
      const card = document.createElement('div');
      card.className = 'coll-card';
      const cv = document.createElement('canvas');
      cv.width = 140; cv.height = 140;
      const ctx = cv.getContext('2d');
      ctx.translate(70, 74);
      ctx.scale(0.95, 0.95);
      drawPrize(ctx, p.id);
      card.appendChild(cv);
      card.insertAdjacentHTML('beforeend', `
        <div class="coll-name">${p.name}</div>
        <div class="coll-count">${p.box} • ×${this.collection[p.id] || 0}</div>
      `);
      list.appendChild(card);
    });
    modal.classList.remove('hidden');
  }

  bindUI() {
    const btnFast = document.getElementById('btn-mode-fast');
    const btnClassic = document.getElementById('btn-mode-classic');
    const setMode = (m) => {
      this.mode = m;
      btnFast.classList.toggle('active', m === 'fast');
      btnClassic.classList.toggle('active', m === 'classic');
      audio.playChime();
    };
    btnFast.onclick = () => setMode('fast');
    btnClassic.onclick = () => setMode('classic');

    // Menu buttons
    document.getElementById('btn-start-stage1').onclick = () => this.showStage1();
    document.getElementById('btn-start-stage2').onclick = () => this.showStage2(1, this.lastScore);
    document.getElementById('btn-open-gallery-menu').onclick = () => this.openGallery();
    document.getElementById('btn-open-collection-menu').onclick = () => this.openCollection();
    document.getElementById('btn-toggle-sound-menu').onclick = () => this.toggleVolumePopover();
    document.getElementById('btn-quit-menu').onclick = () => this.openQuitModal();

    // Volume popover controls
    document.getElementById('vol-slider').addEventListener('input', (e) => {
      audio.ensureCtx();
      if (!audio.playing) audio.startMusic();
      audio.setVolume(Number(e.target.value) / 100);
      this.syncSoundButtons();
    });
    document.getElementById('btn-vol-mute').onclick = () => {
      audio.ensureCtx();
      if (!audio.playing) audio.startMusic();
      const muted = audio.toggleMute();
      if (!muted && audio.volume === 0) audio.setVolume(0.5);
      if (!muted) audio.playChime();
      this.syncSoundButtons();
    };
    document.getElementById('btn-vol-close').onclick = () => {
      document.getElementById('modal-volume').classList.add('hidden');
    };

    // Quit modal buttons
    document.getElementById('btn-quit-menu-go').onclick = () => {
      document.getElementById('modal-quit').classList.add('hidden');
      audio.stopMusic();
      this.showMenu();
    };

    // Stage 1 controls
    document.getElementById('btn-s1-home').onclick = () => this.showMenu();
    document.getElementById('btn-s1-sound').onclick = () => this.toggleVolumePopover();
    document.getElementById('btn-s1-quit').onclick = () => this.openQuitModal();
    document.getElementById('btn-s1-collection').onclick = () => this.openCollection();
    document.getElementById('btn-s1-skip-lv').onclick = () => this.stage1.skipToNextLevel();

    // Stage 2 controls
    document.getElementById('btn-s2-home').onclick = () => this.showMenu();
    document.getElementById('btn-s2-sound').onclick = () => this.toggleVolumePopover();
    document.getElementById('btn-s2-save').onclick = () => this.stage2.saveCardToGallery();
    document.getElementById('btn-s2-gallery').onclick = () => this.openGallery();

    // Modals close
    document.getElementById('btn-close-gallery').onclick = () => {
      document.getElementById('modal-gallery').classList.add('hidden');
    };
    document.getElementById('btn-close-collection').onclick = () => {
      document.getElementById('modal-collection').classList.add('hidden');
    };
  }

  initMenuBackground() {
    const cv = document.getElementById('menu-bg-canvas');
    const ctx = cv.getContext('2d');
    const W = 450, H = 800;
    cv.width = W; cv.height = H;
    const flakes = Array.from({ length: 42 }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: 1.5 + Math.random() * 3.2, s: 20 + Math.random() * 40,
    }));
    let sleighX = -140;
    let t = 0;

    const frame = () => {
      t += 0.016;
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#0f3460');
      g.addColorStop(0.55, '#1e6091');
      g.addColorStop(1, '#d8eefc');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#fff59d';
      ctx.beginPath(); ctx.arc(365, 92, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#123b68';
      ctx.beginPath(); ctx.arc(352, 84, 30, 0, Math.PI * 2); ctx.fill();

      sleighX += 1.1;
      if (sleighX > W + 190) sleighX = -190;
      drawCustomSleighSet(ctx, sleighX, 185 + Math.sin(t * 2) * 8, 0.72, DEFAULT_SLEIGH_CONFIG, t * 6);

      ctx.fillStyle = '#eef6fc';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.78);
      ctx.quadraticCurveTo(W * 0.5, H * 0.71, W, H * 0.80);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

      flakes.forEach(f => {
        f.y += f.s * 0.016;
        f.x += Math.sin(t + f.y * 0.02) * 0.35;
        if (f.y > H + 8) { f.y = -8; f.x = Math.random() * W; }
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
        if (f.r > 3.6) {
          ctx.save(); ctx.translate(f.x, f.y); drawSnowflake(ctx, 7, '#fff'); ctx.restore();
        }
      });

      if (this.screens.menu.classList.contains('active')) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(() => requestAnimationFrame(frame), 250);
      }
    };
    requestAnimationFrame(frame);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new GameNoelApp();
});
