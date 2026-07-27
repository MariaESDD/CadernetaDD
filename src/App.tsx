import React, { useState, useEffect } from 'react';
import { Sticker, AlbumSettings, BackupSnapshot } from './types';
import {
  loadStickers,
  saveStickers,
  loadSettings,
  saveSettings,
  loadBackups,
  createAutoBackup,
  restoreBackup,
  exportBackupJSON,
  parseImportJSON,
} from './utils/storage';
import { soundManager } from './utils/sound';

import { Header } from './components/Header';
import { CoverView } from './components/CoverView';
import { BookSpreadView } from './components/BookSpreadView';
import { StickerFormModal } from './components/StickerFormModal';
import { StickerDetailModal } from './components/StickerDetailModal';
import { PasswordModal } from './components/PasswordModal';
import { CoverEditModal } from './components/CoverEditModal';
import { BackupModal } from './components/BackupModal';

export default function App() {
  const [stickers, setStickers] = useState<Sticker[]>(() => loadStickers());
  const [settings, setSettings] = useState<AlbumSettings>(() => loadSettings());
  const [backups, setBackups] = useState<BackupSnapshot[]>(() => loadBackups());

  const [isBookOpen, setIsBookOpen] = useState<boolean>(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Modals state
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordModalTitle, setPasswordModalTitle] = useState('');
  const [passwordModalDesc, setPasswordModalDesc] = useState('');
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const [isStickerFormOpen, setIsStickerFormOpen] = useState(false);
  const [editingSticker, setEditingSticker] = useState<Sticker | null>(null);

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [viewingSticker, setViewingSticker] = useState<Sticker | null>(null);

  const [isCoverEditOpen, setIsCoverEditOpen] = useState(false);
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);

  // Auto-backup helper
  const updateStickersWithBackup = (newStickers: Sticker[]) => {
    setStickers(newStickers);
    saveStickers(newStickers, true);
    setBackups(loadBackups());
  };

  const updateSettingsWithBackup = (newSettings: AlbumSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
    createAutoBackup(stickers, newSettings, 'Alteração de Definições');
    setBackups(loadBackups());
  };

  // Sound toggle
  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundManager.setEnabled(next);
  };

  // Protected Action Wrapper
  const executeProtectedAction = (action: () => void, title?: string, desc?: string) => {
    if (isUnlocked) {
      action();
    } else {
      setPasswordModalTitle(title || 'Ação Protegida por Palavra-Passe');
      setPasswordModalDesc(desc || 'Introduza a palavra-passe do administrador para continuar.');
      setPendingAction(() => action);
      setIsPasswordModalOpen(true);
    }
  };

  // Password modal success
  const handlePasswordSuccess = () => {
    setIsUnlocked(true);
    setIsPasswordModalOpen(false);
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
  };

  // Sticker Add / Edit
  const handleOpenAddSticker = () => {
    executeProtectedAction(
      () => {
        setEditingSticker(null);
        setIsStickerFormOpen(true);
      },
      'Adicionar Novo Cromo',
      'Apenas o administrador com palavra-passe pode adicionar cromos.'
    );
  };

  const handleOpenEditSticker = (sticker: Sticker) => {
    executeProtectedAction(
      () => {
        setEditingSticker(sticker);
        setIsStickerFormOpen(true);
      },
      `Editar Cromo #${sticker.number}`,
      'Apenas o administrador com palavra-passe pode editar cromos.'
    );
  };

  const handleDeleteSticker = (sticker: Sticker) => {
    executeProtectedAction(
      () => {
        if (window.confirm(`Tem a certeza que deseja eliminar o cromo #${sticker.number} (${sticker.title})?`)) {
          const filtered = stickers.filter((s) => s.id !== sticker.id);
          updateStickersWithBackup(filtered);
          soundManager.playStickerSound();
        }
      },
      `Eliminar Cromo #${sticker.number}`,
      'Acção irreversível protegida por palavra-passe.'
    );
  };

  const handleSaveSticker = (stickerData: Partial<Sticker>) => {
    let updated: Sticker[];
    if (editingSticker) {
      // Edit existing
      updated = stickers.map((s) => (s.id === editingSticker.id ? ({ ...s, ...stickerData } as Sticker) : s));
    } else {
      // Add new
      const newSticker: Sticker = {
        id: 'cromo-' + Date.now(),
        number: stickerData.number || stickers.length + 1,
        title: stickerData.title || 'Novo Cromo',
        legend: stickerData.legend || '',
        orientation: stickerData.orientation || 'vertical',
        imageUrl: stickerData.imageUrl || 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=600&q=80',
        isStuck: stickerData.isStuck ?? true,
        category: stickerData.category || 'Geral',
        rarity: stickerData.rarity || 'normal',
        createdAt: Date.now(),
        stuckAt: stickerData.isStuck ? Date.now() : undefined,
      };
      updated = [...stickers, newSticker].sort((a, b) => a.number - b.number);
    }

    updateStickersWithBackup(updated);
    setIsStickerFormOpen(false);
    setEditingSticker(null);
  };

  // Glue empty sticker
  const handleGlueSticker = (sticker: Sticker) => {
    if (!sticker.isStuck) {
      executeProtectedAction(() => {
        const updated = stickers.map((s) =>
          s.id === sticker.id ? { ...s, isStuck: true, stuckAt: Date.now() } : s
        );
        updateStickersWithBackup(updated);
        soundManager.playStickerSound();
      }, 'Colar Cromo na Caderneta', 'Introduza a palavra-passe para colar este cromo.');
    }
  };

  // Rotate sticker orientation (horizontal <-> vertical)
  const handleRotateSticker = (sticker: Sticker) => {
    executeProtectedAction(() => {
      const nextOrientation = sticker.orientation === 'horizontal' ? 'vertical' : 'horizontal';
      const updated = stickers.map((s) =>
        s.id === sticker.id ? { ...s, orientation: nextOrientation } : s
      );
      updateStickersWithBackup(updated);
      soundManager.playStickerSound();
      if (viewingSticker && viewingSticker.id === sticker.id) {
        setViewingSticker({ ...viewingSticker, orientation: nextOrientation });
      }
    }, `Rodar Cromo #${sticker.number}`, 'Introduza a palavra-passe para alterar a orientação da imagem.');
  };

  // Edit Cover
  const handleOpenCoverEdit = () => {
    executeProtectedAction(
      () => {
        setIsCoverEditOpen(true);
      },
      'Personalizar Capa',
      'Introduza a palavra-passe para alterar o título e imagem de capa.'
    );
  };

  const handleSaveCoverSettings = (newSettingsPartial: Partial<AlbumSettings>) => {
    const updatedSettings = { ...settings, ...newSettingsPartial };
    updateSettingsWithBackup(updatedSettings);
    setIsCoverEditOpen(false);
  };

  // Restore Backups
  const handleRestoreSnapshot = (snapshot: BackupSnapshot) => {
    executeProtectedAction(() => {
      const restored = restoreBackup(snapshot);
      setStickers(restored.stickers);
      setSettings(restored.settings);
      setBackups(loadBackups());
    }, 'Restaurar Cópia de Segurança', 'Introduza a palavra-passe para restaurar a cópia.');
  };

  const handleImportJSON = (jsonText: string) => {
    executeProtectedAction(() => {
      const restored = parseImportJSON(jsonText);
      saveStickers(restored.stickers, false);
      saveSettings(restored.settings);
      setStickers(restored.stickers);
      setSettings(restored.settings);
      createAutoBackup(restored.stickers, restored.settings, 'Importação de Ficheiro JSON');
      setBackups(loadBackups());
    }, 'Importar Ficheiro de Cópia', 'Introduza a palavra-passe para carregar ficheiro externo.');
  };

  const nextAvailableNumber = stickers.length > 0 ? Math.max(...stickers.map((s) => s.number)) + 1 : 1;

  return (
    <div className="min-h-screen bg-[#183968] font-sans text-white selection:bg-[#d3af37] selection:text-[#132c54] flex flex-col">
      {/* Header Bar */}
      <Header
        settings={settings}
        isUnlocked={isUnlocked}
        isBookOpen={isBookOpen}
        onLockToggleClick={() => {
          if (isUnlocked) {
            setIsUnlocked(false);
          } else {
            executeProtectedAction(() => setIsUnlocked(true), 'Modo de Edição', 'Desbloquear sessão de gestão');
          }
        }}
        onOpenBookToggle={() => setIsBookOpen(!isBookOpen)}
        onOpenBackupsClick={() => setIsBackupModalOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onLoginAdminClick={() => {
          executeProtectedAction(
            () => setIsUnlocked(true),
            'Login de Administrador',
            'Introduza a palavra-passe do Administrador para aceder a todas as permissões de gestão (adicionar, editar, colar e eliminar cromos).'
          );
        }}
      />

      {/* Main Container */}
      <main className="flex-1 pb-12">
        {!isBookOpen ? (
          <CoverView
            settings={settings}
            stickers={stickers}
            onOpenBook={() => setIsBookOpen(true)}
            onEditCoverClick={handleOpenCoverEdit}
            isUnlocked={isUnlocked}
            onLockToggleClick={() => {
              if (isUnlocked) {
                setIsUnlocked(false);
              } else {
                executeProtectedAction(() => setIsUnlocked(true), 'Entrar como Administrador', 'Desbloqueie para gerir cromos');
              }
            }}
          />
        ) : (
          <BookSpreadView
            stickers={stickers}
            settings={settings}
            isUnlocked={isUnlocked}
            onCloseBook={() => setIsBookOpen(false)}
            onAddStickerClick={handleOpenAddSticker}
            onGlueSticker={handleGlueSticker}
            onEditSticker={handleOpenEditSticker}
            onDeleteSticker={handleDeleteSticker}
            onRotateSticker={handleRotateSticker}
            onViewSticker={(sticker) => {
              setViewingSticker(sticker);
              setIsDetailModalOpen(true);
            }}
            onLockToggleClick={() => {
              if (isUnlocked) {
                setIsUnlocked(false);
              } else {
                executeProtectedAction(() => setIsUnlocked(true), 'Desbloquear Edição', 'Insira a palavra-passe');
              }
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#d3af37]/20 bg-[#0d1e38] py-6 text-center text-xs text-blue-100">
        <div className="mx-auto max-w-7xl px-4 flex items-center justify-center">
          <p>© 2025 Caderneta DD — Colecção Digital de Cromos</p>
        </div>
      </footer>

      {/* MODALS */}
      <PasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => {
          setIsPasswordModalOpen(false);
          setPendingAction(null);
        }}
        onSuccess={handlePasswordSuccess}
        title={passwordModalTitle}
        description={passwordModalDesc}
        currentPasswordHash={settings.passwordHash}
      />

      <StickerFormModal
        isOpen={isStickerFormOpen}
        onClose={() => {
          setIsStickerFormOpen(false);
          setEditingSticker(null);
        }}
        onSave={handleSaveSticker}
        initialSticker={editingSticker}
        nextAvailableNumber={nextAvailableNumber}
      />

      <StickerDetailModal
        isOpen={isDetailModalOpen}
        sticker={viewingSticker}
        onClose={() => {
          setIsDetailModalOpen(false);
          setViewingSticker(null);
        }}
        onEditClick={handleOpenEditSticker}
        onDeleteClick={handleDeleteSticker}
        onRotateClick={handleRotateSticker}
      />

      <CoverEditModal
        isOpen={isCoverEditOpen}
        onClose={() => setIsCoverEditOpen(false)}
        onSave={handleSaveCoverSettings}
        settings={settings}
      />

      <BackupModal
        isOpen={isBackupModalOpen}
        onClose={() => setIsBackupModalOpen(false)}
        backups={backups}
        onRestore={handleRestoreSnapshot}
        onExportJSON={() => exportBackupJSON(stickers, settings)}
        onImportJSON={handleImportJSON}
      />
    </div>
  );
}
