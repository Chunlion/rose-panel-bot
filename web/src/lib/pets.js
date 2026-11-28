// Shared Pixel Pet & Mini Turntable widget metadata & normalizers
// (used by both Cloudflare Worker config and React Mini App)

export const DEFAULT_PET_SPECIES = 'bunny';
export const DEFAULT_PET_WIDGET = 'auto';
export const DEFAULT_PET_TABS = ['profile', 'sites'];

export const PET_TAB_OPTIONS = [
  { id: 'profile', label: '名片' },
  { id: 'sites', label: '小站' },
  { id: 'probe', label: '探针' },
  { id: 'visitors', label: '访客' },
];

export const PET_TAB_IDS = PET_TAB_OPTIONS.map((t) => t.id);

export const PET_SPECIES_OPTIONS = [
  {
    id: 'bunny',
    name: '玫瑰小兔',
    emoji: '🐰',
    desc: '顶部滑块同款小兔，白天溜达晚上打盹',
  },
  {
    id: 'cat',
    name: '奶橘小猫',
    emoji: '🐱',
    desc: '圆脸翘尾慢踱步，夜里蜷成暖呼呼毛球',
  },
  {
    id: 'shiba',
    name: '元气小柴',
    emoji: '🐕',
    desc: '豆豆眉卷尾巴，听歌时会欢快摇尾巴',
  },
  {
    id: 'ghost',
    name: '星光小灵',
    emoji: '👻',
    desc: '柔和漂浮微微发光，深色模式氛围绝配',
  },
  {
    id: 'off',
    name: '不养宠物',
    emoji: '🎵',
    desc: '仅保留纯净唱片机（无歌单时自动隐藏）',
  },
];

export const PET_SPECIES_IDS = PET_SPECIES_OPTIONS.map((p) => p.id);

export const PET_WIDGET_OPTIONS = [
  {
    id: 'auto',
    name: '唱片机 + 小宠物',
    desc: '有歌单时合体展示迷你黑胶唱片机与小宠物，无歌单时显示宠物小花园',
  },
  {
    id: 'pet',
    name: '仅小宠物花园',
    desc: '不显示唱片机，专心在左下角和小站底部养一只会走动互动的小宠物',
  },
  {
    id: 'off',
    name: '关闭小组件',
    desc: '完全隐藏左下角唱片机与小宠物花园',
  },
];

export const PET_WIDGET_IDS = PET_WIDGET_OPTIONS.map((m) => m.id);

export function normalizePetSpecies(raw) {
  const val = String(raw || '').trim().toLowerCase();
  return PET_SPECIES_IDS.includes(val) ? val : DEFAULT_PET_SPECIES;
}

export function normalizePetWidget(raw) {
  const val = String(raw || '').trim().toLowerCase();
  return PET_WIDGET_IDS.includes(val) ? val : DEFAULT_PET_WIDGET;
}

export function normalizePetGreeting(raw) {
  return String(raw || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 48);
}

export function normalizePetTabs(raw) {
  if (!Array.isArray(raw)) return [...DEFAULT_PET_TABS];
  const seen = new Set();
  const out = [];
  for (const item of raw) {
    const id = String(item || '').trim().toLowerCase();
    if (PET_TAB_IDS.includes(id) && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

export function getPetSpeciesMeta(id) {
  const clean = normalizePetSpecies(id);
  return PET_SPECIES_OPTIONS.find((p) => p.id === clean) || PET_SPECIES_OPTIONS[0];
}
