const CASSEROLE_ICON = '/icons/pastitsio-moussaka.png';

const FOOD_ICON_MAP: Record<string, string> = {
  pastitsio: CASSEROLE_ICON,
  moussaka: CASSEROLE_ICON,
  'v moussaka': CASSEROLE_ICON,
  'vegan moussaka': CASSEROLE_ICON,
  potatoes: '/icons/potatoes.png',
  chicken: '/icons/chicken.png',
  lamb: '/icons/lamb.png',
  rice: '/icons/rice.png',
  beans: '/icons/beans.png',
  dolmades: '/icons/dolmades.png',
  'orzo pasta': '/icons/orzo.png',
  orzo: '/icons/orzo.png',
  'fish - plaki': '/icons/fish-plaki.png',
  'fish plaki': '/icons/fish-plaki.png',
  plaki: '/icons/fish-plaki.png',
};

export const PLATE_ICON = '/icons/plate.png';
export const KOSTA_ICON = '/kosta.png';

export function getFoodIconSrc(name: string): string {
  const key = name.trim().toLowerCase();
  if (FOOD_ICON_MAP[key]) return FOOD_ICON_MAP[key];
  // Match variants like "V Moussaka", "Vegan Moussaka", etc.
  if (key.includes('moussaka') || key.includes('pastitsio')) return CASSEROLE_ICON;
  return PLATE_ICON;
}
