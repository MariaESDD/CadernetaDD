import React from 'react';
import { Sticker } from '../types';
import { X, Calendar, Edit2, Trash2, Award, Sparkles, Tag, ShieldCheck, RotateCw } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface StickerDetailModalProps {
  sticker: Sticker | null;
  isOpen: boolean;
  onClose: () => void;
  onEditClick: (sticker: Sticker) => void;
  onDeleteClick: (sticker: Sticker) => void;
  onRotateClick?: (sticker: Sticker) => void;
}

export const StickerDetailModal: React.FC<StickerDetailModalProps> = ({
  sticker,
  isOpen,
  onClose,
  onEditClick,
  onDeleteClick,
  onRotateClick,
}) => {
  if (!isOpen || !sticker) return null;

  const isHorizontal = sticker.orientation === 'horizontal';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg rounded-3xl border-2 border-[#d3af37]/40 bg-[#2b74c1] p-6 text-white shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={() => {
            soundManager.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 rounded-full bg-[#132c54] p-1.5 text-white hover:bg-[#132c54]/80 transition-colors border border-[#d3af37]/30"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Cromo Header: APENAS O NÚMERO E TÍTULO */}
        <div className="flex items-center space-x-3 border-b border-[#d3af37]/20 pb-3 mb-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d3af37] text-[#132c54] font-serif font-extrabold text-sm shadow-sm">
            #{sticker.number}
          </span>
          <div>
            <h3 className="text-xl font-serif font-bold text-white">{sticker.title}</h3>
            <p className="text-xs text-blue-200 font-semibold">{isHorizontal ? 'Horizontal (4:3)' : 'Vertical (3:4)'}</p>
          </div>
        </div>

        {/* Physical Sticker Graphic View */}
        <div className="my-4 flex flex-col items-center justify-center">
          <div
            className={`relative w-full max-w-xs overflow-hidden rounded-2xl bg-[#1c3d73] p-3 shadow-xl border-2 ${
              sticker.rarity === 'gold' ? 'border-[#d3af37] ring-2 ring-[#d3af37]/40' : 'border-[#d3af37]/40'
            }`}
          >
            {/* Image */}
            <div className={`overflow-hidden rounded-xl bg-[#0d1e38] border border-[#d3af37]/30 ${isHorizontal ? 'aspect-[4/3]' : 'aspect-[3/4]'}`}>
              <img
                src={sticker.imageUrl}
                alt={sticker.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Title & Legenda */}
            <div className="mt-3 text-center">
              <h4 className="text-sm font-serif font-bold text-white">{sticker.title}</h4>
              {sticker.legend && (
                <div className="mt-2 rounded-xl bg-[#132c54] p-3 border border-[#d3af37]/30">
                  <p className="text-xs italic text-[#d3af37] leading-relaxed font-serif">
                    "{sticker.legend}"
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sticker Info Footer */}
        <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-blue-200 font-medium border-t border-[#d3af37]/20 pt-3">
          <div className="flex items-center space-x-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#d3af37]" />
            <span>Colado em: {sticker.stuckAt ? new Date(sticker.stuckAt).toLocaleDateString('pt-PT') : 'Sem data'}</span>
          </div>

          <div className="flex items-center space-x-2 mt-2 sm:mt-0">
            {onRotateClick && (
              <button
                onClick={() => {
                  onRotateClick(sticker);
                }}
                className="inline-flex items-center space-x-1 rounded-full bg-[#132c54] px-3.5 py-1.5 text-xs font-serif font-bold text-white hover:bg-[#132c54]/80 transition-colors border border-[#d3af37]/30"
                title="Rodar Orientação (Vertical / Horizontal)"
              >
                <RotateCw className="h-3.5 w-3.5 text-[#d3af37]" />
                <span>Rodar</span>
              </button>
            )}

            <button
              onClick={() => {
                onClose();
                onEditClick(sticker);
              }}
              className="inline-flex items-center space-x-1 rounded-full bg-[#d3af37] px-3.5 py-1.5 text-xs font-serif font-bold text-[#132c54] hover:bg-[#e6c348] transition-colors shadow"
            >
              <Edit2 className="h-3.5 w-3.5" />
              <span>Editar</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onDeleteClick(sticker);
              }}
              className="inline-flex items-center space-x-1 rounded-full bg-rose-700 px-3.5 py-1.5 text-xs font-serif font-bold text-white hover:bg-rose-800 transition-colors shadow"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Eliminar</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

