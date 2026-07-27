import React from 'react';
import { AlbumSettings } from '../types';
import { ShieldCheck, User, Key, Volume2, VolumeX, LogOut, Eye } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface HeaderProps {
  settings: AlbumSettings;
  isUnlocked: boolean;
  isBookOpen: boolean;
  onLockToggleClick: () => void;
  onOpenBookToggle: () => void;
  onOpenBackupsClick: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onLoginAdminClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  isUnlocked,
  isBookOpen,
  onLockToggleClick,
  onOpenBookToggle,
  onOpenBackupsClick,
  soundEnabled,
  onToggleSound,
  onLoginAdminClick,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#d3af37]/30 bg-[#2b74c1] text-white shadow-lg backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-4 py-2.5">
        
        {/* Brand Logo & Title */}
        <div
          onClick={onOpenBookToggle}
          className="flex cursor-pointer items-center space-x-2 sm:space-x-3 group"
          title="Ver Capa / Voltar ao Início"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d3af37] text-[#132c54] font-serif font-bold text-lg shadow-md group-hover:scale-105 transition-transform border border-[#d3af37]/40">
            DD
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-serif italic font-bold tracking-tight text-white group-hover:text-[#d3af37] transition-colors">
              {settings.title || 'Caderneta DD'}
            </h1>
            <p className="text-[10px] text-blue-200 uppercase tracking-widest font-extrabold">Coleção Oficial Digital</p>
          </div>
        </div>

        {/* Right Navigation & Tools */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* User Role Badge & Login Toggle */}
          <div className="flex items-center rounded-full border border-[#d3af37]/40 bg-[#132c54] p-1 text-xs shadow-inner">
            {isUnlocked ? (
              /* ADMIN MODE */
              <div className="flex items-center space-x-1 sm:space-x-2 pl-2 pr-1">
                <span className="flex items-center space-x-1 text-[#d3af37] font-bold text-[11px] sm:text-xs">
                  <Key className="h-3.5 w-3.5 text-[#d3af37]" />
                  <span className="hidden xs:inline">Admin (Todas Permissões)</span>
                  <span className="xs:hidden">Admin</span>
                </span>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onLockToggleClick();
                  }}
                  className="inline-flex items-center space-x-1 rounded-full bg-rose-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-rose-800 transition-colors shadow-sm"
                  title="Sair do modo Administrador (Voltar a Convidado)"
                >
                  <LogOut className="h-3 w-3" />
                  <span>Sair</span>
                </button>
              </div>
            ) : (
              /* GUEST MODE */
              <div className="flex items-center space-x-1 sm:space-x-2 pl-2 pr-1">
                <span className="flex items-center space-x-1 text-blue-100 font-bold text-[11px] sm:text-xs">
                  <Eye className="h-3.5 w-3.5 text-[#d3af37]" />
                  <span className="hidden xs:inline">Convidado (Leitura)</span>
                  <span className="xs:hidden">Convidado</span>
                </span>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onLoginAdminClick();
                  }}
                  className="inline-flex items-center space-x-1 rounded-full bg-[#d3af37] px-2.5 py-1 text-[11px] font-bold text-[#132c54] hover:bg-[#e6c348] transition-colors shadow-sm"
                  title="Entrar como Administrador com palavra-passe"
                >
                  <Key className="h-3 w-3" />
                  <span>Login Admin</span>
                </button>
              </div>
            )}
          </div>

          {/* Backup Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onOpenBackupsClick();
            }}
            className="hidden sm:inline-flex items-center space-x-1.5 rounded-full bg-[#d3af37] border border-[#d3af37]/30 px-3 py-1.5 text-xs font-serif font-bold text-[#132c54] hover:bg-[#e6c348] transition-colors shadow-sm"
            title="Gestão de Cópias de Segurança Automáticas"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#132c54]" />
            <span className="hidden md:inline">Backups</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            className="rounded-full bg-[#132c54] p-2 text-[#d3af37] hover:bg-[#1c3d73] transition-colors border border-[#d3af37]/30 shadow-sm"
            title={soundEnabled ? 'Efeitos sonoros activos' : 'Efeitos sonoros desativados'}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4 text-[#d3af37]" /> : <VolumeX className="h-4 w-4 text-amber-200" />}
          </button>

        </div>

      </div>
    </header>
  );
};

