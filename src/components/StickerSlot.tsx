import React from 'react';
import { Sticker } from '../types';
import { Plus, Edit2, Trash2, Tag, Sparkles, Image as ImageIcon, Eye, RotateCw } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface StickerSlotProps {
  sticker: Sticker;
  isUnlocked: boolean;
  onGlueClick: (sticker: Sticker) => void;
  onEditClick: (sticker: Sticker) => void;
  onDeleteClick: (sticker: Sticker) => void;
  onViewClick: (sticker: Sticker) => void;
  onRotateClick?: (sticker: Sticker) => void;
}

export const StickerSlot: React.FC<StickerSlotProps> = ({
  sticker,
  isUnlocked,
  onGlueClick,
  onEditClick,
  onDeleteClick,
  onViewClick,
  onRotateClick,
}) => {
  const isHorizontal = sticker.orientation === 'horizontal';

  // Rarity styling for shiny sticker borders
  const getRarityBorder = () => {
    switch (sticker.rarity) {
      case 'gold':
        return 'border-2 border-[#d3af37] shadow-md ring-2 ring-[#d3af37]/40';
      case 'silver':
        return 'border-2 border-slate-300 shadow-sm';
      case 'special':
        return 'border-2 border-[#d3af37] shadow-sm ring-1 ring-amber-300';
      default:
        return 'border border-[#d3af37]/30 shadow-sm';
    }
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="group relative flex flex-col rounded-xl sm:rounded-2xl border border-[#d3af37]/40 bg-[#4287d6] p-2 sm:p-3 shadow-md transition-all duration-300 hover:shadow-xl hover:border-[#d3af37] text-white"
    >
      {/* Main Sticker Card Area */}
      <div className="relative my-auto flex flex-col items-center justify-center">
        {sticker.isStuck ? (
          /* STUCK / COLADO CROMO */
          <div
            onClick={() => {
              soundManager.playClick();
              onViewClick(sticker);
            }}
            className={`cursor-pointer relative w-full overflow-hidden rounded-lg sm:rounded-xl bg-[#132c54] p-1 sm:p-1.5 transition-transform duration-300 group-hover:scale-[1.02] ${getRarityBorder()}`}
          >
            {/* Sticker Image with Orientation Aspect Ratio */}
            <div
              className={`relative w-full overflow-hidden rounded-md sm:rounded-lg bg-[#0d1e38] ${
                isHorizontal ? 'aspect-[4/3]' : 'aspect-[3/4]'
              }`}
            >
              <img
                src={sticker.imageUrl}
                alt={sticker.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* Glossy Sticker Glare Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none" />

              {/* Quick View Hover Icon */}
              <div className="absolute inset-0 bg-[#132c54]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white space-x-1 sm:space-x-2">
                <Eye className="h-4 w-4 sm:h-5 sm:w-5 text-[#d3af37]" />
                <span className="text-[10px] sm:text-xs font-serif font-bold text-[#d3af37]">Ver</span>
              </div>
            </div>

            {/* Sticker Title */}
            <div className="mt-1 sm:mt-2 text-center px-0.5">
              <h4 className="text-[10px] sm:text-xs font-serif font-bold text-white line-clamp-1">{sticker.title}</h4>
            </div>

            {/* Legenda / Caption display */}
            {sticker.legend && (
              <div className="mt-1 rounded bg-[#0d1e38] p-1 text-center border border-[#d3af37]/30">
                <p className="text-[9px] sm:text-[11px] font-serif italic text-[#d3af37] line-clamp-1 leading-tight">
                  "{sticker.legend}"
                </p>
              </div>
            )}
          </div>
        ) : (
          /* EMPTY SLOT / EM FALTA */
          <div
            onClick={() => {
              soundManager.playClick();
              onGlueClick(sticker);
            }}
            className={`w-full cursor-pointer flex flex-col items-center justify-center rounded-lg sm:rounded-xl border-2 border-dashed border-[#d3af37]/70 bg-[#183c6c]/80 p-2 sm:p-3 text-center transition-all duration-300 hover:border-[#d3af37] hover:bg-[#183c6c] ${
              isHorizontal ? 'aspect-[4/3]' : 'aspect-[3/4]'
            }`}
          >
            <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#132c54] text-[#d3af37] mb-1 sm:mb-2 group-hover:bg-[#d3af37] group-hover:text-[#132c54] transition-colors shadow-sm">
              <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>

            <p className="text-[10px] sm:text-xs font-serif font-bold text-white line-clamp-1">{sticker.title || `Cromo #${sticker.number}`}</p>
            <p className="text-[9px] sm:text-[10px] text-blue-100 font-medium mt-0.5 hidden xs:block">Em Falta</p>

            <button
              type="button"
              className="mt-1.5 sm:mt-2 inline-flex items-center space-x-0.5 sm:space-x-1 rounded-full bg-[#d3af37] px-2 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-[11px] font-serif font-bold text-[#132c54] shadow-sm hover:bg-[#e6c348] transition-colors"
            >
              <Plus className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span>Colar</span>
            </button>
          </div>
        )}
      </div>

      {/* Action Footer Bar (Slot number on left, Rotate, Edit & Delete controls) */}
      <div className="mt-2 sm:mt-3 flex items-center justify-between border-t border-[#d3af37]/30 pt-1.5 sm:pt-2 text-xs">
        <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-[#d3af37] text-[10px] sm:text-xs font-serif font-extrabold text-[#132c54] shadow-sm">
          #{sticker.number}
        </span>

        <div className="flex items-center space-x-0.5 sm:space-x-1">
          {/* ROTATE BUTTON */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              soundManager.playClick();
              if (onRotateClick) onRotateClick(sticker);
            }}
            className="rounded p-0.5 sm:p-1 text-white hover:bg-[#132c54] hover:text-[#d3af37] transition-colors"
            title={`Rodar Imagem (Atualmente: ${isHorizontal ? 'Horizontal 4:3' : 'Vertical 3:4'})`}
          >
            <RotateCw className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </button>

          {sticker.isStuck && (
            <button
              onClick={() => {
                soundManager.playClick();
                onViewClick(sticker);
              }}
              className="rounded p-0.5 sm:p-1 text-white hover:bg-[#132c54] hover:text-[#d3af37] transition-colors"
              title="Ver cromo"
            >
              <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </button>
          )}

          <button
            onClick={() => {
              soundManager.playClick();
              onEditClick(sticker);
            }}
            className="rounded p-0.5 sm:p-1 text-white hover:bg-[#132c54] hover:text-[#d3af37] transition-colors"
            title="Editar cromo"
          >
            <Edit2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </button>

          <button
            onClick={() => {
              soundManager.playClick();
              onDeleteClick(sticker);
            }}
            className="rounded p-0.5 sm:p-1 text-rose-200 hover:bg-rose-800 hover:text-white transition-colors"
            title="Eliminar cromo"
          >
            <Trash2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

