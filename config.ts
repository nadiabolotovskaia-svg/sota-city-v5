export type ZoneColor = 'amber' | 'cyan' | 'gray';

export interface ZoneConfig {
  id: 'olympus' | 'neon' | 'starter';
  name: string;
  priceRub: number;
  total: number;
  color: ZoneColor;
  freeFirst?: boolean;
}

export const ZONES: ZoneConfig[] = [
  { id: 'olympus', name: 'Золотой Олимп', priceRub: 199, total: 126, color: 'amber' },
  { id: 'neon', name: 'Неоновый проспект', priceRub: 99, total: 1000, color: 'cyan' },
  { id: 'starter', name: 'Стартовый улей', priceRub: 29, freeFirst: true, total: 8873, color: 'gray' },
];

export const FACTIONS = ['Зумеры', 'Миллениалы', 'Поколение X+', 'Нейтральные'] as const;

export type Faction = (typeof FACTIONS)[number];

export const TELEGRAM_BOT_URL = 'https://t.me/your_bot';
