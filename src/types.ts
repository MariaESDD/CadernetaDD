export type StickerOrientation = 'vertical' | 'horizontal';

export type StickerRarity = 'normal' | 'silver' | 'gold' | 'special';

export interface Sticker {
  id: string;
  number: number;
  title: string;
  legend: string; // Legenda
  orientation: StickerOrientation;
  imageUrl: string;
  isStuck: boolean; // Se está colado ou em falta
  category?: string;
  rarity: StickerRarity;
  createdAt: number;
  stuckAt?: number;
}

export interface AlbumSettings {
  title: string;
  subtitle: string;
  coverImageUrl: string;
  themeColor: 'leather-amber' | 'royal-blue' | 'emerald' | 'crimson' | 'dark-slate';
  passwordHash: string; // Plaintext or simple hash for local password check
  isPasswordSet: boolean;
  totalSlots: number;
  autoBackupEnabled: boolean;
  lastBackupAt?: number;
}

export interface BackupSnapshot {
  id: string;
  timestamp: number;
  label: string;
  stickersCount: number;
  stuckCount: number;
  data: {
    stickers: Sticker[];
    settings: AlbumSettings;
  };
}
