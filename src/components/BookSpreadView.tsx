import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sticker, AlbumSettings } from '../types';
import { StickerSlot } from './StickerSlot';
import { ChevronLeft, ChevronRight, Plus, Book, Grid, ShieldCheck, BookOpenCheck } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface BookSpreadViewProps {
  stickers: Sticker[];
  settings: AlbumSettings;
  isUnlocked: boolean;
  onCloseBook: () => void;
  onAddStickerClick: () => void;
  onGlueSticker: (sticker: Sticker) => void;
  onEditSticker: (sticker: Sticker) => void;
  onDeleteSticker: (sticker: Sticker) => void;
  onViewSticker: (sticker: Sticker) => void;
  onLockToggleClick: () => void;
  onRotateSticker?: (sticker: Sticker) => void;
}

export const BookSpreadView: React.FC<BookSpreadViewProps> = ({
  stickers,
  settings,
  isUnlocked,
  onCloseBook,
  onAddStickerClick,
  onGlueSticker,
  onEditSticker,
  onDeleteSticker,
  onViewSticker,
  onLockToggleClick,
  onRotateSticker,
}) => {
  const [viewMode, setViewMode] = useState<'book' | 'grid'>('book');
  const [currentPage, setCurrentPage] = useState<number>(1); // Page spread number
  const [pageDirection, setPageDirection] = useState<number>(1); // 1 = Next, -1 = Prev
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'stuck' | 'missing'>('all');

  const STICKERS_PER_PAGE = 9; // 9 cromos em grelha 3x3 por página portrait
  const STICKERS_PER_PAGE_SPREAD = STICKERS_PER_PAGE * 2; // 18 cromos por espelho de duas páginas

  // Filtered stickers list
  const filteredStickers = stickers.filter((s) => {
    if (selectedStatus === 'stuck' && !s.isStuck) return false;
    if (selectedStatus === 'missing' && s.isStuck) return false;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filteredStickers.length / STICKERS_PER_PAGE_SPREAD));

  // Current page spread slice
  const startIndex = (currentPage - 1) * STICKERS_PER_PAGE_SPREAD;
  const pageStickers = filteredStickers.slice(startIndex, startIndex + STICKERS_PER_PAGE_SPREAD);

  const leftPageStickers = pageStickers.slice(0, 9);
  const rightPageStickers = pageStickers.slice(9, 18);

  const leftPageNumber = (currentPage - 1) * 2 + 1;
  const rightPageNumber = (currentPage - 1) * 2 + 2;

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setPageDirection(-1);
      soundManager.playPageFlip();
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setPageDirection(1);
      soundManager.playPageFlip();
      setCurrentPage((prev) => prev + 1);
    }
  };

  // Efeito folhear 3D variants
  const pageFlipVariants = {
    initial: (direction: number) => ({
      rotateY: direction > 0 ? 55 : -55,
      opacity: 0,
      scale: 0.96,
      transformOrigin: direction > 0 ? 'left center' : 'right center',
    }),
    animate: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.45,
        ease: [0.25, 1, 0.5, 1],
      },
    },
    exit: (direction: number) => ({
      rotateY: direction > 0 ? -55 : 55,
      opacity: 0,
      scale: 0.96,
      transformOrigin: direction > 0 ? 'right center' : 'left center',
      transition: {
        duration: 0.35,
        ease: [0.5, 0, 0.75, 0],
      },
    }),
  };

  return (
    <div className="mx-auto max-w-7xl px-2 sm:px-4 py-4 sm:py-6 text-white">
      
      {/* Top Toolbar / Album Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d3af37]/30 bg-[#2b74c1] p-3 sm:p-4 shadow-lg">
        
        {/* Album Title & Close Book Action */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              soundManager.playPageFlip();
              onCloseBook();
            }}
            className="inline-flex items-center space-x-2 rounded-full bg-[#d3af37] px-4 py-2 text-xs font-serif font-bold text-[#132c54] shadow-md hover:bg-[#e6c348] transition-all"
            title="Voltar à Capa da Caderneta"
          >
            <BookOpenCheck className="h-4 w-4 text-[#132c54]" />
            <span>Fechar Caderneta (Capa)</span>
          </button>

          <div className="hidden sm:block">
            <h2 className="text-base font-serif font-bold text-white">{settings.title}</h2>
            <p className="text-[11px] text-blue-200 font-medium">{filteredStickers.length} cromos listados (9 por página portrait 3x3)</p>
          </div>
        </div>

        {/* View Switcher & Filters */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value as 'all' | 'stuck' | 'missing');
              setCurrentPage(1);
            }}
            className="rounded-full border border-[#d3af37]/40 bg-[#132c54] px-3 py-1.5 text-xs text-white focus:border-[#d3af37] focus:outline-none font-bold shadow-sm"
          >
            <option value="all">Todos os Cromos</option>
            <option value="stuck">✓ Apenas Colados</option>
            <option value="missing">○ Apenas em Falta</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex rounded-full border border-[#d3af37]/40 bg-[#132c54] p-0.5">
            <button
              onClick={() => {
                soundManager.playClick();
                setViewMode('book');
              }}
              className={`inline-flex items-center space-x-1 rounded-full px-3 py-1 text-xs font-serif font-bold transition-colors ${
                viewMode === 'book' ? 'bg-[#d3af37] text-[#132c54]' : 'text-white hover:text-[#d3af37]'
              }`}
              title="Modo Livro Portrait (Folhear 3x3)"
            >
              <Book className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Modo Livro (3x3)</span>
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                setViewMode('grid');
              }}
              className={`inline-flex items-center space-x-1 rounded-full px-3 py-1 text-xs font-serif font-bold transition-colors ${
                viewMode === 'grid' ? 'bg-[#d3af37] text-[#132c54]' : 'text-white hover:text-[#d3af37]'
              }`}
              title="Modo Grelha Geral"
            >
              <Grid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Ver Todos</span>
            </button>
          </div>

          {/* Active Edit Mode Indicator */}
          {isUnlocked && (
            <button
              onClick={onLockToggleClick}
              className="inline-flex items-center space-x-1 rounded-full px-3 py-1.5 text-xs font-semibold bg-emerald-800 text-white border border-emerald-600 hover:bg-emerald-900 transition-all"
              title="Sessão de edição ativa. Clique para fechar."
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-200" />
              <span className="hidden sm:inline">Edição Ativa</span>
            </button>
          )}

          {/* Add New Cromo Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onAddStickerClick();
            }}
            className="inline-flex items-center space-x-1 rounded-full bg-[#d3af37] px-3.5 py-1.5 text-xs font-serif font-bold text-[#132c54] shadow hover:bg-[#e6c348] transition-colors"
            title="Adicionar Cromo (Requer Login Admin)"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden xs:inline">Novo Cromo</span>
          </button>
        </div>
      </div>

      {/* Main Content View: Book Pages or Grid */}
      {viewMode === 'book' ? (
        /* REALISTIC PORTRAIT DOUBLE-PAGE BOOK SPREAD WITH 3D PAGE TURN FLIP */
        <div className="relative rounded-3xl border-4 border-[#132c54] bg-[#0e2142] p-2 sm:p-6 shadow-2xl overflow-hidden" style={{ perspective: 1200 }}>
          
          {/* Central Book Spine & Shadow Effect */}
          <div className="relative rounded-2xl bg-[#163566] p-2 sm:p-5 shadow-inner border border-[#d3af37]/30">
            
            {/* Center Book Spine Fold Shadow */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/20 via-black/45 to-black/20 z-20 pointer-events-none hidden md:block" />

            {/* ANIMATED PAGE TURN / FOLHEAR SPREAD */}
            <AnimatePresence mode="wait" custom={pageDirection}>
              <motion.div
                key={currentPage}
                custom={pageDirection}
                variants={pageFlipVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 relative z-10 transform-gpu"
              >
                {/* LEFT PORTRAIT PAGE (9 Cromos em Grelha 3x3 - Clica para Folhear Anterior) */}
                <div
                  onClick={handlePrevPage}
                  className={`group/leftpage rounded-xl border border-[#d3af37]/30 bg-[#2b74c1] p-3 sm:p-4 shadow-md relative flex flex-col justify-between min-h-[480px] transition-all duration-200 ${
                    currentPage > 1
                      ? 'cursor-pointer hover:border-[#d3af37] hover:shadow-2xl hover:bg-[#327ed0]'
                      : 'cursor-default'
                  }`}
                  title={currentPage > 1 ? 'Clica na página para folhear para trás (Pág. Anterior)' : ''}
                >
                  {/* Page Corner Curl Flip Hint (Top Left Corner) */}
                  {currentPage > 1 && (
                    <div className="absolute top-0 left-0 w-9 h-9 bg-gradient-to-br from-[#d3af37] to-transparent rounded-tl-xl opacity-80 group-hover/leftpage:w-12 group-hover/leftpage:h-12 transition-all flex items-start justify-start p-1 pointer-events-none z-20 shadow-sm">
                      <ChevronLeft className="h-4 w-4 text-[#132c54] font-extrabold" />
                    </div>
                  )}

                  <div>
                    {/* Header da Página Left */}
                    <div className="mb-3 border-b border-[#d3af37]/20 pb-1.5 flex items-center justify-between">
                      <span className="text-[11px] font-serif font-bold text-[#d3af37] uppercase tracking-wider flex items-center gap-1">
                        {currentPage > 1 && <ChevronLeft className="h-3 w-3 inline text-[#d3af37]" />}
                        Página Portrait (9 Cromos)
                      </span>
                      <span className="text-[10px] text-blue-100 font-medium">
                        Pág. {leftPageNumber}
                      </span>
                    </div>

                    {leftPageStickers.length === 0 ? (
                      <div className="flex h-64 flex-col items-center justify-center text-center p-4 text-blue-100">
                        <p className="text-xs font-serif italic">Nenhum cromo nesta página</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2 sm:gap-3 relative z-10">
                        {leftPageStickers.map((sticker) => (
                          <StickerSlot
                            key={sticker.id}
                            sticker={sticker}
                            isUnlocked={isUnlocked}
                            onGlueClick={onGlueSticker}
                            onEditClick={onEditSticker}
                            onDeleteClick={onDeleteSticker}
                            onViewClick={onViewSticker}
                            onRotateClick={onRotateSticker}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Left Page Footer - Page Number Aligned Left */}
                  <div className="mt-4 pt-2 border-t border-[#d3af37]/20 text-left flex items-center justify-between">
                    <span className="text-xs font-serif font-bold text-[#d3af37] bg-[#132c54]/90 px-3.5 py-1 rounded-full border border-[#d3af37]/40 shadow-sm">
                      Pág. {leftPageNumber}
                    </span>
                    <span className="text-[10px] italic text-blue-100 hidden sm:inline">
                      {currentPage > 1 ? '← Clica para folhear para trás' : 'Página Inicial'}
                    </span>
                  </div>
                </div>

                {/* RIGHT PORTRAIT PAGE (9 Cromos em Grelha 3x3 - Clica para Folhear Seguinte) */}
                <div
                  onClick={handleNextPage}
                  className={`group/rightpage rounded-xl border border-[#d3af37]/30 bg-[#2b74c1] p-3 sm:p-4 shadow-md relative flex flex-col justify-between min-h-[480px] transition-all duration-200 ${
                    currentPage < totalPages
                      ? 'cursor-pointer hover:border-[#d3af37] hover:shadow-2xl hover:bg-[#327ed0]'
                      : 'cursor-default'
                  }`}
                  title={currentPage < totalPages ? 'Clica na página para folhear para a frente (Pág. Seguinte)' : ''}
                >
                  {/* Page Corner Curl Flip Hint (Top Right Corner) */}
                  {currentPage < totalPages && (
                    <div className="absolute top-0 right-0 w-9 h-9 bg-gradient-to-bl from-[#d3af37] to-transparent rounded-tr-xl opacity-80 group-hover/rightpage:w-12 group-hover/rightpage:h-12 transition-all flex items-start justify-end p-1 pointer-events-none z-20 shadow-sm">
                      <ChevronRight className="h-4 w-4 text-[#132c54] font-extrabold" />
                    </div>
                  )}

                  <div>
                    {/* Header da Página Right */}
                    <div className="mb-3 border-b border-[#d3af37]/20 pb-1.5 flex items-center justify-between">
                      <span className="text-[10px] text-blue-100 font-medium">
                        Pág. {rightPageNumber}
                      </span>
                      <span className="text-[11px] font-serif font-bold text-[#d3af37] uppercase tracking-wider flex items-center gap-1">
                        Página Portrait (9 Cromos)
                        {currentPage < totalPages && <ChevronRight className="h-3 w-3 inline text-[#d3af37]" />}
                      </span>
                    </div>

                    {rightPageStickers.length === 0 ? (
                      <div className="flex h-64 flex-col items-center justify-center text-center p-4 text-blue-100">
                        <p className="text-xs font-serif italic">Nenhum cromo nesta página</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2 sm:gap-3 relative z-10">
                        {rightPageStickers.map((sticker) => (
                          <StickerSlot
                            key={sticker.id}
                            sticker={sticker}
                            isUnlocked={isUnlocked}
                            onGlueClick={onGlueSticker}
                            onEditClick={onEditSticker}
                            onDeleteClick={onDeleteSticker}
                            onViewClick={onViewSticker}
                            onRotateClick={onRotateSticker}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Page Footer - Page Number Aligned Right */}
                  <div className="mt-4 pt-2 border-t border-[#d3af37]/20 text-right flex items-center justify-between">
                    <span className="text-[10px] italic text-blue-100 hidden sm:inline">
                      {currentPage < totalPages ? 'Clica para folhear para a frente →' : 'Última Página'}
                    </span>
                    <span className="text-xs font-serif font-bold text-[#d3af37] bg-[#132c54]/90 px-3.5 py-1 rounded-full border border-[#d3af37]/40 shadow-sm">
                      Pág. {rightPageNumber}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Book Page Turner Bar (Folhear Controlo) */}
            <div className="mt-6 flex items-center justify-between border-t border-[#d3af37]/20 pt-4">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="inline-flex items-center space-x-1 sm:space-x-2 rounded-full bg-[#d3af37] px-3.5 sm:px-5 py-2 text-xs font-serif font-bold text-[#132c54] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#e6c348] transition-colors shadow-md"
                title="Folhear para a página anterior"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>← Folhear Anterior</span>
              </button>

              <div className="flex items-center space-x-2">
                <span className="text-xs font-serif font-bold text-[#d3af37] bg-[#132c54] border border-[#d3af37]/40 px-3.5 sm:px-4 py-1.5 rounded-full shadow-sm text-center">
                  Espelho {currentPage} de {totalPages}
                </span>
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage >= totalPages}
                className="inline-flex items-center space-x-1 sm:space-x-2 rounded-full bg-[#d3af37] px-3.5 sm:px-5 py-2 text-xs font-serif font-bold text-[#132c54] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#e6c348] transition-colors shadow-md"
                title="Folhear para a página seguinte"
              >
                <span>Folhear Seguinte →</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>
      ) : (
        /* GRID ALL VIEW */
        <div className="rounded-3xl border border-[#d3af37]/30 bg-[#2b74c1] p-4 sm:p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between border-b border-[#d3af37]/20 pb-3">
            <h3 className="text-sm font-serif font-bold text-[#d3af37] uppercase tracking-wider">
              Vista Geral de Todos os Cromos ({filteredStickers.length})
            </h3>
          </div>

          {filteredStickers.length === 0 ? (
            <div className="py-12 text-center text-blue-200">
              <p className="text-sm font-serif italic">Nenhum cromo encontrado com os filtros actuais.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filteredStickers.map((sticker) => (
                <StickerSlot
                  key={sticker.id}
                  sticker={sticker}
                  isUnlocked={isUnlocked}
                  onGlueClick={onGlueSticker}
                  onEditClick={onEditSticker}
                  onDeleteClick={onDeleteSticker}
                  onViewClick={onViewSticker}
                  onRotateClick={onRotateSticker}
                />
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
