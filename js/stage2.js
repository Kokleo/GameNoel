// Stage 2: 4-Scene Holiday Card Decorator with Popup Pickers, Ground Trees/Houses & Custom Finale Wish

import {
  S2_EYES,
  S2_NOSES,
  S2_MOUTHS,
  S2_ARMS,
  S2_TEXT_STAMPS,
  S2_FINALE_TEXT_CHIPS,
  S2_GROUND_TREES,
  S2_HOUSES,
  S2_HATS,
  S2_SCARVES,
  S2_STARS,
  S2_LIGHTS,
  S2_SLEIGH_STYLES,
  S2_SANTA_FACES,
  S2_SANTA_HATS,
  S2_SANTA_COATS,
  S2_SANTA_BOOTS,
  S2_ANTLERS,
  S2_DEER_FURS,
  S2_DEER_EYES,
  CANDY_VARIANTS,
  ORNAMENT_VARIANTS,
  TOY_VARIANTS,
  MINI_CHAR_VARIANTS,
  GIFT_BOX_COLORS,
  SANTA_DECOR_VARIANTS,
  DEFAULT_SLEIGH_CONFIG,
} from './catalog.js';
import {
  drawBlankSnowman,
  drawPineTreeBase,
  drawCustomSleighSet,
  drawStage2Sticker,
  drawSnowflake,
} from './sprites.js';
import { audio } from './audio.js';

const CW = 450;
const CH = 560;

const SCENE_TITLES = {
  1: '1 / 4 • Snowman',
  2: '2 / 4 • Pine Tree',
  3: '3 / 4 • Santa Sleigh',
  4: '4 / 4 • Finale',
};

const SNOWMAN_GIFTS = [
  ...TOY_VARIANTS.slice(0, 2).map(d => ({ ...d, sType: 'toy' })),
  ...GIFT_BOX_COLORS.map(d => ({ ...d, name: `${d.colorName} Box`, sType: 'giftBox' })),
  ...CANDY_VARIANTS.slice(0, 4).map(d => ({ ...d, sType: 'candy' })),
  ...TOY_VARIANTS.slice(2, 6).map(d => ({ ...d, sType: 'toy' })),
  ...MINI_CHAR_VARIANTS.slice(0, 2).map(d => ({ ...d, sType: 'miniChar' })),
];

const TREE_ORNAMENTS = [
  ...ORNAMENT_VARIANTS.slice(0, 8).map(d => ({ ...d, sType: 'ornament' })),
  ...CANDY_VARIANTS.slice(0, 4).map(d => ({ ...d, sType: 'candy' })),
  ...SANTA_DECOR_VARIANTS.slice(6, 10).map(d => ({ ...d, sType: 'santaDecor' })),
];

const TREE_GIFTS = [
  ...GIFT_BOX_COLORS.map(d => ({ ...d, name: `${d.colorName} Box`, sType: 'giftBox' })),
  ...TOY_VARIANTS.slice(0, 4).map(d => ({ ...d, sType: 'toy' })),
  ...TOY_VARIANTS.slice(8, 12).map(d => ({ ...d, sType: 'toy' })),
];

const TREE_MODELS = [
  ...MINI_CHAR_VARIANTS.slice(5, 8).map(d => ({ ...d, sType: 'miniChar' })),
  ...SANTA_DECOR_VARIANTS.slice(0, 6).map(d => ({ ...d, sType: 'santaDecor' })),
  { id: 'card_mini_1', name: 'Noel Card', sType: 'cardMini' },
];

const CUSTOM_TEXT_COLORS = [
  { color: '#c62828', bg: 'rgba(255,255,255,0.92)', border: '#ffd54f' },
  { color: '#0d47a1', bg: '#e3f2fd', border: '#64b5f6' },
  { color: '#1b5e20', bg: '#e8f5e9', border: '#66bb6a' },
  { color: '#e65100', bg: '#fff8e1', border: '#ffb300' },
  { color: '#6a1b9a', bg: '#f3e5f5', border: '#ce93d8' },
  { color: '#ad1457', bg: '#fce4ec', border: '#f48fb1' },
];

export class Stage2Decorator {
  constructor(canvas, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cb = callbacks; // { onSaveCard, onToast }

    this.scene = 1; // 1..4
    this.activePopupCat = null;
    this.cardName = '';
    this.stage1Score = 0;
    this.customTextColorIdx = 0;
    this.time = 0;
    this.running = false;
    this.rafId = null;
    this.lastTime = 0;

    // Independent sticker layers for ALL 4 scenes (Scene 3 holds ground trees & houses!)
    this.stickers = { 1: [], 2: [], 3: [], 4: [] };
    this.selectedId = null;
    this.dragging = false;
    this.dragOffset = { x: 0, y: 0 };

    // Scene 3 configuration (Sleigh + 2 Reindeer + Santa)
    this.sleighCfg = { ...DEFAULT_SLEIGH_CONFIG };

    // Scene 4 positions of the 3 combined groups
    this.combo = [
      { id: 'tree', x: 112, y: 335, scale: 0.62, label: 'Tree' },
      { id: 'snowman', x: 336, y: 365, scale: 0.60, label: 'Snowman' },
      { id: 'sleigh', x: 205, y: 168, scale: 0.78, label: 'Sleigh' },
    ];
    this.selectedCombo = null;

    this.snow = Array.from({ length: 34 }, () => ({
      x: Math.random() * CW, y: Math.random() * CH,
      r: 1.5 + Math.random() * 2.5, speed: 18 + Math.random() * 32,
    }));
    this.fireworks = [];
    this.fwActive = false;
    this.fwTimer = 0;

    // UI Refs
    this.elSceneLabel = document.getElementById('s2-scene-label');
    this.elCatDock = document.getElementById('s2-cat-dock');
    this.elPickerPopup = document.getElementById('s2-picker-popup');
    this.elPickerTitle = document.getElementById('s2-picker-title');
    this.elPickerClose = document.getElementById('s2-picker-close');
    this.elItemGrid = document.getElementById('s2-item-grid');
    this.elCustomWishBox = document.getElementById('s2-custom-wish');
    this.elCustomWishInput = document.getElementById('s2-wish-input');
    this.elCustomWishGo = document.getElementById('s2-wish-go');
    this.elWishColors = document.getElementById('s2-wish-colors');
    this.elCardName = document.getElementById('s2-card-name');
    this.elControls = document.getElementById('s2-item-controls');
    this.elRotate = document.getElementById('ctrl-rotate');
    this.elScale = document.getElementById('ctrl-scale');
    this.elGreeting = document.getElementById('s2-greeting-banner');
    this.elSaveModal = document.getElementById('modal-save-next');
    this.elSaveTitle = document.getElementById('save-next-title');
    this.elSavePrimary = document.getElementById('btn-save-primary');
    this.elSaveKeep = document.getElementById('btn-save-keep');

    this.bindEvents();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = CW * dpr;
    this.canvas.height = CH * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start(sceneNum = 1, stage1Score = this.stage1Score) {
    if (typeof stage1Score === 'number') {
      this.stage1Score = stage1Score;
    }
    this.resize();
    this.setScene(sceneNum);
    this.running = true;
    this.lastTime = performance.now();
    cancelAnimationFrame(this.rafId);
    this.loop(this.lastTime);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }

  closePicker() {
    this.activePopupCat = null;
    this.elPickerPopup.classList.add('hidden');
    if (this.elCustomWishBox) this.elCustomWishBox.classList.add('hidden');
    this.elCatDock.querySelectorAll('.cat-tile').forEach(b => b.classList.remove('active'));
  }

  setScene(num) {
    this.scene = num;
    this.selectedId = null;
    this.selectedCombo = null;
    this.fwActive = false;
    this.closePicker();
    this.elGreeting.classList.add('hidden');
    this.elSaveModal.classList.add('hidden');
    this.elControls.classList.add('hidden');

    if (this.elSceneLabel) {
      this.elSceneLabel.textContent = SCENE_TITLES[num] || '';
    }

    const cats = this.getCategoriesForScene(num);
    this.renderCategoryDock(cats);
  }

  getCategoriesForScene(num) {
    if (num === 1) {
      return [
        { id: 'eye', icon: '👀', label: 'Eyes' },
        { id: 'nose', icon: '🥕', label: 'Nose' },
        { id: 'mouth', icon: '😊', label: 'Mouth' },
        { id: 'hat', icon: '🎩', label: 'Hat' },
        { id: 'scarf', icon: '🧣', label: 'Scarf' },
        { id: 'arm', icon: '🌿', label: 'Arms' },
        { id: 'surround', icon: '🎁', label: 'Gifts' },
        { id: 'text', icon: '💬', label: 'Text' },
      ];
    }
    if (num === 2) {
      return [
        { id: 'star', icon: '⭐', label: 'Star' },
        { id: 'light', icon: '💡', label: 'Lights' },
        { id: 'treeDecor', icon: '🔮', label: 'Baubles' },
        { id: 'model', icon: '🎅', label: 'Models' },
        { id: 'treeGifts', icon: '🎁', label: 'Gifts' },
        { id: 'text', icon: '💬', label: 'Text' },
      ];
    }
    if (num === 3) {
      return [
        { id: 'sleigh', icon: '🛷', label: 'Sleigh' },
        { id: 'face', icon: '🎅', label: 'Face' },
        { id: 'santaHat', icon: '🎩', label: 'Hat' },
        { id: 'coat', icon: '🧥', label: 'Coat' },
        { id: 'scarf3', icon: '🧣', label: 'Scarf' },
        { id: 'boot', icon: '🥾', label: 'Boots' },
        { id: 'antler', icon: '🦌', label: 'Antlers' },
        { id: 'fur', icon: '🎨', label: 'Fur' },
        { id: 'deerEye', icon: '👁️', label: 'Eyes' },
        { id: 'groundTree', icon: '🎄', label: 'Tree' },
        { id: 'house', icon: '🏠', label: 'House' },
      ];
    }
    return [
      { id: 'finaleText', icon: '✍️', label: 'Wish' },
      { id: 'house', icon: '🏠', label: 'House' },
      { id: 'groundTree', icon: '🎄', label: 'Tree' },
      { id: 'light', icon: '✨', label: 'Sparkle' },
    ];
  }

  renderCategoryDock(cats) {
    this.elCatDock.dataset.count = String(cats.length);
    const cols = cats.length === 8 ? 4 : cats.length === 6 ? 3 : cats.length === 11 ? 4 : Math.min(cats.length, 5);
    this.elCatDock.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    this.elCatDock.innerHTML = cats.map(c =>
      `<button class="cat-tile" data-cat="${c.id}" data-label="${c.label}">
        <span class="cat-icon">${c.icon}</span>
        <span class="cat-name">${c.label}</span>
      </button>`
    ).join('');

    this.elCatDock.querySelectorAll('.cat-tile').forEach(btn => {
      btn.onclick = () => {
        const catId = btn.dataset.cat;
        if (this.activePopupCat === catId && !this.elPickerPopup.classList.contains('hidden')) {
          this.closePicker();
          return;
        }
        this.activePopupCat = catId;
        this.elCatDock.querySelectorAll('.cat-tile').forEach(b => b.classList.toggle('active', b === btn));
        this.openPickerPopup(catId, btn.dataset.label);
      };
    });
  }

  renderWishColors() {
    if (!this.elWishColors) return;
    this.elWishColors.innerHTML = CUSTOM_TEXT_COLORS.map((c, idx) =>
      `<button class="wish-color-dot ${idx === this.customTextColorIdx ? 'active' : ''}" data-idx="${idx}" style="background:${c.color};border-color:${c.border};"></button>`
    ).join('');
    this.elWishColors.querySelectorAll('.wish-color-dot').forEach(dot => {
      dot.onclick = () => {
        this.customTextColorIdx = Number(dot.dataset.idx);
        this.renderWishColors();
      };
    });
  }

  submitCustomWish() {
    const raw = (this.elCustomWishInput?.value || '').trim();
    if (!raw) return;
    const palette = CUSTOM_TEXT_COLORS[this.customTextColorIdx] || CUSTOM_TEXT_COLORS[0];
    this.addSticker('text', {
      id: 'custom_' + Date.now(),
      name: raw,
      text: raw,
      color: palette.color,
      bg: palette.bg,
      border: palette.border,
    });
    this.elCustomWishInput.value = '';
    this.closePicker();
  }

  openPickerPopup(cat, title) {
    this.elPickerTitle.textContent = title;
    const grid = this.elItemGrid;
    grid.innerHTML = '';

    // Show custom wish input bar only on Finale 'Wish' popup
    if (cat === 'finaleText') {
      if (this.elCustomWishBox) {
        this.elCustomWishBox.classList.remove('hidden');
        this.renderWishColors();
      }
      S2_FINALE_TEXT_CHIPS.forEach(item => {
        const el = document.createElement('button');
        el.className = 'pal-item';
        el.innerHTML = `<div class="text-preview" style="color:${item.color};background:${item.bg};border-color:${item.border};">${item.name}</div><span>${item.name}</span>`;
        el.onclick = () => {
          this.addSticker('text', item);
          this.closePicker();
        };
        grid.appendChild(el);
      });
      this.elPickerPopup.classList.remove('hidden');
      setTimeout(() => this.elCustomWishInput?.focus(), 60);
      return;
    }

    if (this.elCustomWishBox) this.elCustomWishBox.classList.add('hidden');

    // Scene 3: Config selector items (excluding groundTree & house which are draggable stickers!)
    if (this.scene === 3 && cat !== 'groundTree' && cat !== 'house') {
      let list = [], cfgKey = '';
      if (cat === 'sleigh') { list = S2_SLEIGH_STYLES; cfgKey = 'sleighIdx'; }
      else if (cat === 'face') { list = S2_SANTA_FACES; cfgKey = 'faceIdx'; }
      else if (cat === 'santaHat') { list = S2_SANTA_HATS; cfgKey = 'hatIdx'; }
      else if (cat === 'coat') { list = S2_SANTA_COATS; cfgKey = 'coatIdx'; }
      else if (cat === 'scarf3') { list = S2_SCARVES; cfgKey = 'scarfIdx'; }
      else if (cat === 'boot') { list = S2_SANTA_BOOTS; cfgKey = 'bootIdx'; }
      else if (cat === 'antler') { list = S2_ANTLERS; cfgKey = 'antlerIdx'; }
      else if (cat === 'fur') { list = S2_DEER_FURS; cfgKey = 'furIdx'; }
      else if (cat === 'deerEye') { list = S2_DEER_EYES; cfgKey = 'deerEyeIdx'; }

      list.forEach((item, idx) => {
        const el = document.createElement('button');
        el.className = `pal-item ${this.sleighCfg[cfgKey] === idx ? 'selected' : ''}`;
        const swatch = item.body || item.color || '#2e7d32';
        el.innerHTML = `<div class="swatch-dot" style="background:${swatch};"></div><span>${item.name}</span>`;
        el.onclick = () => {
          this.sleighCfg[cfgKey] = idx;
          audio.playCatch();
          this.closePicker();
        };
        grid.appendChild(el);
      });
      this.elPickerPopup.classList.remove('hidden');
      return;
    }

    // Sticker items (Scenes 1, 2, 3 ground items, 4)
    let items = [], sType = cat;
    if (cat === 'eye') items = S2_EYES;
    else if (cat === 'nose') items = S2_NOSES;
    else if (cat === 'mouth') items = S2_MOUTHS;
    else if (cat === 'hat') items = S2_HATS;
    else if (cat === 'scarf') items = S2_SCARVES;
    else if (cat === 'arm') items = S2_ARMS;
    else if (cat === 'surround') items = SNOWMAN_GIFTS;
    else if (cat === 'text') items = S2_TEXT_STAMPS;
    else if (cat === 'star') items = S2_STARS;
    else if (cat === 'light') items = S2_LIGHTS;
    else if (cat === 'treeDecor') items = TREE_ORNAMENTS;
    else if (cat === 'treeGifts') items = TREE_GIFTS;
    else if (cat === 'model') items = TREE_MODELS;
    else if (cat === 'groundTree') items = S2_GROUND_TREES;
    else if (cat === 'house') items = S2_HOUSES;

    items.forEach(item => {
      const actualType = item.sType || sType;
      const el = document.createElement('button');
      el.className = 'pal-item';
      if (actualType === 'text') {
        el.innerHTML = `<div class="text-preview" style="color:${item.color};background:${item.bg};border-color:${item.border};">${item.name}</div><span>${item.name}</span>`;
      } else {
        const cv = document.createElement('canvas');
        cv.width = 64; cv.height = 64;
        const cctx = cv.getContext('2d');
        cctx.translate(32, actualType === 'groundTree' ? 40 : 34);
        cctx.scale(actualType === 'groundTree' ? 0.62 : 0.78, actualType === 'groundTree' ? 0.62 : 0.78);
        drawStage2Sticker(cctx, actualType, item, 0);
        const label = document.createElement('span');
        label.textContent = item.name;
        el.appendChild(cv);
        el.appendChild(label);
      }
      el.onclick = () => {
        this.addSticker(actualType, item);
        this.closePicker();
      };
      grid.appendChild(el);
    });

    this.elPickerPopup.classList.remove('hidden');
  }

  addSticker(sType, item) {
    const id = 'stk_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    let x = CW / 2 + (Math.random() - 0.5) * 44;
    let y = CH / 2 + (Math.random() - 0.5) * 44;
    let flip = 1;

    if (sType === 'groundTree' || sType === 'house') {
      // Always place on the snowy ground below!
      x = 80 + Math.random() * (CW - 160);
      y = 425 + Math.random() * 55;
    } else if (this.scene === 1) {
      if (sType === 'hat') { x = CW / 2; y = 132; }
      else if (sType === 'eye') { x = CW / 2; y = 195; }
      else if (sType === 'nose') { x = CW / 2; y = 212; }
      else if (sType === 'mouth') { x = CW / 2; y = 232; }
      else if (sType === 'scarf') { x = CW / 2; y = 266; }
      else if (sType === 'arm') {
        const existingArms = (this.stickers[1] || []).filter(s => s.sType === 'arm').length;
        if (existingArms % 2 === 0) { x = CW / 2 + 102; y = 308; flip = 1; }
        else { x = CW / 2 - 102; y = 308; flip = -1; }
      }
      else if (sType === 'text') { x = CW / 2; y = 92; }
      else { x = Math.random() < 0.5 ? 74 : 376; y = 415 + (Math.random() - 0.5) * 56; }
    } else if (this.scene === 2) {
      if (sType === 'star') { x = CW / 2; y = 112; }
      else if (sType === 'text') { x = CW / 2; y = 84; }
      else if (sType === 'giftBox' || sType === 'toy') {
        x = CW / 2 + (Math.random() - 0.5) * 190;
        y = 450 + (Math.random() - 0.5) * 30;
      }
    } else if (this.scene === 4) {
      if (sType === 'text') { x = CW / 2; y = 92; }
    }

    if (!this.stickers[this.scene]) this.stickers[this.scene] = [];
    const stk = { id, sType, item, x, y, rot: 0, scale: 1, flip };
    this.stickers[this.scene].push(stk);
    this.selectedId = id;
    this.syncControls();
    audio.playCatch();
  }

  syncControls() {
    const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
    if (!stk) {
      this.elControls.classList.add('hidden');
      return;
    }
    this.elControls.classList.remove('hidden');
    this.elRotate.value = Math.round((stk.rot * 180) / Math.PI);
    this.elScale.value = stk.scale;
  }

  launchFinale() {
    this.closePicker();
    this.elSaveModal.classList.add('hidden');
    this.fwActive = true;
    this.fwTimer = 0;
    this.elGreeting.classList.remove('hidden');
    audio.setMuted(false);
    audio.startMusic();
    audio.playFinaleFanfare();
    for (let i = 0; i < 5; i++) {
      this.spawnFirework(75 + Math.random() * (CW - 150), 80 + Math.random() * 200);
    }
  }

  spawnFirework(x, y) {
    const hue = Math.random() * 360;
    audio.playFireworkPop();
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2 + Math.random() * 0.15;
      const spd = 55 + Math.random() * 140;
      this.fireworks.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 0.9 + Math.random() * 0.55,
        maxLife: 1.45,
        color: `hsl(${hue + Math.random() * 40}, 95%, 65%)`,
        r: 2.5 + Math.random() * 2.5,
      });
    }
  }

  toCanvasCoords(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * CW,
      y: ((clientY - rect.top) / rect.height) * CH,
    };
  }

  bindEvents() {
    this.elCardName.addEventListener('input', (e) => {
      this.cardName = e.target.value;
    });

    this.elPickerClose.onclick = () => this.closePicker();

    if (this.elCustomWishGo) {
      this.elCustomWishGo.onclick = () => this.submitCustomWish();
    }
    if (this.elCustomWishInput) {
      this.elCustomWishInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.submitCustomWish();
        }
      });
    }

    this.elRotate.addEventListener('input', (e) => {
      const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
      if (stk) stk.rot = (Number(e.target.value) * Math.PI) / 180;
    });

    this.elScale.addEventListener('input', (e) => {
      const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
      if (stk) stk.scale = Number(e.target.value);
    });

    document.getElementById('ctrl-flip').onclick = () => {
      const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
      if (stk) stk.flip *= -1;
    };

    document.getElementById('ctrl-front').onclick = () => {
      const arr = this.stickers[this.scene];
      const idx = arr?.findIndex(s => s.id === this.selectedId);
      if (idx >= 0) {
        const [item] = arr.splice(idx, 1);
        arr.push(item);
      }
    };

    document.getElementById('ctrl-delete').onclick = () => {
      const arr = this.stickers[this.scene];
      if (!arr) return;
      this.stickers[this.scene] = arr.filter(s => s.id !== this.selectedId);
      this.selectedId = null;
      this.syncControls();
    };

    document.getElementById('btn-greeting-close').onclick = () => {
      this.elGreeting.classList.add('hidden');
      this.fwActive = false;
    };

    this.elSaveKeep.onclick = () => {
      this.elSaveModal.classList.add('hidden');
    };

    this.canvas.addEventListener('pointerdown', (e) => {
      audio.ensureCtx();
      this.closePicker();
      const pt = this.toCanvasCoords(e.clientX, e.clientY);

      const arr = this.stickers[this.scene] || [];
      for (let i = arr.length - 1; i >= 0; i--) {
        const s = arr[i];
        const hitR = s.sType === 'text' ? 76 * s.scale : 46 * s.scale;
        if (Math.hypot(pt.x - s.x, pt.y - s.y) < hitR) {
          this.selectedId = s.id;
          this.selectedCombo = null;
          this.dragging = true;
          this.dragOffset = { x: s.x - pt.x, y: s.y - pt.y };
          this.syncControls();
          return;
        }
      }

      if (this.scene === 4) {
        for (let i = this.combo.length - 1; i >= 0; i--) {
          const g = this.combo[i];
          if (Math.hypot(pt.x - g.x, pt.y - g.y) < 88 * g.scale) {
            this.selectedCombo = g;
            this.selectedId = null;
            this.dragging = true;
            this.dragOffset = { x: g.x - pt.x, y: g.y - pt.y };
            this.syncControls();
            return;
          }
        }
      }

      this.selectedId = null;
      this.syncControls();
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      const pt = this.toCanvasCoords(e.clientX, e.clientY);
      if (this.scene === 4 && this.selectedCombo) {
        this.selectedCombo.x = Math.max(40, Math.min(CW - 40, pt.x + this.dragOffset.x));
        this.selectedCombo.y = Math.max(60, Math.min(CH - 40, pt.y + this.dragOffset.y));
        return;
      }
      const stk = this.stickers[this.scene]?.find(s => s.id === this.selectedId);
      if (stk) {
        stk.x = Math.max(18, Math.min(CW - 18, pt.x + this.dragOffset.x));
        stk.y = Math.max(18, Math.min(CH - 18, pt.y + this.dragOffset.y));
      }
    });

    window.addEventListener('pointerup', () => { this.dragging = false; });
    window.addEventListener('pointercancel', () => { this.dragging = false; });
  }

  saveCardToGallery() {
    this.closePicker();
    const prevSel = this.selectedId;
    this.selectedId = null;
    this.render();
    const dataUrl = this.canvas.toDataURL('image/png');
    this.selectedId = prevSel;

    const sceneNames = { 1: 'Snowman Card', 2: 'Tree Card', 3: 'Sleigh Card', 4: 'Holiday Card' };
    const title = this.cardName.trim() || sceneNames[this.scene];
    this.cb.onSaveCard({ id: Date.now(), title, scene: this.scene, dataUrl, date: new Date().toLocaleDateString() });
    audio.playGiftReveal();

    this.elSaveTitle.textContent = 'Card Saved!';
    if (this.scene < 4) {
      this.elSavePrimary.textContent = 'Next Scene →';
      this.elSavePrimary.onclick = () => {
        this.elSaveModal.classList.add('hidden');
        this.setScene(this.scene + 1);
      };
    } else {
      this.elSavePrimary.textContent = 'Finish ✨';
      this.elSavePrimary.onclick = () => {
        this.launchFinale();
      };
    }
    this.elSaveModal.classList.remove('hidden');
  }

  drawCardBackground(ctx) {
    const sky = ctx.createLinearGradient(0, 0, 0, CH);
    if (this.scene === 4) {
      sky.addColorStop(0, '#0d2b4e');
      sky.addColorStop(0.55, '#1e5b8c');
      sky.addColorStop(1, '#d8eefc');
    } else if (this.scene === 3) {
      sky.addColorStop(0, '#1e4d7b');
      sky.addColorStop(0.6, '#64b5f6');
      sky.addColorStop(1, '#e8f4fc');
    } else {
      sky.addColorStop(0, '#8ec5fc');
      sky.addColorStop(0.55, '#d5ecff');
      sky.addColorStop(1, '#f4f9ff');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, CW, CH);

    ctx.fillStyle = '#f5faff';
    ctx.beginPath();
    ctx.moveTo(0, CH * 0.72);
    ctx.quadraticCurveTo(CW * 0.5, CH * 0.65, CW, CH * 0.74);
    ctx.lineTo(CW, CH); ctx.lineTo(0, CH); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = 'rgba(255,213,79,0.82)';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, CW - 6, CH - 6);
  }

  drawStickers(ctx, sceneNum, offsetX = 0, offsetY = 0, scale = 1, allowSelection = true) {
    const list = this.stickers[sceneNum] || [];
    list.forEach(s => {
      ctx.save();
      ctx.translate(offsetX + (s.x - CW / 2) * scale, offsetY + (s.y - CH / 2) * scale);
      ctx.rotate(s.rot);
      ctx.scale(s.scale * s.flip * scale, s.scale * scale);
      drawStage2Sticker(ctx, s.sType, s.item, this.time);
      if (allowSelection && s.id === this.selectedId) {
        ctx.strokeStyle = '#d32f2f';
        ctx.lineWidth = 2 / s.scale;
        ctx.setLineDash([4, 3]);
        const r = s.sType === 'text' ? 42 : 34;
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    });
  }

  drawCardName(ctx) {
    const text = this.cardName.trim();
    if (!text) return;
    ctx.save();
    ctx.font = '700 20px "Fredoka", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = 'rgba(255,255,255,0.84)';
    const w = Math.min(CW - 150, ctx.measureText(text).width + 22);
    ctx.beginPath(); ctx.roundRect(14, 14, w, 34, 12); ctx.fill();
    ctx.fillStyle = '#b71c1c';
    ctx.fillText(text, 25, 20, CW - 170);
    ctx.restore();
  }

  drawScoreBadge(ctx) {
    const label = `★ ${this.stage1Score}`;
    ctx.save();
    ctx.font = '700 20px "Fredoka", sans-serif';
    const tw = ctx.measureText(label).width;
    const bw = Math.max(76, tw + 24);
    const bx = CW - bw - 14;
    const by = 14;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.strokeStyle = '#ffd54f';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, 34, 17); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e65100';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, bx + bw / 2, by + 18);
    ctx.restore();
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, CW, CH);
    this.drawCardBackground(ctx);

    this.snow.forEach(s => {
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      if (s.r > 3.2) {
        ctx.translate(s.x, s.y);
        drawSnowflake(ctx, s.r * 2, '#fff');
      }
      ctx.restore();
    });

    if (this.scene === 1) {
      drawBlankSnowman(ctx, CW / 2, 285, 1.24);
      this.drawStickers(ctx, 1, CW / 2, CH / 2, 1, true);
    } else if (this.scene === 2) {
      drawPineTreeBase(ctx, CW / 2, 292, 1.2);
      this.drawStickers(ctx, 2, CW / 2, CH / 2, 1, true);
    } else if (this.scene === 3) {
      // Flying Santa sleigh in the sky + ground trees & houses on the snow below!
      drawCustomSleighSet(ctx, 198, 228, 1.66, this.sleighCfg, this.time * 5);
      this.drawStickers(ctx, 3, CW / 2, CH / 2, 1, true);
    } else {
      // Carry over Scene 3 ground scenery (houses & trees) cleanly
      this.drawStickers(ctx, 3, CW / 2, CH / 2, 0.9, false);
      this.combo.forEach(g => {
        if (g.id === 'tree') {
          drawPineTreeBase(ctx, g.x, g.y, g.scale * 0.92);
          this.drawStickers(ctx, 2, g.x, g.y, g.scale * 0.85, false);
        } else if (g.id === 'snowman') {
          drawBlankSnowman(ctx, g.x, g.y, g.scale * 0.86);
          this.drawStickers(ctx, 1, g.x, g.y, g.scale * 0.78, false);
        } else {
          drawCustomSleighSet(ctx, g.x, g.y, g.scale, this.sleighCfg, this.time * 5);
        }
      });
      this.drawStickers(ctx, 4, CW / 2, CH / 2, 1, true);
    }

    this.fireworks.forEach(p => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });

    this.drawCardName(ctx);
    this.drawScoreBadge(ctx);
  }

  update(dt) {
    this.time += dt;
    this.snow.forEach(s => {
      s.y += s.speed * dt;
      s.x += Math.sin(this.time + s.y * 0.02) * 10 * dt;
      if (s.y > CH + 6) { s.y = -6; s.x = Math.random() * CW; }
    });

    if (this.fwActive) {
      this.fwTimer += dt;
      if (this.fwTimer > 0.72) {
        this.fwTimer = 0;
        this.spawnFirework(70 + Math.random() * (CW - 140), 70 + Math.random() * 210);
      }
    }

    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const p = this.fireworks[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 90 * dt;
      p.life -= dt;
      if (p.life <= 0) this.fireworks.splice(i, 1);
    }
  }

  loop(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.update(dt);
    this.render();
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }
}
