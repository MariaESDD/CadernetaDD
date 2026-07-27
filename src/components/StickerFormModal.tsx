import React, { useState, useEffect } from 'react';
import { Sticker, StickerOrientation, StickerRarity } from '../types';
import { X, Upload, Link, Check, Image as ImageIcon, Sparkles, LayoutGrid, FileText } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface StickerFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (stickerData: Partial<Sticker>) => void;
  initialSticker?: Sticker | null;
  nextAvailableNumber: number;
}

const SAMPLE_IMAGES = [
  { name: 'Estádio', url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80', orientation: 'horizontal' as const },
  { name: 'Jogador / Atleta', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', orientation: 'vertical' as const },
  { name: 'Troféu Ouro', url: 'https://images.unsplash.com/photo-1569517282132-25d22f4573e6?auto=format&fit=crop&w=600&q=80', orientation: 'vertical' as const },
  { name: 'Celebração', url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80', orientation: 'horizontal' as const },
];

export const StickerFormModal: React.FC<StickerFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialSticker,
  nextAvailableNumber,
}) => {
  const [number, setNumber] = useState<number>(nextAvailableNumber);
  const [title, setTitle] = useState('');
  const [legend, setLegend] = useState('');
  const [orientation, setOrientation] = useState<StickerOrientation>('vertical');
  const [imageUrl, setImageUrl] = useState('');
  const [rarity, setRarity] = useState<StickerRarity>('normal');
  const [isStuck, setIsStuck] = useState<boolean>(true);
  const [imageInputMode, setImageInputMode] = useState<'url' | 'file' | 'sample'>('url');

  useEffect(() => {
    if (initialSticker) {
      setNumber(initialSticker.number);
      setTitle(initialSticker.title || '');
      setLegend(initialSticker.legend || '');
      setOrientation(initialSticker.orientation || 'vertical');
      setImageUrl(initialSticker.imageUrl || '');
      setRarity(initialSticker.rarity || 'normal');
      setIsStuck(initialSticker.isStuck ?? true);
    } else {
      setNumber(nextAvailableNumber);
      setTitle('');
      setLegend('');
      setOrientation('vertical');
      setImageUrl('');
      setRarity('normal');
      setIsStuck(true);
    }
  }, [initialSticker, nextAvailableNumber, isOpen]);

  if (!isOpen) return null;

  // Image File Reader
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setImageUrl(reader.result);
          soundManager.playStickerSound();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playStickerSound();
    onSave({
      id: initialSticker?.id,
      number: Number(number) || nextAvailableNumber,
      title: title.trim() || `Cromo #${number}`,
      legend: legend.trim(),
      orientation,
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=600&q=80',
      category: 'Geral',
      rarity,
      isStuck,
      stuckAt: isStuck ? Date.now() : undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="my-8 w-full max-w-2xl rounded-3xl border-2 border-[#d3af37]/40 bg-[#2b74c1] text-white shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#d3af37]/20 px-6 py-4 bg-[#244b87]">
          <div className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d3af37] text-[#132c54]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-white">
                {initialSticker ? `Editar Cromo #${initialSticker.number}` : 'Adicionar Novo Cromo'}
              </h3>
              <p className="text-xs text-blue-200 font-semibold">Preencha a legenda e escolha a orientação da imagem</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-white hover:bg-[#132c54] hover:text-[#d3af37] transition-colors border border-[#d3af37]/30"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Row 1: Number & Title */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-serif font-bold text-blue-100 uppercase tracking-wider mb-1.5">
                N.º do Cromo *
              </label>
              <input
                type="number"
                min="1"
                required
                value={number}
                onChange={(e) => setNumber(parseInt(e.target.value) || 1)}
                className="w-full rounded-xl border border-[#d3af37]/40 bg-white p-2.5 text-sm text-[#132c54] focus:border-[#d3af37] focus:outline-none font-mono font-bold"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-serif font-bold text-blue-100 uppercase tracking-wider mb-1.5">
                Título do Cromo *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Capitão da Equipa, Estádio, Troféu..."
                className="w-full rounded-xl border border-[#d3af37]/40 bg-white p-2.5 text-sm text-[#132c54] font-bold placeholder-slate-400 focus:border-[#d3af37] focus:outline-none"
              />
            </div>
          </div>

          {/* Legenda / Caption Field */}
          <div>
            <label className="block text-xs font-serif font-bold text-blue-100 uppercase tracking-wider mb-1.5 flex items-center justify-between">
              <span className="flex items-center space-x-1">
                <FileText className="h-3.5 w-3.5 text-[#d3af37]" />
                <span>Legenda do Cromo (Descrição)</span>
              </span>
              <span className="text-[10px] text-blue-200 font-semibold">Aparece por baixo do cromo</span>
            </label>
            <textarea
              rows={2}
              value={legend}
              onChange={(e) => setLegend(e.target.value)}
              placeholder="Escreva uma legenda ou frase marcante para este cromo..."
              className="w-full rounded-xl border border-[#d3af37]/40 bg-white p-2.5 text-sm text-[#132c54] placeholder-slate-400 focus:border-[#d3af37] focus:outline-none font-serif italic font-bold"
            />
          </div>

          {/* Orientação Selector (Vertical vs Horizontal) */}
          <div className="rounded-2xl border border-[#d3af37]/30 bg-[#1c3d73] p-4">
            <label className="block text-xs font-serif font-bold text-blue-100 uppercase tracking-wider mb-1">
              Orientação da Imagem do Cromo *
            </label>
            <p className="text-xs text-blue-200 font-semibold mb-3">
              Escolha se a fotografia deste cromo deve ser colocada na <strong className="text-[#d3af37]">vertical</strong> ou na <strong className="text-[#d3af37]">horizontal</strong>.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {/* Vertical Option */}
              <button
                type="button"
                onClick={() => setOrientation('vertical')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                  orientation === 'vertical'
                    ? 'border-[#d3af37] bg-[#d3af37] text-[#132c54] shadow-sm'
                    : 'border-[#d3af37]/30 bg-[#132c54] text-white hover:border-[#d3af37]'
                }`}
              >
                <div className="h-12 w-9 rounded border-2 border-current bg-[#132c54]/30 flex items-center justify-center mb-1.5">
                  <span className="text-[10px] font-bold">3:4</span>
                </div>
                <span className="text-xs font-serif font-bold">Vertical (Retrato)</span>
              </button>

              {/* Horizontal Option */}
              <button
                type="button"
                onClick={() => setOrientation('horizontal')}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                  orientation === 'horizontal'
                    ? 'border-[#d3af37] bg-[#d3af37] text-[#132c54] shadow-sm'
                    : 'border-[#d3af37]/30 bg-[#132c54] text-white hover:border-[#d3af37]'
                }`}
              >
                <div className="h-9 w-12 rounded border-2 border-current bg-[#132c54]/30 flex items-center justify-center mb-1.5">
                  <span className="text-[10px] font-bold">4:3</span>
                </div>
                <span className="text-xs font-serif font-bold">Horizontal (Paisagem)</span>
              </button>
            </div>
          </div>

          {/* Image Input Section */}
          <div>
            <label className="block text-xs font-serif font-bold text-blue-100 uppercase tracking-wider mb-2">
              Fotografia / Imagem do Cromo
            </label>

            {/* Input Mode Switcher */}
            <div className="flex space-x-2 border-b border-[#d3af37]/20 pb-3 mb-3">
              <button
                type="button"
                onClick={() => setImageInputMode('url')}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  imageInputMode === 'url' ? 'bg-[#d3af37] text-[#132c54]' : 'bg-[#132c54] text-white hover:bg-white/10'
                }`}
              >
                <Link className="h-3.5 w-3.5" />
                <span>Link (URL)</span>
              </button>
              <button
                type="button"
                onClick={() => setImageInputMode('file')}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  imageInputMode === 'file' ? 'bg-[#d3af37] text-[#132c54]' : 'bg-[#132c54] text-white hover:bg-white/10'
                }`}
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Ficheiro</span>
              </button>
              <button
                type="button"
                onClick={() => setImageInputMode('sample')}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  imageInputMode === 'sample' ? 'bg-[#d3af37] text-[#132c54]' : 'bg-[#132c54] text-white hover:bg-white/10'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Exemplos</span>
              </button>
            </div>

            {imageInputMode === 'url' && (
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://exemplo.com/imagem.jpg"
                className="w-full rounded-xl border border-[#d3af37]/40 bg-white p-2.5 text-sm text-[#132c54] font-medium placeholder-slate-400 focus:border-[#d3af37] focus:outline-none"
              />
            )}

            {imageInputMode === 'file' && (
              <div className="flex items-center justify-center rounded-2xl border-2 border-dashed border-[#d3af37]/40 bg-[#132c54]/60 p-6 text-center hover:border-[#d3af37] transition-colors cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="sticker-file-input"
                />
                <label htmlFor="sticker-file-input" className="cursor-pointer space-y-2">
                  <Upload className="mx-auto h-8 w-8 text-[#d3af37]" />
                  <p className="text-xs text-white font-bold">Clique para escolher uma fotografia do seu dispositivo</p>
                  <p className="text-[10px] text-blue-200 font-medium">Formatos aceites: JPG, PNG, WEBP</p>
                </label>
              </div>
            )}

            {imageInputMode === 'sample' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SAMPLE_IMAGES.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setImageUrl(img.url);
                      setOrientation(img.orientation);
                    }}
                    className="relative overflow-hidden rounded-xl border border-[#d3af37]/30 bg-[#132c54] p-1 hover:border-[#d3af37] group transition-all"
                  >
                    <img src={img.url} alt={img.name} className="h-16 w-full object-cover rounded-lg" />
                    <span className="text-[10px] font-bold text-white block text-center mt-1 truncate">{img.name}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Preview Image Box */}
            {imageUrl && (
              <div className="mt-3 flex items-center space-x-3 rounded-xl border border-[#d3af37]/30 bg-[#132c54]/80 p-2.5">
                <div className={`overflow-hidden rounded-lg bg-[#132c54] border border-[#d3af37]/30 ${orientation === 'horizontal' ? 'w-20 h-15' : 'w-15 h-20'}`}>
                  <img src={imageUrl} alt="Pré-visualização" className="h-full w-full object-cover" />
                </div>
                <div className="text-xs space-y-0.5">
                  <p className="font-serif font-bold text-white">Pré-visualização da imagem</p>
                  <p className="text-[11px] text-blue-200 font-medium">Orientação: <span className="uppercase font-bold text-[#d3af37]">{orientation}</span></p>
                </div>
              </div>
            )}
          </div>

          {/* Footer Submit */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-[#d3af37]/20">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-5 py-2.5 text-xs font-bold text-blue-100 hover:bg-white/10 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center space-x-1.5 rounded-full bg-[#d3af37] px-6 py-2.5 text-xs font-serif font-bold text-[#132c54] shadow-md hover:bg-[#e6c348] transition-colors"
            >
              <Check className="h-4 w-4" />
              <span>{initialSticker ? 'Guardar Alterações' : 'Adicionar Cromo'}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
