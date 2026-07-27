import { AlbumSettings, BackupSnapshot, Sticker } from '../types';

const STORAGE_KEY_STICKERS = 'caderneta_dd_stickers_v2';
const STORAGE_KEY_SETTINGS = 'caderneta_dd_settings_v2';
const STORAGE_KEY_BACKUPS = 'caderneta_dd_backups_v2';

export const DEFAULT_PASSWORD = '1234';

export const DEFAULT_SETTINGS: AlbumSettings = {
  title: 'Caderneta DD',
  subtitle: 'Edição Especial de Coleccionador',
  coverImageUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1000&q=80',
  themeColor: 'leather-amber',
  passwordHash: DEFAULT_PASSWORD,
  isPasswordSet: true,
  totalSlots: 50,
  autoBackupEnabled: true,
  lastBackupAt: Date.now(),
};

const createInitial50Stickers = (): Sticker[] => {
  const base: Sticker[] = [
    {
      id: 'cromo-1',
      number: 1,
      title: 'Emblema Oficial DD',
      legend: 'O brasão da nossa equipa lendária e inesquecível.',
      orientation: 'vertical',
      imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
      isStuck: true,
      category: 'Geral',
      rarity: 'gold',
      createdAt: Date.now() - 86400000 * 5,
      stuckAt: Date.now() - 86400000 * 4,
    },
    {
      id: 'cromo-2',
      number: 2,
      title: 'Estádio Panorâmico',
      legend: 'Vista espectacular da nossa arena ao pôr do sol.',
      orientation: 'horizontal',
      imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
      isStuck: true,
      category: 'Locais',
      rarity: 'normal',
      createdAt: Date.now() - 86400000 * 5,
      stuckAt: Date.now() - 86400000 * 3,
    },
    {
      id: 'cromo-3',
      number: 3,
      title: 'Capitão da Equipa',
      legend: 'Sempre focado e pronto a liderar o grupo rumo à vitória.',
      orientation: 'vertical',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
      isStuck: true,
      category: 'Equipa',
      rarity: 'silver',
      createdAt: Date.now() - 86400000 * 5,
      stuckAt: Date.now() - 86400000 * 2,
    },
    {
      id: 'cromo-4',
      number: 4,
      title: 'Golo Inesquecível',
      legend: 'O momento exacto em que a bola cruzou a linha de golo!',
      orientation: 'horizontal',
      imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
      isStuck: true,
      category: 'Momentos',
      rarity: 'special',
      createdAt: Date.now() - 86400000 * 5,
      stuckAt: Date.now() - 86400000 * 1,
    },
    {
      id: 'cromo-5',
      number: 5,
      title: 'Adeptos Apaixonados',
      legend: 'A claque a cantar do primeiro ao último minuto.',
      orientation: 'horizontal',
      imageUrl: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=800&q=80',
      isStuck: false,
      category: 'Adeptos',
      rarity: 'normal',
      createdAt: Date.now() - 86400000 * 4,
    },
    {
      id: 'cromo-6',
      number: 6,
      title: 'Mascote Oficial',
      legend: 'Animação garantida em todos os eventos da caderneta.',
      orientation: 'vertical',
      imageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=600&q=80',
      isStuck: true,
      category: 'Geral',
      rarity: 'silver',
      createdAt: Date.now() - 86400000 * 4,
      stuckAt: Date.now() - 86400000 * 1,
    },
    {
      id: 'cromo-7',
      number: 7,
      title: 'Troféu de Campeões',
      legend: 'A taça mais cobiçada de toda a época desportiva.',
      orientation: 'vertical',
      imageUrl: 'https://images.unsplash.com/photo-1569517282132-25d22f4573e6?auto=format&fit=crop&w=600&q=80',
      isStuck: false,
      category: 'Conquistas',
      rarity: 'gold',
      createdAt: Date.now() - 86400000 * 3,
    },
    {
      id: 'cromo-8',
      number: 8,
      title: 'Viagem de Estágio',
      legend: 'Bons momentos partilhados fora das quatro linhas.',
      orientation: 'horizontal',
      imageUrl: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80',
      isStuck: true,
      category: 'Viagens',
      rarity: 'normal',
      createdAt: Date.now() - 86400000 * 3,
      stuckAt: Date.now() - 86400000 * 1,
    },
    {
      id: 'cromo-9',
      number: 9,
      title: 'Celebrando a Vitória',
      legend: 'Festa no balneário após grande exibição.',
      orientation: 'horizontal',
      imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80',
      isStuck: false,
      category: 'Momentos',
      rarity: 'normal',
      createdAt: Date.now() - 86400000 * 2,
    },
    {
      id: 'cromo-10',
      number: 10,
      title: 'Treinador Principal',
      legend: 'Estrategista táctico responsável pelo sucesso da equipa.',
      orientation: 'vertical',
      imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      isStuck: true,
      category: 'Equipa',
      rarity: 'silver',
      createdAt: Date.now() - 86400000 * 2,
      stuckAt: Date.now() - 86400000 * 1,
    },
    {
      id: 'cromo-11',
      number: 11,
      title: 'A Camisola N.º 10',
      legend: 'Símbolo de magia e criatividade dentro do campo.',
      orientation: 'vertical',
      imageUrl: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=600&q=80',
      isStuck: false,
      category: 'Equipa',
      rarity: 'special',
      createdAt: Date.now() - 86400000 * 1,
    },
    {
      id: 'cromo-12',
      number: 12,
      title: 'Foto de Grupo Final',
      legend: 'A recordação perfeita para guardar para sempre.',
      orientation: 'horizontal',
      imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
      isStuck: true,
      category: 'Momentos',
      rarity: 'gold',
      createdAt: Date.now() - 86400000 * 1,
      stuckAt: Date.now(),
    },
  ];

  for (let i = 13; i <= 50; i++) {
    base.push({
      id: `cromo-${i}`,
      number: i,
      title: `Cromo #${i}`,
      legend: '',
      orientation: i % 2 === 0 ? 'horizontal' : 'vertical',
      imageUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=600&q=80',
      isStuck: false,
      category: 'Geral',
      rarity: 'normal',
      createdAt: Date.now(),
    });
  }

  return base;
};

export const INITIAL_STICKERS: Sticker[] = createInitial50Stickers();

// Read stickers from LocalStorage or default
export function loadStickers(): Sticker[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STICKERS);
    let loaded: Sticker[] = [];
    if (!raw) {
      loaded = INITIAL_STICKERS;
      saveStickers(loaded, false);
      return loaded;
    }
    loaded = JSON.parse(raw) as Sticker[];
    // Ensure at least 50 slots exist
    if (loaded.length < 50) {
      const existingNumbers = new Set(loaded.map((s) => s.number));
      for (let i = 1; i <= 50; i++) {
        if (!existingNumbers.has(i)) {
          loaded.push({
            id: `cromo-${i}`,
            number: i,
            title: `Cromo #${i}`,
            legend: '',
            orientation: i % 2 === 0 ? 'horizontal' : 'vertical',
            imageUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=600&q=80',
            isStuck: false,
            category: 'Geral',
            rarity: 'normal',
            createdAt: Date.now(),
          });
        }
      }
      loaded.sort((a, b) => a.number - b.number);
      saveStickers(loaded, false);
    }
    return loaded;
  } catch (err) {
    console.error('Erro ao carregar cromos do localStorage:', err);
    return INITIAL_STICKERS;
  }
}

// Save stickers to LocalStorage & auto-backup snapshot
export function saveStickers(stickers: Sticker[], triggerBackup: boolean = true): void {
  try {
    localStorage.setItem(STORAGE_KEY_STICKERS, JSON.stringify(stickers));
    if (triggerBackup) {
      createAutoBackup(stickers, loadSettings());
    }
  } catch (err) {
    console.error('Erro ao guardar cromos no localStorage:', err);
  }
}

// Read settings
export function loadSettings(): AlbumSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (!raw) {
      saveSettings(DEFAULT_SETTINGS);
      return DEFAULT_SETTINGS;
    }
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } as AlbumSettings;
  } catch (err) {
    console.error('Erro ao carregar configurações:', err);
    return DEFAULT_SETTINGS;
  }
}

// Save settings
export function saveSettings(settings: AlbumSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
  } catch (err) {
    console.error('Erro ao guardar configurações:', err);
  }
}

// Automatic Rolling Backups Management
export function loadBackups(): BackupSnapshot[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BACKUPS);
    if (!raw) return [];
    return JSON.parse(raw) as BackupSnapshot[];
  } catch (err) {
    console.error('Erro ao carregar cópias de segurança:', err);
    return [];
  }
}

export function createAutoBackup(stickers: Sticker[], settings: AlbumSettings, label?: string): BackupSnapshot {
  const backups = loadBackups();
  const now = Date.now();
  const stuckCount = stickers.filter(s => s.isStuck).length;

  const newBackup: BackupSnapshot = {
    id: 'backup-' + now,
    timestamp: now,
    label: label || `Cópia Automática (${new Date(now).toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })})`,
    stickersCount: stickers.length,
    stuckCount,
    data: {
      stickers,
      settings,
    },
  };

  // Keep last 12 snapshots
  const updatedBackups = [newBackup, ...backups].slice(0, 12);
  try {
    localStorage.setItem(STORAGE_KEY_BACKUPS, JSON.stringify(updatedBackups));
  } catch (e) {
    // If quota exceeded, slice more aggressively
    const slimmed = [newBackup, ...backups.slice(0, 3)];
    localStorage.setItem(STORAGE_KEY_BACKUPS, JSON.stringify(slimmed));
  }

  return newBackup;
}

// Restore from a snapshot
export function restoreBackup(snapshot: BackupSnapshot): { stickers: Sticker[]; settings: AlbumSettings } {
  saveStickers(snapshot.data.stickers, false);
  saveSettings(snapshot.data.settings);
  return snapshot.data;
}

// Export backup to JSON file download
export function exportBackupJSON(stickers: Sticker[], settings: AlbumSettings) {
  const payload = {
    app: 'Caderneta DD',
    version: '2.0',
    exportDate: new Date().toISOString(),
    settings,
    stickers,
    backups: loadBackups(),
  };

  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `caderneta_dd_copia_seguranca_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

// Import backup from JSON file
export function parseImportJSON(jsonText: string): { stickers: Sticker[]; settings: AlbumSettings } {
  const parsed = JSON.parse(jsonText);
  if (!parsed.stickers || !Array.isArray(parsed.stickers)) {
    throw new Error('Ficheiro de cópia de segurança inválido. Estrutura incorreta.');
  }
  const settings = parsed.settings ? { ...DEFAULT_SETTINGS, ...parsed.settings } : DEFAULT_SETTINGS;
  const stickers = parsed.stickers as Sticker[];
  return { stickers, settings };
}

// Check password
export function verifyPassword(inputPass: string, currentSettings: AlbumSettings): boolean {
  if (!currentSettings.passwordHash) return true; // Default open if no password
  return inputPass.trim() === currentSettings.passwordHash.trim();
}
