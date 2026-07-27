import React, { useState, useEffect } from 'react';
import { AlbumSettings } from '../types';
import { X, Check, Image as ImageIcon, Key, Sparkles, Upload } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface CoverEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newSettings: Partial<AlbumSettings>) => void;
  settings: AlbumSettings;
}

export const CoverEditModal: React.FC<CoverEditModalProps> = ({
  isOpen,
  onClose,
  onSave,
  settings,
}) => {
  const [title, setTitle] = useState(settings.title);
  const [subtitle, setSubtitle] = useState(settings.subtitle);
  const [coverImageUrl, setCoverImageUrl] = useState(settings.coverImageUrl);
  const [password, setPassword] = useState(settings.passwordHash);
  const [passSuccessMsg, setPassSuccessMsg] = useState('');

  useEffect(() => {
    setTitle(settings.title);
    setSubtitle(settings.subtitle);
    setCoverImageUrl(settings.coverImageUrl);
    setPassword(settings.passwordHash);
    setPassSuccessMsg('');
  }, [settings, isOpen]);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setCoverImageUrl(reader.result);
          soundManager.playStickerSound();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetPasswordToDefault = () => {
    setPassword('1234');
    setPassSuccessMsg('Palavra-passe redefinida para a predefinida "1234". Não se esqueça de clicar em Guardar!');
    soundManager.playStickerSound();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playStickerSound();
    onSave({
      title: title.trim() || 'Caderneta DD',
      subtitle: subtitle.trim() || 'Edição de Coleccionador',
      coverImageUrl: coverImageUrl.trim(),
      passwordHash: password.trim() || '1234',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg rounded-3xl border-2 border-[#d3af37]/40 bg-[#2b74c1] p-6 text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#d3af37]/20 pb-3 mb-4">
          <div className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d3af37] text-[#132c54]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-white">Personalizar Capa e Definições</h3>
              <p className="text-xs text-blue-200 font-semibold">Edite o título, imagem de capa e altere/recupere a palavra-passe</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-white hover:bg-[#132c54] hover:text-[#d3af37] border border-[#d3af37]/30">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-serif font-bold text-blue-100 uppercase tracking-wider mb-1">
              Título da Caderneta *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-[#d3af37]/40 bg-white p-2.5 text-sm text-[#132c54] font-bold focus:border-[#d3af37] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-serif font-bold text-blue-100 uppercase tracking-wider mb-1">
              Subtítulo / Descrição da Edição
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full rounded-xl border border-[#d3af37]/40 bg-white p-2.5 text-sm text-[#132c54] focus:border-[#d3af37] focus:outline-none font-serif italic font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-serif font-bold text-blue-100 uppercase tracking-wider mb-1">
              Imagem de Capa (URL ou Ficheiro)
            </label>
            <input
              type="url"
              value={coverImageUrl}
              onChange={(e) => setCoverImageUrl(e.target.value)}
              placeholder="https://exemplo.com/imagem-capa.jpg"
              className="w-full rounded-xl border border-[#d3af37]/40 bg-white p-2.5 text-sm text-[#132c54] placeholder-slate-400 focus:border-[#d3af37] focus:outline-none mb-2 font-medium"
            />

            <div className="flex items-center space-x-2">
              <label htmlFor="cover-file-upload" className="inline-flex cursor-pointer items-center space-x-1.5 rounded-full bg-[#132c54] border border-[#d3af37]/40 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#1c3d73]">
                <Upload className="h-3.5 w-3.5 text-[#d3af37]" />
                <span>Carregar Foto do Computador</span>
              </label>
              <input
                type="file"
                id="cover-file-upload"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Password setting & recovery */}
          <div className="rounded-2xl border border-[#d3af37]/30 bg-[#1c3d73] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-serif font-bold text-blue-100 uppercase tracking-wider flex items-center space-x-1">
                <Key className="h-4 w-4 text-[#d3af37]" />
                <span>Alterar / Gerir Palavra-Passe</span>
              </label>
              <button
                type="button"
                onClick={handleResetPasswordToDefault}
                className="text-[11px] font-bold text-[#d3af37] underline hover:text-white"
                title="Repor palavra-passe para a predefinida (1234)"
              >
                Recuperar (Repor 1234)
              </button>
            </div>

            <input
              type="text"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPassSuccessMsg('');
              }}
              placeholder="Digite a nova palavra-passe (ex: 1234)"
              className="w-full rounded-xl border border-[#d3af37]/40 bg-white p-2.5 text-sm text-[#132c54] font-mono font-bold focus:border-[#d3af37] focus:outline-none"
            />
            {passSuccessMsg && (
              <p className="text-[11px] text-emerald-300 font-bold bg-emerald-950 p-1.5 rounded-lg border border-emerald-700">
                ✓ {passSuccessMsg}
              </p>
            )}
            <p className="text-[11px] text-blue-200 font-semibold">
              Esta palavra-passe é usada para aceder às ações protegidas de administração.
            </p>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#d3af37]/20">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-xs font-bold text-blue-100 hover:bg-white/10"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center space-x-1.5 rounded-full bg-[#d3af37] px-5 py-2 text-xs font-serif font-bold text-[#132c54] shadow hover:bg-[#e6c348]"
            >
              <Check className="h-4 w-4" />
              <span>Guardar Definições</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
