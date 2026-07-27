import React from 'react';
import { BookOpen, Edit3, Lock, ShieldCheck, Sparkles, Image as ImageIcon, Award, CheckCircle2, Circle } from 'lucide-react';
import { AlbumSettings, Sticker } from '../types';
import { soundManager } from '../utils/sound';

interface CoverViewProps {
  settings: AlbumSettings;
  stickers: Sticker[];
  onOpenBook: () => void;
  onEditCoverClick: () => void;
  isUnlocked: boolean;
  onLockToggleClick: () => void;
}

export const CoverView: React.FC<CoverViewProps> = ({
  settings,
  stickers,
  onOpenBook,
  onEditCoverClick,
  isUnlocked,
  onLockToggleClick,
}) => {
  const totalSlots = stickers.length || settings.totalSlots;
  const stuckCount = stickers.filter((s) => s.isStuck).length;
  const missingCount = totalSlots - stuckCount;
  const progressPercent = totalSlots > 0 ? Math.round((stuckCount / totalSlots) * 100) : 0;

  const handleOpenClick = () => {
    soundManager.playPageFlip();
    onOpenBook();
  };

  return (
    <div className="relative mx-auto max-w-4xl px-4 py-8 md:py-12">
      {/* Outer Cover Container in Deep Blue & Gold Theme */}
      <div className="relative overflow-hidden rounded-3xl border-4 border-[#d3af37]/40 bg-[#2b74c1] p-6 md:p-12 shadow-2xl transition-all duration-500 text-white">
        
        {/* Decorative Golden Corner Brackets */}
        <div className="absolute top-5 left-5 h-10 w-10 border-t-2 border-l-2 border-[#d3af37]/60 rounded-tl-lg pointer-events-none" />
        <div className="absolute top-5 right-5 h-10 w-10 border-t-2 border-r-2 border-[#d3af37]/60 rounded-tr-lg pointer-events-none" />
        <div className="absolute bottom-5 left-5 h-10 w-10 border-b-2 border-l-2 border-[#d3af37]/60 rounded-bl-lg pointer-events-none" />
        <div className="absolute bottom-5 right-5 h-10 w-10 border-b-2 border-r-2 border-[#d3af37]/60 rounded-br-lg pointer-events-none" />

        {/* Book Spine Simulation Effect on Left Side */}
        <div className="absolute top-0 bottom-0 left-0 w-8 bg-[#1c3d73] border-r-2 border-[#d3af37]/30 hidden md:block" />

        {/* Top Bar / Role Status */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-8 border-b border-[#d3af37]/20 pb-4">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center rounded-full bg-[#d3af37] px-3.5 py-1 text-xs font-serif font-bold text-[#132c54] shadow-sm">
              <Sparkles className="mr-1.5 h-3.5 w-3.5 text-[#132c54]" />
              Caderneta Oficial de Cromos
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {isUnlocked && (
              <button
                onClick={onLockToggleClick}
                className="inline-flex items-center space-x-1.5 rounded-full px-3 py-1.5 text-xs font-medium bg-emerald-800 text-white border border-emerald-600 hover:bg-emerald-900 transition-all shadow-sm"
                title="Sessão de edição ativa. Clique para fechar sessão."
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-200" />
                <span>Modo Admin Ativo</span>
              </button>
            )}

            <button
              onClick={onEditCoverClick}
              className="inline-flex items-center space-x-1.5 rounded-full bg-[#d3af37] px-3 py-1.5 text-xs font-serif font-bold text-[#132c54] hover:bg-[#e6c348] transition-colors shadow-sm"
              title="Personalizar Capa e Palavra-passe (Requer Login Admin)"
            >
              <Edit3 className="h-3.5 w-3.5 text-[#132c54]" />
              <span className="hidden sm:inline">Personalizar Capa</span>
            </button>
          </div>
        </div>

        {/* Album Front Header */}
        <div className="relative z-10 text-center space-y-3 mb-8">
          <p className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#d3af37]">Coleção Especial DD</p>
          <div className="inline-block">
            <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-white drop-shadow-md">
              {settings.title || 'Caderneta DD'}
            </h1>
            <div className="h-1.5 w-28 mx-auto mt-3 bg-[#d3af37] rounded-full" />
          </div>

          {/* Subtitle Badge: Yellow #d3af37 background with Blue #2b74c1 font */}
          <div className="inline-block mt-3 rounded-full bg-[#d3af37] px-5 py-1.5 shadow-md border border-[#e6c348]">
            <p className="text-sm sm:text-base font-serif font-bold italic text-[#2b74c1]">
              {settings.subtitle || 'Edição Especial de Coleccionador'}
            </p>
          </div>
        </div>

        {/* Cover Photo Display Frame */}
        <div className="relative z-10 my-8 mx-auto max-w-md">
          <div className="group relative overflow-hidden rounded-2xl border-4 border-[#d3af37]/40 bg-[#1c3d73] shadow-2xl p-3">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#132c54] border border-[#d3af37]/30">
              {settings.coverImageUrl ? (
                <img
                  src={settings.coverImageUrl}
                  alt={settings.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-blue-100">
                  <ImageIcon className="h-12 w-12 text-[#d3af37] mb-2" />
                  <p className="text-xs font-medium">Espaço para Imagem de Capa</p>
                </div>
              )}

              {/* Gold Seal Stamp */}
              <div className="absolute bottom-3 right-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#d3af37] p-0.5 shadow-lg border-2 border-[#132c54]">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#132c54] p-1 text-center">
                  <Award className="h-4 w-4 text-[#d3af37]" />
                  <span className="text-[9px] font-extrabold tracking-tighter text-[#d3af37] leading-none mt-0.5">DD</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Collection Stats Bar */}
        <div className="relative z-10 max-w-xl mx-auto my-8 rounded-2xl border border-[#d3af37]/30 bg-[#1c3d73] p-5 shadow-inner text-white">
          <div className="flex items-center justify-between text-xs font-bold text-blue-100 mb-2">
            <span>Progresso da Coleção</span>
            <span className="text-[#d3af37] font-extrabold">{progressPercent}% Concluído</span>
          </div>

          {/* Progress Bar */}
          <div className="h-3 w-full rounded-full bg-[#132c54] p-0.5 border border-[#d3af37]/30">
            <div
              className="h-full rounded-full bg-[#d3af37] transition-all duration-700 shadow-sm"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center pt-3 border-t border-[#d3af37]/20">
            <div>
              <p className="text-xs text-blue-200 font-medium">Total Slots</p>
              <p className="text-lg font-serif font-bold text-white">{totalSlots}</p>
            </div>
            <div>
              <p className="text-xs text-blue-200 font-medium flex items-center justify-center space-x-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                <span>Colados</span>
              </p>
              <p className="text-lg font-serif font-bold text-emerald-400">{stuckCount}</p>
            </div>
            <div>
              <p className="text-xs text-blue-200 font-medium flex items-center justify-center space-x-1">
                <Circle className="h-3 w-3 text-amber-300" />
                <span>Em Falta</span>
              </p>
              <p className="text-lg font-serif font-bold text-amber-300">{missingCount}</p>
            </div>
          </div>
        </div>

        {/* Main Action: Abrir Caderneta Button */}
        <div className="relative z-10 text-center pt-2">
          <button
            onClick={handleOpenClick}
            className="group inline-flex items-center space-x-3 rounded-full bg-[#d3af37] border-2 border-[#e6c348] px-8 py-4 text-base font-serif font-bold text-[#132c54] shadow-2xl hover:bg-[#e6c348] hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none"
          >
            <BookOpen className="h-6 w-6 text-[#132c54] transition-transform group-hover:rotate-6" />
            <span className="tracking-wide uppercase text-sm font-black">Abrir Caderneta</span>
          </button>
        </div>

      </div>
    </div>
  );
};
