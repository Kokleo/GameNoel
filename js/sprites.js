// Crisp 2D Cartoon Vector Sprites for GameNoel (Canvas API)
// Every sprite draws centered at (0, 0) with approximate radius ~24 (scaled as needed).

import {
  S2_SLEIGH_STYLES,
  S2_TREE_HEIGHTS,
  S2_SANTA_FACES,
  S2_SANTA_HATS,
  S2_SANTA_COATS,
  S2_SCARVES,
  S2_SANTA_BOOTS,
  S2_ANTLERS,
  S2_DEER_FURS,
  S2_DEER_EYES,
} from './catalog.js';

export function drawStarPath(ctx, rOuter, rInner, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function drawSnowflake(ctx, r = 18, color = '#ffffff') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.5, r * 0.12);
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(-r * 0.25, -r * 0.78);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(r * 0.25, -r * 0.78);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

export function drawHeart(ctx, size, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.35);
  ctx.bezierCurveTo(-size, -size * 0.35, -size * 0.5, -size, 0, -size * 0.35);
  ctx.bezierCurveTo(size * 0.5, -size, size, -size * 0.35, 0, size * 0.35);
  ctx.fill();
  ctx.restore();
}

// ---------- STAGE 1 GIFT RENDERERS ----------
export function drawCandy(ctx, v) {
  ctx.save();
  const s = (v.size || 22) / 22;
  ctx.scale(s, s);
  if (v.kind === 'snowflake') {
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
    drawSnowflake(ctx, 16, v.color);
    drawSnowflake(ctx, 9, v.accent);
  } else if (v.kind === 'cane') {
    ctx.lineCap = 'round';
    ctx.lineWidth = 9;
    ctx.strokeStyle = v.accent;
    ctx.beginPath();
    ctx.moveTo(-4, 16); ctx.lineTo(-4, -8);
    ctx.arc(4, -8, 8, Math.PI, 0, false);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = v.color;
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (v.kind === 'lollipop') {
    ctx.strokeStyle = '#fff8e1';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(0, 20); ctx.stroke();
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.arc(0, -4, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = v.accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, -4, 9, 0.2, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -4, 4.5, Math.PI * 0.6, Math.PI * 2); ctx.stroke();
  } else if (v.kind === 'cotton') {
    ctx.strokeStyle = '#ffe0b2';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, 20); ctx.stroke();
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.arc(-7, -3, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(7, -3, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -10, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = v.accent;
    ctx.beginPath(); ctx.arc(-3, -10, 5, 0, Math.PI * 2); ctx.fill();
  } else if (v.kind === 'choco') {
    ctx.fillStyle = v.color;
    ctx.beginPath();
    ctx.roundRect(-14, -10, 28, 20, 4);
    ctx.fill();
    ctx.strokeStyle = v.accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 10); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.stroke();
  } else if (v.kind === 'starCandy') {
    drawStarPath(ctx, 17, 8, 5);
    ctx.fillStyle = v.color; ctx.fill();
    ctx.strokeStyle = v.accent; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath(); ctx.arc(-4, -5, 3, 0, Math.PI * 2); ctx.fill();
  } else {
    // wrapped candy
    ctx.fillStyle = v.accent;
    ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(-20, -8); ctx.lineTo(-20, 8); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(11, 0); ctx.lineTo(20, -8); ctx.lineTo(20, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.ellipse(0, 0, 12, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath(); ctx.ellipse(-3, -3, 5, 2.5, -0.3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawOrnament(ctx, v) {
  ctx.save();
  const r = (v.size || 22) * 0.72;
  // Cap & ring
  ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -r - 4, 3.5, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#fbc02d';
  ctx.fillRect(-5, -r - 2, 10, 5);

  const grad = ctx.createRadialGradient(-r * 0.35, -r * 0.35, 2, 0, 0, r);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.28, v.color);
  grad.addColorStop(1, '#263238');
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.arc(0, 1, r, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.beginPath(); ctx.arc(0, 1, r, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = v.accent;
  ctx.strokeStyle = v.accent;
  if (v.pattern === 'stripe') {
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-r, -2); ctx.quadraticCurveTo(0, 5, r, -2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r, 6); ctx.quadraticCurveTo(0, 12, r, 6); ctx.stroke();
  } else if (v.pattern === 'snowflake') {
    drawSnowflake(ctx, r * 0.55, v.accent);
  } else if (v.pattern === 'dots') {
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.arc(i * 7, 1 + (i % 2) * 5, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    // glitter sparkles
    [[-6, -4], [6, 3], [-2, 8], [7, -6], [0, -1]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
    });
  }
  ctx.restore();
  ctx.restore();
}

export function drawToy(ctx, v) {
  ctx.save();
  const s = (v.size || 25) / 24;
  ctx.scale(s, s);
  if (v.kind === 'bear') {
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.arc(-9, -11, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(9, -11, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 8, 10, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -4, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe0b2';
    ctx.beginPath(); ctx.ellipse(0, -1, 4.5, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-4, -6, 1.5, 0, Math.PI * 2); ctx.arc(4, -6, 1.5, 0, Math.PI * 2); ctx.arc(0, -2, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = v.accent;
    ctx.fillRect(-6, 3, 12, 3.5);
  } else if (v.kind === 'doll') {
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(-12, 16); ctx.lineTo(12, 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffe0bd';
    ctx.beginPath(); ctx.arc(0, -8, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6d4c41';
    ctx.beginPath(); ctx.arc(0, -10, 8, Math.PI, 0); ctx.fill();
    ctx.fillStyle = v.accent;
    ctx.beginPath(); ctx.arc(-6, -13, 3, 0, Math.PI * 2); ctx.arc(6, -13, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-3, -7, 1.2, 0, Math.PI * 2); ctx.arc(3, -7, 1.2, 0, Math.PI * 2); ctx.fill();
  } else if (v.kind === 'car') {
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.roundRect(-16, -2, 32, 12, 4); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-10, -11, 20, 11, 4); ctx.fill();
    ctx.fillStyle = '#e1f5fe';
    ctx.fillRect(-7, -8, 6, 5); ctx.fillRect(1, -8, 6, 5);
    ctx.fillStyle = '#212121';
    ctx.beginPath(); ctx.arc(-9, 11, 5, 0, Math.PI * 2); ctx.arc(9, 11, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = v.accent;
    ctx.beginPath(); ctx.arc(-9, 11, 2, 0, Math.PI * 2); ctx.arc(9, 11, 2, 0, Math.PI * 2); ctx.fill();
  } else if (v.kind === 'miniTree') {
    ctx.fillStyle = '#6d4c41'; ctx.fillRect(-3.5, 9, 7, 8);
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(-12, 0); ctx.lineTo(12, 0); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(-15, 11); ctx.lineTo(15, 11); ctx.closePath(); ctx.fill();
    drawStarPath(ctx, 5, 2.2, 5);
    ctx.save(); ctx.translate(0, -16); ctx.fillStyle = '#ffd54f'; ctx.fill(); ctx.restore();
    ctx.fillStyle = v.accent;
    ctx.beginPath(); ctx.arc(-5, 3, 2, 0, Math.PI * 2); ctx.arc(5, 6, 2, 0, Math.PI * 2); ctx.arc(1, -3, 1.8, 0, Math.PI * 2); ctx.fill();
  } else if (v.kind === 'lantern') {
    ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -13, 4, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.ellipse(0, 1, 12, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = v.accent;
    ctx.fillRect(-7, -12, 14, 3.5); ctx.fillRect(-7, 11, 14, 3.5);
    ctx.fillStyle = 'rgba(255,245,157,0.45)';
    ctx.beginPath(); ctx.ellipse(0, 1, 5, 10, 0, 0, Math.PI * 2); ctx.fill();
  } else if (v.kind === 'drum') {
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.roundRect(-14, -8, 28, 18, 4); ctx.fill();
    ctx.fillStyle = '#fff8e1';
    ctx.beginPath(); ctx.ellipse(0, -8, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = v.accent; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-4, 10); ctx.lineTo(4, -6); ctx.lineTo(12, 10); ctx.stroke();
  } else {
    // bell
    ctx.fillStyle = v.color;
    ctx.beginPath();
    ctx.moveTo(-13, 10);
    ctx.quadraticCurveTo(-11, -12, 0, -12);
    ctx.quadraticCurveTo(11, -12, 13, 10);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff9c4';
    ctx.beginPath(); ctx.arc(0, 12, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = v.accent;
    ctx.beginPath(); ctx.arc(-4, -12, 4, 0, Math.PI * 2); ctx.arc(4, -12, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawMiniChar(ctx, v) {
  ctx.save();
  if (v.kind === 'snowman') {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#cfd8dc'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 8, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -6, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = v.scarf;
    ctx.fillRect(-8, 0, 16, 4); ctx.fillRect(3, 2, 4, 8);
    ctx.fillStyle = v.hat;
    ctx.fillRect(-9, -14, 18, 3); ctx.fillRect(-6, -21, 12, 8);
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-3, -7, 1.3, 0, Math.PI * 2); ctx.arc(3, -7, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fb8c00';
    ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(6, -4); ctx.lineTo(0, -3); ctx.closePath(); ctx.fill();
  } else {
    // reindeer mini
    ctx.strokeStyle = '#5d4037'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-6, -10); ctx.lineTo(-11, -20); ctx.moveTo(-9, -15); ctx.lineTo(-5, -18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, -10); ctx.lineTo(11, -20); ctx.moveTo(9, -15); ctx.lineTo(5, -18); ctx.stroke();
    ctx.fillStyle = v.fur;
    ctx.beginPath(); ctx.ellipse(0, 7, 10, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -4, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.arc(-3.5, -6, 1.5, 0, Math.PI * 2); ctx.arc(3.5, -6, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = v.nose;
    ctx.beginPath(); ctx.arc(0, -1.5, 3.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawGiftBox(ctx, v) {
  ctx.save();
  ctx.fillStyle = v.boxColor;
  ctx.beginPath(); ctx.roundRect(-16, -12, 32, 26, 4); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(-16, -6, 32, 4);
  ctx.fillStyle = v.boxColor;
  ctx.beginPath(); ctx.roundRect(-18, -15, 36, 9, 3); ctx.fill();
  ctx.fillStyle = v.ribbon;
  ctx.fillRect(-4, -15, 8, 29);
  ctx.fillRect(-18, -2, 36, 6);
  // Bow
  ctx.beginPath(); ctx.ellipse(-7, -19, 7, 4.5, -0.45, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(7, -19, 7, 4.5, 0.45, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -17, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawPowerUp(ctx, mult = 2) {
  ctx.save();
  const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, 22);
  grad.addColorStop(0, '#fff59d');
  grad.addColorStop(0.65, mult === 3 ? '#ff4081' : '#ffb300');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = mult === 3 ? '#c2185b' : '#e65100';
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = '900 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`x${mult}`, 0, 1);
  ctx.restore();
}

export function drawSantaDecor(ctx, v) {
  ctx.save();
  if (v.kind === 'santaMini') {
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.ellipse(0, 8, 12, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffdbac';
    ctx.beginPath(); ctx.arc(0, -5, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, -1, 7.5, 0, Math.PI); ctx.fill();
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.moveTo(-9, -10); ctx.lineTo(0, -24); ctx.lineTo(9, -10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(-9, -12, 18, 4);
    ctx.beginPath(); ctx.arc(0, -24, 3, 0, Math.PI * 2); ctx.fill();
  } else if (v.kind === 'sleighMini') {
    ctx.strokeStyle = '#cfd8dc'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-18, 12); ctx.lineTo(14, 12); ctx.quadraticCurveTo(22, 12, 20, 4); ctx.stroke();
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.moveTo(-16, 8); ctx.lineTo(-16, -6); ctx.lineTo(2, -6); ctx.lineTo(14, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd54f'; ctx.fillRect(-16, -7, 18, 3);
  } else if (v.kind === 'wreath') {
    ctx.strokeStyle = v.color; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#e53935';
    [[-9, -6], [9, -6], [0, -13], [0, 12]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fill();
    });
  } else if (v.kind === 'stockingDecor') {
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.roundRect(-7, -14, 14, 22, 4); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-7, 2, 20, 11, 5); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.roundRect(-9, -16, 18, 7, 3); ctx.fill();
  } else if (v.kind === 'starTop') {
    drawStarPath(ctx, 18, 8, 5);
    ctx.fillStyle = v.color; ctx.fill();
    ctx.strokeStyle = '#fff8e1'; ctx.lineWidth = 2; ctx.stroke();
  } else {
    ctx.fillStyle = v.color;
    ctx.beginPath(); ctx.ellipse(-9, 0, 10, 6, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(9, 0, 10, 6, 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawPrize(ctx, prizeId) {
  ctx.save();
  if (prizeId === 'robot') {
    // Antenna
    ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, -56); ctx.stroke();
    ctx.fillStyle = '#ff5252'; ctx.beginPath(); ctx.arc(0, -58, 6, 0, Math.PI * 2); ctx.fill();
    // Head
    ctx.fillStyle = '#42a5f5';
    ctx.beginPath(); ctx.roundRect(-26, -42, 52, 34, 8); ctx.fill();
    ctx.fillStyle = '#e3f2fd';
    ctx.beginPath(); ctx.arc(-11, -25, 7, 0, Math.PI * 2); ctx.arc(11, -25, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd54f'; ctx.fillRect(-10, -14, 20, 4);
    // Body
    ctx.fillStyle = '#1e88e5';
    ctx.beginPath(); ctx.roundRect(-30, -4, 60, 48, 8); ctx.fill();
    ctx.fillStyle = '#ffeb3b'; ctx.beginPath(); ctx.roundRect(-16, 10, 32, 20, 5); ctx.fill();
    // Arms & legs
    ctx.fillStyle = '#90caf9';
    ctx.fillRect(-42, 0, 12, 32); ctx.fillRect(30, 0, 12, 32);
    ctx.fillRect(-20, 44, 14, 18); ctx.fillRect(6, 44, 14, 18);
  } else if (prizeId === 'ipad') {
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.roundRect(-38, -50, 76, 100, 10); ctx.fill();
    ctx.fillStyle = '#81d4fa';
    ctx.beginPath(); ctx.roundRect(-32, -40, 64, 78, 5); ctx.fill();
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath(); ctx.arc(0, -1, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('iPad', 0, 3);
    ctx.fillStyle = '#b0bec5';
    ctx.beginPath(); ctx.arc(0, 44, 3.5, 0, Math.PI * 2); ctx.fill();
  } else if (prizeId === 'iphone') {
    ctx.fillStyle = '#d32f2f';
    ctx.beginPath(); ctx.roundRect(-24, -52, 48, 104, 11); ctx.fill();
    ctx.fillStyle = '#29b6f6';
    ctx.beginPath(); ctx.roundRect(-20, -46, 40, 92, 8); ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.roundRect(-9, -43, 18, 5, 3); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('iPhone', 0, 4);
  } else {
    // handheld console
    ctx.fillStyle = '#fbc02d';
    ctx.beginPath(); ctx.roundRect(-52, -26, 104, 52, 16); ctx.fill();
    ctx.fillStyle = '#1565c0';
    ctx.beginPath(); ctx.roundRect(-52, -26, 24, 52, 14); ctx.fill();
    ctx.fillStyle = '#e53935';
    ctx.beginPath(); ctx.roundRect(28, -26, 24, 52, 14); ctx.fill();
    ctx.fillStyle = '#263238';
    ctx.beginPath(); ctx.roundRect(-24, -18, 48, 36, 4); ctx.fill();
    ctx.fillStyle = '#69f0ae';
    ctx.fillRect(-18, -12, 36, 24);
    ctx.fillStyle = '#fff';
    ctx.fillRect(-43, -4, 6, 14); ctx.fillRect(-47, 0, 14, 6);
    ctx.beginPath(); ctx.arc(40, -6, 3.5, 0, Math.PI * 2); ctx.arc(36, 4, 3.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawStage1Item(ctx, item) {
  if (item.category === 'candy') drawCandy(ctx, item.variant);
  else if (item.category === 'ornament') drawOrnament(ctx, item.variant);
  else if (item.category === 'toy') drawToy(ctx, item.variant);
  else if (item.category === 'miniChar') drawMiniChar(ctx, item.variant);
  else if (item.category === 'giftBox') drawGiftBox(ctx, item.variant);
  else if (item.category === 'santaDecor') drawSantaDecor(ctx, item.variant);
  else if (item.category === 'powerup') drawPowerUp(ctx, item.mult);
}

// ---------- STOCKING PAIR CATCHER ----------
export function drawStockingPair(ctx, x, y, width, mult = 1, pulse = 0) {
  ctx.save();
  ctx.translate(x, y);
  if (mult > 1) {
    const glow = ctx.createRadialGradient(0, 0, width * 0.18, 0, 0, width * 0.62);
    glow.addColorStop(0, mult === 3 ? 'rgba(255,64,129,0.42)' : 'rgba(255,213,79,0.42)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.ellipse(0, 0, width * 0.62, 34, 0, 0, Math.PI * 2); ctx.fill();
  }

  const half = width * 0.44;
  // Subtle festive ribbon connecting the pair of stockings
  ctx.strokeStyle = '#ffd54f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-half + 6, -6);
  ctx.quadraticCurveTo(0, 6 + Math.sin(pulse) * 1.5, half - 6, -6);
  ctx.stroke();

  // Compact left and right stockings
  const drawOne = (ox, flip) => {
    ctx.save();
    ctx.translate(ox, 0);
    ctx.scale(flip * 0.72, 0.72);
    ctx.fillStyle = '#d32f2f';
    ctx.strokeStyle = '#7f0000';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-13, -10, 26, 34, 8);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(-13, 13, 35, 17, 8);
    ctx.fill(); ctx.stroke();
    // White fluffy cuff
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-16, -15, 32, 11, 5.5);
    ctx.fill();
    // Heel gold dot
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath(); ctx.arc(14, 21.5, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  // Catch net bar when x2 or x3 is active
  if (mult > 1) {
    ctx.fillStyle = 'rgba(255, 248, 225, 0.32)';
    ctx.strokeStyle = mult === 3 ? '#ff4081' : '#ffd54f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-half + 4, -10, (half - 4) * 2, 18, 9);
    ctx.fill(); ctx.stroke();
  }

  drawOne(-half + 9, -1);
  drawOne(half - 9, 1);

  if (mult > 1) {
    ctx.fillStyle = mult === 3 ? '#c2185b' : '#e65100';
    ctx.font = '800 11px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`x${mult}`, 0, 3);
  }
  ctx.restore();
}

// ---------- FULL SLEIGH + 2 REINDEER + SANTA ----------
export function drawReindeer(ctx, x, y, scale, furColor, antlerStyle, eyeStyle, phase = 0, facingRight = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facingRight ? scale : -scale, scale);
  const legSwing = Math.sin(phase) * 0.38;

  // Antlers
  ctx.strokeStyle = antlerStyle === 'sparkle' ? '#ffd54f' : '#5d4037';
  ctx.lineWidth = antlerStyle === 'wide' ? 3.5 : 2.6;
  ctx.lineCap = 'round';
  const antH = antlerStyle === 'royal' || antlerStyle === 'wide' ? 28 : antlerStyle === 'short' ? 16 : 22;
  ctx.beginPath();
  ctx.moveTo(14, -22); ctx.lineTo(10, -22 - antH);
  ctx.moveTo(12, -22 - antH * 0.45); ctx.lineTo(2, -22 - antH * 0.8);
  if (antlerStyle === 'royal' || antlerStyle === 'wide') {
    ctx.moveTo(11, -22 - antH * 0.7); ctx.lineTo(22, -22 - antH * 0.95);
  }
  ctx.stroke();

  // Legs
  ctx.strokeStyle = furColor;
  ctx.lineWidth = 5;
  ctx.save(); ctx.translate(-12, 6); ctx.rotate(-legSwing);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 18); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(10, 6); ctx.rotate(legSwing);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 18); ctx.stroke(); ctx.restore();

  // Body & tail
  ctx.fillStyle = furColor;
  ctx.beginPath(); ctx.ellipse(0, 0, 20, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-20, -4, 4, 0, Math.PI * 2); ctx.fill();
  // Neck & head
  ctx.beginPath(); ctx.ellipse(16, -12, 7, 12, 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(22, -20, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
  // Eye
  ctx.fillStyle = eyeStyle === 'star' ? '#fbc02d' : '#1c2b3a';
  if (eyeStyle === 'wink') {
    ctx.strokeStyle = '#1c2b3a'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(19, -21); ctx.lineTo(24, -21); ctx.stroke();
  } else if (eyeStyle === 'happy') {
    ctx.strokeStyle = '#1c2b3a'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(21, -20, 2.5, Math.PI, 0); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(22, -21, 2.2, 0, Math.PI * 2); ctx.fill();
    if (eyeStyle === 'sparkle') {
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(23, -22, 0.9, 0, Math.PI * 2); ctx.fill();
    }
  }
  // Red nose
  ctx.fillStyle = '#e53935';
  ctx.beginPath(); ctx.arc(33, -19, 3.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawCustomSleighSet(ctx, x, y, scale, cfg, phase = 0) {
  const sleigh = S2_SLEIGH_STYLES[cfg.sleighIdx] || S2_SLEIGH_STYLES[0];
  const treeH = S2_TREE_HEIGHTS[cfg.treeIdx] || S2_TREE_HEIGHTS[1];
  const face = S2_SANTA_FACES[cfg.faceIdx] || S2_SANTA_FACES[0];
  const hat = S2_SANTA_HATS[cfg.hatIdx] || S2_SANTA_HATS[0];
  const coat = S2_SANTA_COATS[cfg.coatIdx] || S2_SANTA_COATS[0];
  const scarf = S2_SCARVES[cfg.scarfIdx] || S2_SCARVES[0];
  const boot = S2_SANTA_BOOTS[cfg.bootIdx] || S2_SANTA_BOOTS[0];
  const antler = S2_ANTLERS[cfg.antlerIdx] || S2_ANTLERS[0];
  const fur = S2_DEER_FURS[cfg.furIdx] || S2_DEER_FURS[0];
  const deerEye = S2_DEER_EYES[cfg.deerEyeIdx] || S2_DEER_EYES[0];

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Reins connecting sleigh to 2 reindeer
  ctx.strokeStyle = '#ffd54f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-2, -10);
  ctx.quadraticCurveTo(32, -2, 68, -14);
  ctx.moveTo(-2, -6);
  ctx.quadraticCurveTo(50, 4, 112, -14);
  ctx.stroke();

  // Two Reindeer pulling right
  drawReindeer(ctx, 56, 2, 0.85, fur.color, antler.style, deerEye.style, phase + 1.1, true);
  drawReindeer(ctx, 102, 0, 0.92, fur.color, antler.style, deerEye.style, phase, true);

  // Sleigh runner
  ctx.strokeStyle = sleigh.runner;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-88, 22);
  ctx.lineTo(14, 22);
  ctx.quadraticCurveTo(30, 22, 26, 2);
  ctx.stroke();

  // Bright cheerful gift sack on sleigh (no floating pine tree)
  ctx.save();
  ctx.fillStyle = '#f6c465';
  ctx.strokeStyle = '#d99834';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-48, -6, 20, 17, -0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Sack top cinch & bright red ribbon tie
  ctx.fillStyle = '#ffe082';
  ctx.beginPath();
  ctx.moveTo(-58, -18);
  ctx.lineTo(-42, -18);
  ctx.lineTo(-46, -26);
  ctx.lineTo(-54, -26);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e53935';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-58, -18);
  ctx.lineTo(-42, -18);
  ctx.stroke();
  ctx.restore();

  // Santa sitting in sleigh
  ctx.save();
  ctx.translate(-22, -16);
  // Boots
  ctx.fillStyle = boot.color;
  ctx.beginPath(); ctx.roundRect(10, 12, 16, 10, 4); ctx.fill();
  // Coat body
  ctx.fillStyle = coat.color;
  ctx.beginPath(); ctx.roundRect(-14, -8, 28, 30, 10); ctx.fill();
  ctx.fillStyle = coat.trim;
  ctx.fillRect(-14, 14, 28, 5);
  ctx.fillRect(-2, -8, 4, 26);
  // Scarf
  ctx.fillStyle = scarf.color;
  ctx.beginPath(); ctx.roundRect(-12, -10, 24, 7, 3); ctx.fill();
  ctx.fillStyle = scarf.stripe;
  ctx.fillRect(-6, -10, 4, 7); ctx.fillRect(4, -10, 4, 7);
  // Head
  ctx.fillStyle = face.skin;
  ctx.beginPath(); ctx.arc(0, -21, 13, 0, Math.PI * 2); ctx.fill();
  // Beard
  ctx.fillStyle = '#ffffff';
  const beardH = face.beard === 'long' ? 20 : face.beard === 'short' ? 10 : 14;
  ctx.beginPath(); ctx.ellipse(0, -14 + beardH * 0.25, 13, beardH * 0.65, 0, 0, Math.PI); ctx.fill();
  // Eyes & expressions
  ctx.fillStyle = '#1c2b3a';
  if (face.expr === 'wink') {
    ctx.beginPath(); ctx.arc(-4, -23, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1c2b3a'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(2, -23); ctx.lineTo(7, -23); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(-4.5, -23, 1.8, 0, Math.PI * 2); ctx.arc(4.5, -23, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  if (face.expr === 'glasses') {
    ctx.strokeStyle = '#fbc02d'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(-4.5, -23, 4, 0, Math.PI * 2); ctx.arc(4.5, -23, 4, 0, Math.PI * 2); ctx.stroke();
  }
  if (face.expr === 'blush') {
    ctx.fillStyle = 'rgba(244,143,177,0.75)';
    ctx.beginPath(); ctx.arc(-8, -19, 3, 0, Math.PI * 2); ctx.arc(8, -19, 3, 0, Math.PI * 2); ctx.fill();
  }
  // Hat
  ctx.fillStyle = hat.color;
  ctx.beginPath(); ctx.moveTo(-14, -28); ctx.quadraticCurveTo(-8, -50, -16, -42); ctx.lineTo(14, -28); ctx.closePath(); ctx.fill();
  ctx.fillStyle = hat.trim;
  ctx.beginPath(); ctx.roundRect(-15, -32, 30, 7, 3); ctx.fill();
  ctx.beginPath(); ctx.arc(-16, -43, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Sleigh body (front overlay)
  ctx.fillStyle = sleigh.body;
  ctx.beginPath();
  ctx.moveTo(-78, 16);
  ctx.lineTo(-78, -6);
  ctx.quadraticCurveTo(-48, 2, -26, 2);
  ctx.lineTo(4, -6);
  ctx.quadraticCurveTo(18, -6, 18, 16);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = sleigh.trim;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.restore();
}

// ---------- STAGE 2 BASE OBJECTS ----------
export function drawBlankSnowman(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Soft shadow
  ctx.fillStyle = 'rgba(13,43,69,0.14)';
  ctx.beginPath(); ctx.ellipse(0, 148, 108, 22, 0, 0, Math.PI * 2); ctx.fill();

  // Body sphere
  const bodyGrad = ctx.createRadialGradient(-30, 35, 16, 0, 58, 104);
  bodyGrad.addColorStop(0, '#ffffff');
  bodyGrad.addColorStop(0.75, '#f2f7fc');
  bodyGrad.addColorStop(1, '#cfe0ee');
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = '#b9cedf';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, 58, 98, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Head sphere
  const headGrad = ctx.createRadialGradient(-22, -92, 12, 0, -72, 72);
  headGrad.addColorStop(0, '#ffffff');
  headGrad.addColorStop(0.75, '#f4f9ff');
  headGrad.addColorStop(1, '#d2e2ef');
  ctx.fillStyle = headGrad;
  ctx.beginPath(); ctx.arc(0, -72, 68, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.restore();
}

export function drawPineTreeBase(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = 'rgba(13,43,69,0.16)';
  ctx.beginPath(); ctx.ellipse(0, 152, 106, 20, 0, 0, Math.PI * 2); ctx.fill();

  // Trunk
  ctx.fillStyle = '#6d4c41';
  ctx.beginPath(); ctx.roundRect(-20, 108, 40, 46, 5); ctx.fill();

  // 4 layered rich tiers
  const tiers = [
    { topY: -135, botY: -48, w: 62, c: '#2e7d32' },
    { topY: -86, botY: 10, w: 88, c: '#256c29' },
    { topY: -28, botY: 66, w: 112, c: '#1f5e23' },
    { topY: 22, botY: 118, w: 132, c: '#194f1d' },
  ];
  tiers.forEach(t => {
    ctx.fillStyle = t.c;
    ctx.beginPath();
    ctx.moveTo(0, t.topY);
    ctx.lineTo(-t.w, t.botY);
    ctx.quadraticCurveTo(0, t.botY + 14, t.w, t.botY);
    ctx.closePath();
    ctx.fill();
    // Subtle snow highlight along edge
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-t.w * 0.6, t.topY + (t.botY - t.topY) * 0.6);
    ctx.lineTo(-t.w, t.botY);
    ctx.stroke();
  });

  ctx.restore();
}

// ---------- STAGE 2 STICKER RENDERERS ----------
export function drawStage2Sticker(ctx, type, item, time = 0) {
  ctx.save();
  if (type === 'eye') {
    const drawOne = (ox, isRight) => {
      ctx.save();
      ctx.translate(ox, 0);
      ctx.fillStyle = item.color;
      if (item.style === 'happy') {
        ctx.strokeStyle = item.color; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(0, 2, 7, Math.PI, 0); ctx.stroke();
      } else if (item.style === 'wink' && isRight) {
        ctx.strokeStyle = item.color; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.stroke();
      } else if (item.style === 'sleepy') {
        ctx.strokeStyle = item.color; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(0, -2, 7, 0, Math.PI); ctx.stroke();
      } else if (item.style === 'star') {
        drawStarPath(ctx, 9, 4, 5); ctx.fill();
      } else if (item.style === 'heart') {
        drawHeart(ctx, 9, item.color);
      } else {
        ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
        if (item.style === 'sparkle') {
          ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(-2, -2, 2.5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(2.5, 2, 1.3, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    };
    drawOne(-14, false);
    drawOne(14, true);
  } else if (type === 'nose') {
    ctx.fillStyle = item.color;
    if (item.style === 'carrot' || item.style === 'carrotLong') {
      const len = item.style === 'carrotLong' ? 32 : 22;
      ctx.beginPath(); ctx.moveTo(-4, -6); ctx.lineTo(len, 0); ctx.lineTo(-4, 6); ctx.closePath(); ctx.fill();
    } else if (item.style === 'triangle') {
      drawStarPath(ctx, 11, 5, 5); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(0, 0, item.style === 'small' ? 6 : 9, 0, Math.PI * 2); ctx.fill();
    }
  } else if (type === 'mouth') {
    ctx.strokeStyle = item.color; ctx.fillStyle = item.color; ctx.lineWidth = 3; ctx.lineCap = 'round';
    if (item.style === 'smile') {
      ctx.beginPath(); ctx.arc(0, -4, 15, 0.2, Math.PI - 0.2); ctx.stroke();
    } else if (item.style === 'laugh') {
      ctx.beginPath(); ctx.arc(0, -4, 14, 0, Math.PI); ctx.closePath(); ctx.fill();
    } else if (item.style === 'pebble') {
      [-14, -7, 0, 7, 14].forEach((px, i) => {
        ctx.beginPath(); ctx.arc(px, Math.abs(i - 2) * -2.2 + 4, 3, 0, Math.PI * 2); ctx.fill();
      });
    } else if (item.style === 'wow') {
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.stroke();
    } else if (item.style === 'cat') {
      ctx.beginPath(); ctx.arc(-6, -2, 6, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.arc(6, -2, 6, 0, Math.PI); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(-10, 2); ctx.quadraticCurveTo(0, -3, 10, 2); ctx.stroke();
    }
  } else if (type === 'hat') {
    if (item.style === 'top') {
      ctx.fillStyle = item.color;
      ctx.beginPath(); ctx.roundRect(-24, -22, 48, 30, 4); ctx.fill();
      ctx.fillRect(-34, 4, 68, 9);
      ctx.fillStyle = item.accent; ctx.fillRect(-24, -3, 48, 7);
    } else if (item.style === 'santa') {
      ctx.fillStyle = item.color;
      ctx.beginPath(); ctx.moveTo(-28, 8); ctx.quadraticCurveTo(-8, -36, 26, -14); ctx.lineTo(28, 8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = item.accent;
      ctx.beginPath(); ctx.roundRect(-30, 4, 60, 12, 6); ctx.fill();
      ctx.beginPath(); ctx.arc(28, -14, 7, 0, Math.PI * 2); ctx.fill();
    } else if (item.style === 'elf') {
      ctx.fillStyle = item.color;
      ctx.beginPath(); ctx.moveTo(-28, 8); ctx.lineTo(0, -32); ctx.lineTo(28, 8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = item.accent;
      ctx.beginPath(); ctx.roundRect(-30, 4, 60, 10, 4); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -32, 6, 0, Math.PI * 2); ctx.fill();
    } else if (item.style === 'crown') {
      ctx.fillStyle = item.color;
      ctx.beginPath(); ctx.moveTo(-26, 10); ctx.lineTo(-28, -16); ctx.lineTo(-10, -2); ctx.lineTo(0, -22); ctx.lineTo(10, -2); ctx.lineTo(28, -16); ctx.lineTo(26, 10); ctx.closePath(); ctx.fill();
      ctx.fillStyle = item.accent;
      ctx.beginPath(); ctx.arc(0, -2, 4, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = item.color;
      ctx.beginPath(); ctx.arc(0, 4, 26, Math.PI, 0); ctx.fill();
      ctx.fillStyle = item.accent;
      ctx.beginPath(); ctx.roundRect(-29, 2, 58, 11, 5); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -24, 7, 0, Math.PI * 2); ctx.fill();
    }
  } else if (type === 'scarf') {
    ctx.fillStyle = item.color;
    ctx.beginPath(); ctx.roundRect(-40, -10, 80, 18, 8); ctx.fill();
    ctx.beginPath(); ctx.roundRect(14, 0, 18, 36, 6); ctx.fill();
    ctx.fillStyle = item.stripe;
    for (let sx = -28; sx <= 20; sx += 18) ctx.fillRect(sx, -10, 6, 18);
    ctx.fillRect(14, 14, 18, 5); ctx.fillRect(14, 26, 18, 5);
  } else if (type === 'star') {
    const s = item.scale || 1;
    ctx.scale(s, s);
    drawStarPath(ctx, 22, 10, item.points || 5);
    ctx.fillStyle = item.color; ctx.fill();
    ctx.strokeStyle = item.inner; ctx.lineWidth = 2; ctx.stroke();
  } else if (type === 'light') {
    if (item.kind === 'flake') {
      drawSnowflake(ctx, 18, item.color);
    } else {
      const pulse = 0.65 + 0.35 * Math.sin(time * 5 + (item.id.length * 1.7));
      const c = item.kind === 'ledMulti'
        ? `hsl(${(time * 90) % 360}, 95%, 62%)`
        : item.color;
      const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 18 * pulse);
      g.addColorStop(0, '#fff');
      g.addColorStop(0.45, c);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fill();
    }
  } else if (type === 'arm') {
    ctx.lineCap = 'round';
    if (item.style === 'candyArm') {
      ctx.strokeStyle = item.accent;
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(-26, 8); ctx.lineTo(24, -10); ctx.stroke();
      ctx.strokeStyle = item.color;
      ctx.lineWidth = 3.5;
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(-26, 8); ctx.lineTo(24, -10); ctx.stroke();
      ctx.setLineDash([]);
    } else {
      // Main branch arm
      ctx.strokeStyle = item.color;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-26, 10);
      ctx.lineTo(22, -10);
      ctx.stroke();
      // Twigs
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(10, -5); ctx.lineTo(18, -18);
      ctx.moveTo(14, -7); ctx.lineTo(26, -3);
      ctx.stroke();
      if (item.style === 'twigSnow') {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-10, 1); ctx.lineTo(10, -7); ctx.stroke();
      } else if (item.style === 'mitten') {
        ctx.fillStyle = item.accent;
        ctx.beginPath(); ctx.ellipse(22, -10, 9, 7, -0.35, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(15, -16, 4, 5, -0.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(14, -7, 5, 3.5, 1.1, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (type === 'text') {
    const txt = item.text || 'Merry Christmas!';
    ctx.font = '800 18px "Fredoka", sans-serif';
    const tw = ctx.measureText(txt).width;
    const pw = tw + 22;
    const ph = 32;
    ctx.fillStyle = item.bg || 'rgba(255,255,255,0.9)';
    ctx.strokeStyle = item.border || '#ffd54f';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = item.color || '#c62828';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(txt, 0, 1);
  } else if (type === 'groundTree') {
    const s = item.scale || 1;
    ctx.scale(s, s);
    // Trunk
    ctx.fillStyle = '#6d4c41';
    ctx.beginPath(); ctx.roundRect(-5, 16, 10, 14, 2); ctx.fill();
    // Foliage tiers
    ctx.fillStyle = item.dark || '#1b5e20';
    ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(-24, 18); ctx.lineTo(24, 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = item.color || '#2e7d32';
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(-19, -2); ctx.lineTo(19, -2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(-13, -18); ctx.lineTo(13, -18); ctx.closePath(); ctx.fill();
    if (item.snow) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(-7, -30); ctx.lineTo(7, -30); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-12, -16); ctx.quadraticCurveTo(0, -12, 12, -16); ctx.lineTo(8, -11); ctx.quadraticCurveTo(0, -8, -8, -11); ctx.closePath(); ctx.fill();
    }
    if (item.star) {
      ctx.save(); ctx.translate(0, -44);
      drawStarPath(ctx, 8, 3.5, 5);
      ctx.fillStyle = '#ffd54f'; ctx.fill();
      ctx.restore();
    }
  } else if (type === 'house') {
    if (item.kind === 'igloo') {
      ctx.fillStyle = item.wall;
      ctx.strokeStyle = '#90caf9'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 12, 26, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e5b8c';
      ctx.beginPath(); ctx.arc(0, 12, 11, Math.PI, 0); ctx.closePath(); ctx.fill();
    } else {
      // Chimney
      ctx.fillStyle = '#795548';
      ctx.fillRect(10, -24, 9, 16);
      // Walls
      ctx.fillStyle = item.wall;
      ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(-24, -6, 48, 30, 3); ctx.fill(); ctx.stroke();
      // Roof
      ctx.fillStyle = item.roof;
      ctx.beginPath();
      ctx.moveTo(-30, -4);
      ctx.lineTo(0, -28);
      ctx.lineTo(30, -4);
      ctx.closePath();
      ctx.fill();
      // Snow cap on roof
      if (item.snow) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-29, -4); ctx.lineTo(0, -28); ctx.lineTo(29, -4); ctx.stroke();
      }
      // Door
      ctx.fillStyle = item.door;
      ctx.beginPath(); ctx.roundRect(-7, 6, 14, 18, [6, 6, 0, 0]); ctx.fill();
      // Warm glowing windows
      ctx.fillStyle = '#ffe082';
      ctx.strokeStyle = '#5d4037'; ctx.lineWidth = 1.2;
      ctx.fillRect(-19, 4, 9, 9); ctx.strokeRect(-19, 4, 9, 9);
      ctx.fillRect(10, 4, 9, 9); ctx.strokeRect(10, 4, 9, 9);
      if (item.kind === 'ginger') {
        ctx.fillStyle = '#e53935';
        ctx.beginPath(); ctx.arc(0, -14, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#4caf50';
        ctx.beginPath(); ctx.arc(-9, -9, 3, 0, Math.PI * 2); ctx.arc(9, -9, 3, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (type === 'cardMini') {
    ctx.fillStyle = '#fff8e1';
    ctx.strokeStyle = '#d32f2f'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(-20, -14, 40, 28, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c62828';
    ctx.beginPath(); ctx.moveTo(-18, -12); ctx.lineTo(0, 4); ctx.lineTo(18, -12); ctx.stroke();
    ctx.fillStyle = '#2e7d32'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('NOEL', 0, 10);
  } else if (type === 'candy') {
    drawCandy(ctx, item);
  } else if (type === 'ornament') {
    drawOrnament(ctx, item);
  } else if (type === 'toy') {
    drawToy(ctx, item);
  } else if (type === 'miniChar') {
    drawMiniChar(ctx, item);
  } else if (type === 'giftBox') {
    drawGiftBox(ctx, item);
  } else if (type === 'santaDecor') {
    drawSantaDecor(ctx, item);
  }
  ctx.restore();
}
