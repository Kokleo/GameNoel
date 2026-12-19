// Complete GameNoel Catalog
// Matches every category and minimum variant count in the specification.

export const LEVEL_TARGETS = {
  standard: 50,
  fast: 15,
};

export const LEVEL_TIMERS = {
  standard: 120,
  fast: 120,
};

export const LEVEL_DEFS = [
  {
    level: 1,
    name: 'Sweet Candy',
    target: 50,
    durationSec: 120, // 2 min
    categories: ['candy'],
    unlockText: 'Candy Canes & Treats unlocked!',
  },
  {
    level: 2,
    name: 'Sparkling Baubles',
    target: 60,
    durationSec: 180, // 3 min
    categories: ['candy', 'ornament'],
    unlockText: 'Glitter Ornaments unlocked!',
  },
  {
    level: 3,
    name: 'Toy Wonderland',
    target: 70,
    durationSec: 240, // 4 min
    categories: ['candy', 'ornament', 'toy'],
    unlockText: 'Toys, Bears & Bells unlocked!',
  },
  {
    level: 4,
    name: 'Snow & Reindeer',
    target: 80,
    durationSec: 300, // 5 min
    categories: ['candy', 'ornament', 'toy', 'miniChar'],
    unlockText: 'Mini Snowmen & Reindeer unlocked!',
  },
  {
    level: 5,
    name: 'Mystery Gift Boxes',
    target: 90,
    durationSec: 360, // 6 min
    categories: ['candy', 'ornament', 'toy', 'miniChar', 'giftBox'],
    unlockText: 'Mystery Gift Boxes unlocked!',
  },
  {
    level: 6,
    name: 'Santa Finale',
    target: 100,
    durationSec: 420, // 7 min
    categories: ['candy', 'ornament', 'toy', 'miniChar', 'giftBox', 'santaDecor'],
    unlockText: 'Santa & Sleigh Decor unlocked!',
  },
];

export const CATEGORY_META = {
  candy: { label: 'Candy', icon: '🍬', color: '#ff80ab' },
  ornament: { label: 'Ornaments', icon: '🔮', color: '#ffd54f' },
  toy: { label: 'Toys', icon: '🧸', color: '#80deea' },
  miniChar: { label: 'Friends', icon: '⛄', color: '#c5e1a5' },
  giftBox: { label: 'Boxes', icon: '🎁', color: '#ffab91' },
  santaDecor: { label: 'Santa', icon: '🎅', color: '#f48fb1' },
};

// Stage 1: ≥10 variants per category
export const CANDY_VARIANTS = [
  { id: 'candy_snowflake', name: 'Snow Candy', kind: 'snowflake', color: '#4fc3f7', accent: '#ffffff', size: 22 },
  { id: 'candy_cane_red', name: 'Red Cane', kind: 'cane', color: '#e53935', accent: '#ffffff', size: 24 },
  { id: 'candy_cane_green', name: 'Mint Cane', kind: 'cane', color: '#2e7d32', accent: '#fff59d', size: 22 },
  { id: 'candy_lollipop_pink', name: 'Pink Pop', kind: 'lollipop', color: '#ec407a', accent: '#ffffff', size: 24 },
  { id: 'candy_lollipop_rainbow', name: 'Swirl Pop', kind: 'lollipop', color: '#ff7043', accent: '#ffee58', size: 26 },
  { id: 'candy_cotton_pink', name: 'Pink Puff', kind: 'cotton', color: '#f48fb1', accent: '#fce4ec', size: 25 },
  { id: 'candy_cotton_blue', name: 'Blue Puff', kind: 'cotton', color: '#81d4fa', accent: '#e1f5fe', size: 23 },
  { id: 'candy_choco_dark', name: 'Choco', kind: 'choco', color: '#5d4037', accent: '#d7ccc8', size: 22 },
  { id: 'candy_choco_gold', name: 'Gold Choco', kind: 'choco', color: '#795548', accent: '#ffd54f', size: 24 },
  { id: 'candy_star_gold', name: 'Star Candy', kind: 'starCandy', color: '#ffd54f', accent: '#fff8e1', size: 24 },
  { id: 'candy_star_mint', name: 'Mint Star', kind: 'starCandy', color: '#26a69a', accent: '#e0f2f1', size: 22 },
  { id: 'candy_wrap_purple', name: 'Sweet Wrap', kind: 'wrapped', color: '#ab47bc', accent: '#f3e5f5', size: 22 },
];

export const ORNAMENT_VARIANTS = [
  { id: 'orn_red', name: 'Red Ball', color: '#e53935', accent: '#ffd54f', pattern: 'glitter', size: 22 },
  { id: 'orn_gold', name: 'Gold Ball', color: '#fbc02d', accent: '#fff9c4', pattern: 'stripe', size: 24 },
  { id: 'orn_blue', name: 'Blue Ball', color: '#1e88e5', accent: '#ffffff', pattern: 'snowflake', size: 22 },
  { id: 'orn_green', name: 'Green Ball', color: '#2e7d32', accent: '#fff59d', pattern: 'dots', size: 21 },
  { id: 'orn_purple', name: 'Plum Ball', color: '#8e24aa', accent: '#f8bbd0', pattern: 'glitter', size: 23 },
  { id: 'orn_pink', name: 'Pink Ball', color: '#ec407a', accent: '#ffffff', pattern: 'stripe', size: 20 },
  { id: 'orn_silver', name: 'Silver Ball', color: '#90a4ae', accent: '#ffffff', pattern: 'snowflake', size: 24 },
  { id: 'orn_orange', name: 'Amber Ball', color: '#fb8c00', accent: '#fff3e0', pattern: 'dots', size: 22 },
  { id: 'orn_cyan', name: 'Cyan Ball', color: '#00acc1', accent: '#e0f7fa', pattern: 'glitter', size: 25 },
  { id: 'orn_crimson', name: 'Crimson', color: '#ad1457', accent: '#ffd54f', pattern: 'snowflake', size: 23 },
  { id: 'orn_emerald', name: 'Emerald', color: '#00897b', accent: '#ffe082', pattern: 'stripe', size: 21 },
  { id: 'orn_rose', name: 'Rose Gold', color: '#f48fb1', accent: '#ffd54f', pattern: 'glitter', size: 24 },
];

export const TOY_VARIANTS = [
  { id: 'toy_bear_brown', name: 'Teddy', kind: 'bear', color: '#8d6e63', accent: '#ef5350', size: 26 },
  { id: 'toy_bear_white', name: 'Snow Bear', kind: 'bear', color: '#f5f5f5', accent: '#ec407a', size: 24 },
  { id: 'toy_doll_pink', name: 'Pink Doll', kind: 'doll', color: '#f48fb1', accent: '#ffd54f', size: 25 },
  { id: 'toy_doll_blue', name: 'Blue Doll', kind: 'doll', color: '#42a5f5', accent: '#fff59d', size: 25 },
  { id: 'toy_car_red', name: 'Red Car', kind: 'car', color: '#e53935', accent: '#ffeb3b', size: 26 },
  { id: 'toy_car_blue', name: 'Blue Car', kind: 'car', color: '#1e88e5', accent: '#80deea', size: 24 },
  { id: 'toy_tree_mini', name: 'Mini Tree', kind: 'miniTree', color: '#2e7d32', accent: '#ffd54f', size: 26 },
  { id: 'toy_tree_snow', name: 'Snow Tree', kind: 'miniTree', color: '#1b5e20', accent: '#ffffff', size: 24 },
  { id: 'toy_lantern_red', name: 'Lantern', kind: 'lantern', color: '#d32f2f', accent: '#ffd54f', size: 25 },
  { id: 'toy_lantern_gold', name: 'Gold Lamp', kind: 'lantern', color: '#f9a825', accent: '#fff9c4', size: 24 },
  { id: 'toy_drum', name: 'Toy Drum', kind: 'drum', color: '#c62828', accent: '#ffd54f', size: 24 },
  { id: 'toy_bell', name: 'Gold Bell', kind: 'bell', color: '#fbc02d', accent: '#e53935', size: 24 },
];

export const MINI_CHAR_VARIANTS = [
  { id: 'mc_snow_red', name: 'Snow Red', kind: 'snowman', hat: '#e53935', scarf: '#e53935', size: 26 },
  { id: 'mc_snow_blue', name: 'Snow Blue', kind: 'snowman', hat: '#1e88e5', scarf: '#42a5f5', size: 24 },
  { id: 'mc_snow_green', name: 'Snow Mint', kind: 'snowman', hat: '#2e7d32', scarf: '#66bb6a', size: 25 },
  { id: 'mc_snow_pink', name: 'Snow Pink', kind: 'snowman', hat: '#ec407a', scarf: '#f48fb1', size: 23 },
  { id: 'mc_snow_gold', name: 'Snow Gold', kind: 'snowman', hat: '#f9a825', scarf: '#ffd54f', size: 27 },
  { id: 'mc_deer_brown', name: 'Deer Brown', kind: 'reindeer', fur: '#8d6e63', nose: '#e53935', size: 26 },
  { id: 'mc_deer_caramel', name: 'Deer Cream', kind: 'reindeer', fur: '#c68b59', nose: '#d32f2f', size: 25 },
  { id: 'mc_deer_dark', name: 'Deer Cocoa', kind: 'reindeer', fur: '#5d4037', nose: '#ff5252', size: 24 },
  { id: 'mc_deer_snow', name: 'Deer Snow', kind: 'reindeer', fur: '#d7ccc8', nose: '#e53935', size: 26 },
  { id: 'mc_deer_gold', name: 'Deer Gold', kind: 'reindeer', fur: '#d4a359', nose: '#ff1744', size: 25 },
];

export const GIFT_BOX_COLORS = [
  { id: 'box_blue', colorName: 'Blue', boxColor: '#1e88e5', ribbon: '#ffd54f', prizes: ['robot'] },
  { id: 'box_red', colorName: 'Red', boxColor: '#e53935', ribbon: '#fff59d', prizes: ['ipad', 'iphone'] },
  { id: 'box_yellow', colorName: 'Gold', boxColor: '#fbc02d', ribbon: '#e53935', prizes: ['handheld'] },
];

export const PRIZE_META = {
  robot: { id: 'robot', name: 'Toy Robot', box: 'Blue Box', bonus: 150 },
  ipad: { id: 'ipad', name: 'Holiday iPad', box: 'Red Box', bonus: 180 },
  iphone: { id: 'iphone', name: 'Holiday iPhone', box: 'Red Box', bonus: 180 },
  handheld: { id: 'handheld', name: 'Game Console', box: 'Gold Box', bonus: 200 },
};

export const SANTA_DECOR_VARIANTS = [
  { id: 'sd_santa_classic', name: 'Santa Red', kind: 'santaMini', color: '#d32f2f', size: 27 },
  { id: 'sd_santa_gold', name: 'Santa Gold', kind: 'santaMini', color: '#f9a825', size: 26 },
  { id: 'sd_santa_green', name: 'Santa Elf', kind: 'santaMini', color: '#2e7d32', size: 25 },
  { id: 'sd_sleigh_red', name: 'Red Sleigh', kind: 'sleighMini', color: '#c62828', size: 28 },
  { id: 'sd_sleigh_gold', name: 'Gold Sleigh', kind: 'sleighMini', color: '#fbc02d', size: 28 },
  { id: 'sd_sleigh_blue', name: 'Blue Sleigh', kind: 'sleighMini', color: '#1565c0', size: 28 },
  { id: 'sd_wreath', name: 'Wreath', kind: 'wreath', color: '#2e7d32', size: 26 },
  { id: 'sd_stocking', name: 'Stocking', kind: 'stockingDecor', color: '#d32f2f', size: 25 },
  { id: 'sd_star_top', name: 'Star', kind: 'starTop', color: '#ffd54f', size: 26 },
  { id: 'sd_ribbon', name: 'Bow', kind: 'bowDecor', color: '#e53935', size: 24 },
];

// ============ STAGE 2 DECORATION CATALOG ============
export const S2_EYES = [
  { id: 'eye_happy', name: 'Happy', style: 'happy', color: '#1f2933' },
  { id: 'eye_cute', name: 'Sparkle', style: 'sparkle', color: '#0d47a1' },
  { id: 'eye_wink', name: 'Wink', style: 'wink', color: '#1f2933' },
  { id: 'eye_sleepy', name: 'Gentle', style: 'sleepy', color: '#37474f' },
  { id: 'eye_star', name: 'Star', style: 'star', color: '#f9a825' },
  { id: 'eye_heart', name: 'Heart', style: 'heart', color: '#e53935' },
];

export const S2_NOSES = [
  { id: 'nose_carrot', name: 'Carrot', style: 'carrot', color: '#fb8c00' },
  { id: 'nose_carrot_long', name: 'Long', style: 'carrotLong', color: '#f57c00' },
  { id: 'nose_red', name: 'Button', style: 'round', color: '#e53935' },
  { id: 'nose_pink', name: 'Pink', style: 'round', color: '#ec407a' },
  { id: 'nose_gold', name: 'Gold', style: 'triangle', color: '#fbc02d' },
  { id: 'nose_brown', name: 'Acorn', style: 'small', color: '#6d4c41' },
];

export const S2_MOUTHS = [
  { id: 'mouth_smile', name: 'Smile', style: 'smile', color: '#263238' },
  { id: 'mouth_laugh', name: 'Laugh', style: 'laugh', color: '#d32f2f' },
  { id: 'mouth_pebble', name: 'Pebble', style: 'pebble', color: '#37474f' },
  { id: 'mouth_wow', name: 'Wow', style: 'wow', color: '#c62828' },
  { id: 'mouth_cat', name: 'Cute', style: 'cat', color: '#4e342e' },
  { id: 'mouth_shy', name: 'Shy', style: 'shy', color: '#ec407a' },
];

export const S2_ARMS = [
  { id: 'arm_twig_classic', name: 'Twig', style: 'twig', color: '#6d4c41', accent: '#4e342e' },
  { id: 'arm_twig_snow', name: 'Snow Twig', style: 'twigSnow', color: '#5d4037', accent: '#ffffff' },
  { id: 'arm_mitten_red', name: 'Red Mitten', style: 'mitten', color: '#6d4c41', accent: '#d32f2f' },
  { id: 'arm_mitten_green', name: 'Green Mitt', style: 'mitten', color: '#6d4c41', accent: '#2e7d32' },
  { id: 'arm_mitten_blue', name: 'Blue Mitt', style: 'mitten', color: '#6d4c41', accent: '#1e88e5' },
  { id: 'arm_candy', name: 'Candy Arm', style: 'candyArm', color: '#e53935', accent: '#ffffff' },
];

export const S2_TEXT_STAMPS = [
  { id: 'txt_merry', name: 'Merry Xmas', text: 'Merry Christmas!', color: '#c62828', bg: 'rgba(255,255,255,0.88)', border: '#ffd54f' },
  { id: 'txt_noel', name: 'Happy Noel', text: 'Happy Noel ✨', color: '#1b5e20', bg: 'rgba(255,255,255,0.88)', border: '#66bb6a' },
  { id: 'txt_hohoho', name: 'Ho Ho Ho!', text: 'Ho Ho Ho! 🎅', color: '#b71c1c', bg: '#fff8e1', border: '#e53935' },
  { id: 'txt_joy', name: 'Joy & Peace', text: 'Joy & Peace', color: '#0d47a1', bg: 'rgba(255,255,255,0.9)', border: '#64b5f6' },
  { id: 'txt_snow', name: 'Let It Snow', text: 'Let It Snow ❄', color: '#1565c0', bg: 'rgba(227,242,253,0.92)', border: '#90caf9' },
  { id: 'txt_2027', name: 'New Year', text: 'Happy 2027! 🎉', color: '#e65100', bg: '#fffde7', border: '#ffd54f' },
];

export const S2_FINALE_TEXT_CHIPS = [
  { id: 'fin_2026', name: '2026', text: '2026', color: '#b71c1c', bg: '#fff8e1', border: '#ffd54f' },
  { id: 'fin_2027', name: '2027', text: '2027', color: '#0d47a1', bg: '#e3f2fd', border: '#64b5f6' },
  { id: 'fin_noel26', name: 'Noel 2026', text: 'Noel 2026 🎄', color: '#1b5e20', bg: '#e8f5e9', border: '#66bb6a' },
  { id: 'fin_peace', name: 'Peace', text: 'Peace & Love', color: '#6a1b9a', bg: '#f3e5f5', border: '#ce93d8' },
  { id: 'fin_wishes', name: 'Best Wishes', text: 'Best Wishes ✨', color: '#e65100', bg: '#fff3e0', border: '#ffb74d' },
  { id: 'fin_hugs', name: 'Warm Hugs', text: 'Warm Hugs ❤️', color: '#ad1457', bg: '#fce4ec', border: '#f48fb1' },
];

export const S2_GROUND_TREES = [
  { id: 'gt_classic', name: 'Pine', color: '#2e7d32', dark: '#1b5e20', snow: false, star: false, scale: 1.0 },
  { id: 'gt_snowy', name: 'Snow Pine', color: '#2e7d32', dark: '#1b5e20', snow: true, star: false, scale: 1.05 },
  { id: 'gt_star', name: 'Star Pine', color: '#388e3c', dark: '#1b5e20', snow: false, star: true, scale: 1.1 },
  { id: 'gt_blue', name: 'Frost Fir', color: '#00838f', dark: '#004d40', snow: true, star: true, scale: 1.0 },
  { id: 'gt_tall', name: 'Tall Fir', color: '#1b5e20', dark: '#0d3b12', snow: true, star: false, scale: 1.25 },
  { id: 'gt_mini', name: 'Small Pine', color: '#43a047', dark: '#2e7d32', snow: false, star: false, scale: 0.78 },
];

export const S2_HOUSES = [
  { id: 'hs_cabin', name: 'Cabin', wall: '#a16a3e', roof: '#c62828', snow: true, door: '#5d4037', kind: 'cabin' },
  { id: 'hs_ginger', name: 'Ginger', wall: '#c68b59', roof: '#ffffff', snow: true, door: '#e53935', kind: 'ginger' },
  { id: 'hs_blue', name: 'Blue Home', wall: '#e3f2fd', roof: '#1565c0', snow: true, door: '#f9a825', kind: 'cabin' },
  { id: 'hs_gold', name: 'Cottage', wall: '#fff8e1', roof: '#d84315', snow: true, door: '#2e7d32', kind: 'cabin' },
  { id: 'hs_barn', name: 'Red Barn', wall: '#c62828', roof: '#455a64', snow: true, door: '#fff8e1', kind: 'barn' },
  { id: 'hs_igloo', name: 'Igloo', wall: '#e8f4fc', roof: '#ffffff', snow: true, door: '#90caf9', kind: 'igloo' },
];

export const S2_HATS = [
  { id: 'hat_top_black', name: 'Top Hat', style: 'top', color: '#212121', accent: '#e53935' },
  { id: 'hat_santa_red', name: 'Santa', style: 'santa', color: '#d32f2f', accent: '#ffffff' },
  { id: 'hat_beanie_blue', name: 'Blue Knit', style: 'beanie', color: '#1e88e5', accent: '#bbdefb' },
  { id: 'hat_beanie_pink', name: 'Pink Knit', style: 'beanie', color: '#ec407a', accent: '#fce4ec' },
  { id: 'hat_top_green', name: 'Green Top', style: 'top', color: '#2e7d32', accent: '#ffd54f' },
  { id: 'hat_elf', name: 'Elf Hat', style: 'elf', color: '#388e3c', accent: '#ffd54f' },
  { id: 'hat_crown', name: 'Crown', style: 'crown', color: '#fbc02d', accent: '#e53935' },
  { id: 'hat_stripe', name: 'Holiday', style: 'beanie', color: '#c62828', accent: '#2e7d32' },
];

export const S2_SCARVES = [
  { id: 'scarf_red', name: 'Red', color: '#d32f2f', stripe: '#ffffff' },
  { id: 'scarf_green', name: 'Green', color: '#2e7d32', stripe: '#ffd54f' },
  { id: 'scarf_blue', name: 'Blue', color: '#1976d2', stripe: '#e3f2fd' },
  { id: 'scarf_gold', name: 'Gold', color: '#f9a825', stripe: '#fff8e1' },
  { id: 'scarf_pink', name: 'Pink', color: '#ec407a', stripe: '#ffffff' },
  { id: 'scarf_purple', name: 'Purple', color: '#8e24aa', stripe: '#f3e5f5' },
  { id: 'scarf_plaid', name: 'Plaid', color: '#b71c1c', stripe: '#1b5e20' },
  { id: 'scarf_mint', name: 'Mint', color: '#00897b', stripe: '#ffffff' },
];

// 10 distinct stars for Scene 2 Tree topper
export const S2_STARS = [
  { id: 'star_1', name: 'Big Gold', color: '#ffd54f', inner: '#fff9c4', points: 5, scale: 1.2 },
  { id: 'star_2', name: 'Mini Gold', color: '#fbc02d', inner: '#fffde7', points: 5, scale: 0.85 },
  { id: 'star_3', name: '8-Point', color: '#ffb300', inner: '#fff8e1', points: 8, scale: 1.15 },
  { id: 'star_4', name: 'Ruby', color: '#e53935', inner: '#ffcdd2', points: 5, scale: 1.05 },
  { id: 'star_5', name: 'Silver', color: '#cfd8dc', inner: '#ffffff', points: 6, scale: 1.1 },
  { id: 'star_6', name: 'Ice Blue', color: '#29b6f6', inner: '#e1f5fe', points: 6, scale: 1.0 },
  { id: 'star_7', name: 'Rose', color: '#ec407a', inner: '#fce4ec', points: 5, scale: 1.05 },
  { id: 'star_8', name: 'Violet', color: '#ab47bc', inner: '#f3e5f5', points: 8, scale: 1.1 },
  { id: 'star_9', name: 'Emerald', color: '#26a69a', inner: '#e0f2f1', points: 5, scale: 1.0 },
  { id: 'star_10', name: 'Diamond', color: '#fff176', inner: '#ffffff', points: 10, scale: 1.25 },
];

export const S2_LIGHTS = [
  { id: 'led_warm', name: 'Warm LED', kind: 'led', color: '#ffd54f' },
  { id: 'led_red', name: 'Red LED', kind: 'led', color: '#ff5252' },
  { id: 'led_blue', name: 'Blue LED', kind: 'led', color: '#40c4ff' },
  { id: 'led_green', name: 'Green LED', kind: 'led', color: '#69f0ae' },
  { id: 'led_pink', name: 'Pink LED', kind: 'led', color: '#ff80ab' },
  { id: 'led_multi', name: 'Rainbow', kind: 'ledMulti', color: '#ffeb3b' },
  { id: 'flake_white', name: 'Snow White', kind: 'flake', color: '#ffffff' },
  { id: 'flake_blue', name: 'Snow Blue', kind: 'flake', color: '#81d4fa' },
  { id: 'flake_silver', name: 'Snow Silver', kind: 'flake', color: '#cfd8dc' },
  { id: 'flake_gold', name: 'Snow Gold', kind: 'flake', color: '#ffe082' },
];

// Scene 3: Sleigh + 2 Reindeer + Santa + Tree customization
export const S2_SLEIGH_STYLES = [
  { id: 'sleigh_0', name: 'Royal Red', body: '#c62828', trim: '#ffd54f', runner: '#b0bec5', curve: 'classic' },
  { id: 'sleigh_1', name: 'Gold', body: '#f9a825', trim: '#fff8e1', runner: '#795548', curve: 'royal' },
  { id: 'sleigh_2', name: 'Frost', body: '#1565c0', trim: '#e1f5fe', runner: '#cfd8dc', curve: 'modern' },
  { id: 'sleigh_3', name: 'Pine', body: '#2e7d32', trim: '#ffd54f', runner: '#d7ccc8', curve: 'classic' },
  { id: 'sleigh_4', name: 'Plum', body: '#6a1b9a', trim: '#f8bbd0', runner: '#ffd54f', curve: 'royal' },
  { id: 'sleigh_5', name: 'Candy', body: '#d81b60', trim: '#ffffff', runner: '#f8bbd0', curve: 'modern' },
  { id: 'sleigh_6', name: 'Oak', body: '#6d4c41', trim: '#ffe082', runner: '#455a64', curve: 'classic' },
  { id: 'sleigh_7', name: 'Snow', body: '#eceff1', trim: '#e53935', runner: '#90a4ae', curve: 'royal' },
  { id: 'sleigh_8', name: 'Amber', body: '#ef6c00', trim: '#fff59d', runner: '#5d4037', curve: 'modern' },
  { id: 'sleigh_9', name: 'Jade', body: '#00695c', trim: '#ffe082', runner: '#cfd8dc', curve: 'royal' },
];

export const S2_TREE_HEIGHTS = [
  { id: 'tree_short', name: 'Short', scale: 0.72 },
  { id: 'tree_mid', name: 'Medium', scale: 1.0 },
  { id: 'tree_tall', name: 'Tall', scale: 1.32 },
];

export const S2_SANTA_FACES = [
  { id: 'face_0', name: 'Kind', beard: 'full', expr: 'happy', skin: '#ffdbac' },
  { id: 'face_1', name: 'Wink', beard: 'fluffy', expr: 'wink', skin: '#ffdbac' },
  { id: 'face_2', name: 'Laugh', beard: 'curly', expr: 'laugh', skin: '#f1c27d' },
  { id: 'face_3', name: 'Glasses', beard: 'full', expr: 'glasses', skin: '#ffdbac' },
  { id: 'face_4', name: 'Blush', beard: 'short', expr: 'blush', skin: '#ffe0bd' },
  { id: 'face_5', name: 'Long Beard', beard: 'long', expr: 'proud', skin: '#e0ac69' },
];

export const S2_SANTA_HATS = [
  { id: 'sh_0', name: 'Classic', color: '#d32f2f', trim: '#ffffff' },
  { id: 'sh_1', name: 'Gold Trim', color: '#c62828', trim: '#ffd54f' },
  { id: 'sh_2', name: 'Green', color: '#2e7d32', trim: '#ffffff' },
  { id: 'sh_3', name: 'Blue', color: '#1565c0', trim: '#e3f2fd' },
  { id: 'sh_4', name: 'Gold', color: '#f9a825', trim: '#fff8e1' },
  { id: 'sh_5', name: 'Purple', color: '#7b1fa2', trim: '#f3e5f5' },
  { id: 'sh_6', name: 'Pink', color: '#ec407a', trim: '#ffffff' },
  { id: 'sh_7', name: 'Silver', color: '#78909c', trim: '#ffffff' },
  { id: 'sh_8', name: 'Orange', color: '#ef6c00', trim: '#fff3e0' },
  { id: 'sh_9', name: 'Teal', color: '#00897b', trim: '#ffe082' },
];

export const S2_SANTA_COATS = [
  { id: 'sc_0', name: 'Red', color: '#d32f2f', trim: '#ffffff' },
  { id: 'sc_1', name: 'Crimson', color: '#b71c1c', trim: '#ffd54f' },
  { id: 'sc_2', name: 'Green', color: '#2e7d32', trim: '#ffffff' },
  { id: 'sc_3', name: 'Blue', color: '#1565c0', trim: '#e3f2fd' },
  { id: 'sc_4', name: 'Gold', color: '#f9a825', trim: '#fff8e1' },
  { id: 'sc_5', name: 'Purple', color: '#6a1b9a', trim: '#f3e5f5' },
  { id: 'sc_6', name: 'Pink', color: '#d81b60', trim: '#fce4ec' },
  { id: 'sc_7', name: 'White', color: '#cfd8dc', trim: '#e53935' },
  { id: 'sc_8', name: 'Orange', color: '#e65100', trim: '#ffe0b2' },
  { id: 'sc_9', name: 'Jade', color: '#00695c', trim: '#fff59d' },
];

export const S2_SANTA_BOOTS = [
  { id: 'sb_0', name: 'Black', color: '#212121' },
  { id: 'sb_1', name: 'Dark', color: '#4e342e' },
  { id: 'sb_2', name: 'Brown', color: '#8d6e63' },
  { id: 'sb_3', name: 'Red', color: '#c62828' },
  { id: 'sb_4', name: 'Gold', color: '#f9a825' },
  { id: 'sb_5', name: 'Blue', color: '#1565c0' },
  { id: 'sb_6', name: 'Green', color: '#2e7d32' },
  { id: 'sb_7', name: 'Purple', color: '#6a1b9a' },
  { id: 'sb_8', name: 'Silver', color: '#78909c' },
  { id: 'sb_9', name: 'Pink', color: '#ec407a' },
];

export const S2_ANTLERS = [
  { id: 'ant_0', name: 'Classic', style: 'classic' },
  { id: 'ant_1', name: 'Royal', style: 'royal' },
  { id: 'ant_2', name: 'Short', style: 'short' },
  { id: 'ant_3', name: 'Sparkle', style: 'sparkle' },
  { id: 'ant_4', name: 'Wide', style: 'wide' },
];

export const S2_DEER_FURS = [
  { id: 'fur_0', name: 'Chestnut', color: '#8d6e63' },
  { id: 'fur_1', name: 'Caramel', color: '#c68b59' },
  { id: 'fur_2', name: 'Cocoa', color: '#5d4037' },
  { id: 'fur_3', name: 'Snow', color: '#e0e0e0' },
  { id: 'fur_4', name: 'Bronze', color: '#d4a359' },
  { id: 'fur_5', name: 'Silver', color: '#90a4ae' },
  { id: 'fur_6', name: 'Blush', color: '#d7a9a3' },
];

export const S2_DEER_EYES = [
  { id: 'de_0', name: 'Round', style: 'round' },
  { id: 'de_1', name: 'Sparkle', style: 'sparkle' },
  { id: 'de_2', name: 'Happy', style: 'happy' },
  { id: 'de_3', name: 'Wink', style: 'wink' },
  { id: 'de_4', name: 'Star', style: 'star' },
];

export const DEFAULT_SLEIGH_CONFIG = {
  sleighIdx: 0,
  treeIdx: 1,
  faceIdx: 0,
  hatIdx: 0,
  coatIdx: 0,
  scarfIdx: 0,
  bootIdx: 0,
  antlerIdx: 0,
  furIdx: 0,
  deerEyeIdx: 0,
};
