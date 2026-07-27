import React, { useState } from 'react';
import { Lock, Unlock, KeyRound, AlertCircle, Eye, EyeOff, ShieldCheck, RefreshCw, Check, HelpCircle } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title?: string;
  description?: string;
  currentPasswordHash: string;
  onPasswordReset?: (newPassword: string) => void;
}

export const PasswordModal: React.FC<PasswordModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  title = 'Proteção por Palavra-Passe',
  description = 'Introduza a palavra-passe do administrador para realizar esta acção.',
  currentPasswordHash,
  onPasswordReset,
}) => {
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showRecoveryMode, setShowRecoveryMode] = useState(false);
  const [newPasswordInput, setNewPasswordInput] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === currentPasswordHash.trim()) {
      soundManager.playStickerSound();
      setErrorMsg('');
      setSuccessMsg('');
      setPasswordInput('');
      onSuccess();
    } else {
      soundManager.playClick();
      setErrorMsg('Palavra-passe incorrecta. Tente novamente ou utilize a opção "Recuperar".');
    }
  };

  const handleResetToDefault = () => {
    soundManager.playStickerSound();
    const defaultPass = '1234';
    if (onPasswordReset) {
      onPasswordReset(defaultPass);
    }
    setPasswordInput('1234');
    setErrorMsg('');
    setSuccessMsg('Palavra-passe recuperada e redefinida com sucesso para "1234"! Pode agora desbloquear.');
    setShowRecoveryMode(false);
  };

  const handleSetCustomPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPasswordInput.trim()) {
      setErrorMsg('Por favor insira a nova palavra-passe.');
      return;
    }
    soundManager.playStickerSound();
    const newPass = newPasswordInput.trim();
    if (onPasswordReset) {
      onPasswordReset(newPass);
    }
    setPasswordInput(newPass);
    setErrorMsg('');
    setSuccessMsg(`Palavra-passe alterada para "${newPass}" com sucesso!`);
    setNewPasswordInput('');
    setShowRecoveryMode(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md rounded-3xl border-2 border-[#d3af37]/40 bg-[#2b74c1] p-6 shadow-2xl text-white">
        
        {/* Header */}
        <div className="flex items-center space-x-3 border-b border-[#d3af37]/20 pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d3af37] text-[#132c54] shadow-md">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-serif font-bold text-white">{title}</h3>
            <p className="text-xs text-blue-200 font-semibold">{description}</p>
          </div>
        </div>

        {/* Success / Info Message */}
        {successMsg && (
          <div className="mt-4 flex items-center space-x-2 text-xs font-bold text-emerald-300 bg-emerald-950 p-3 rounded-xl border border-emerald-700 shadow-sm">
            <Check className="h-4 w-4 flex-shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {!showRecoveryMode ? (
          /* Normal Password Login Form */
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-serif font-bold text-blue-100 uppercase tracking-wider mb-2">
                Palavra-Passe de Acesso
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-[#132c54]">
                  <KeyRound className="h-4 w-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Digite a palavra-passe..."
                  autoFocus
                  className="w-full rounded-xl border border-[#d3af37]/40 bg-white py-2.5 pl-10 pr-10 text-sm text-[#132c54] placeholder-slate-400 focus:border-[#d3af37] focus:outline-none font-mono font-bold shadow-inner"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {errorMsg && (
                <div className="mt-2 flex items-center space-x-1.5 text-xs text-rose-300 font-bold bg-rose-950 p-2 rounded-lg border border-rose-700">
                  <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 text-rose-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="mt-3 flex items-center justify-between text-[11px] text-blue-200 font-medium">
                <span>Palavra-passe predefinida: <code className="bg-[#132c54] text-[#d3af37] px-1.5 py-0.5 rounded-md font-mono font-bold">1234</code></span>
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setShowRecoveryMode(true);
                  }}
                  className="inline-flex items-center space-x-1 text-[#d3af37] font-bold underline hover:text-white"
                >
                  <HelpCircle className="h-3 w-3" />
                  <span>Recuperar / Alterar?</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-[#d3af37]/20">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-4 py-2 text-xs font-semibold text-blue-100 hover:bg-white/10 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="inline-flex items-center space-x-1.5 rounded-full bg-[#d3af37] px-5 py-2 text-xs font-serif font-bold text-[#132c54] shadow-md hover:bg-[#e6c348] transition-colors"
              >
                <Unlock className="h-3.5 w-3.5" />
                <span>Desbloquear / Confirmar</span>
              </button>
            </div>
          </form>
        ) : (
          /* Password Recovery & Reset Form */
          <div className="mt-5 space-y-4 rounded-2xl border border-[#d3af37]/30 bg-[#1c3d73] p-4">
            <h4 className="text-xs font-serif font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
              <RefreshCw className="h-4 w-4 text-[#d3af37]" />
              <span>Recuperar / Redefinir Palavra-Passe</span>
            </h4>
            <p className="text-xs text-blue-200 font-medium leading-relaxed">
              Esqueceu-se da palavra-passe? Pode restaurar instantaneamente para a palavra-passe predefinida (<strong className="font-mono text-[#d3af37]">1234</strong>) ou definir uma nova palavra-passe imediatamente.
            </p>

            <form onSubmit={handleSetCustomPassword} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-blue-100 uppercase mb-1">
                  Definir Nova Palavra-Passe
                </label>
                <input
                  type="text"
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  placeholder="Ex: 1234 ou nova-passe"
                  className="w-full rounded-xl border border-[#d3af37]/40 bg-white p-2 text-xs text-[#132c54] font-mono font-bold focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#d3af37] py-2 text-xs font-serif font-bold text-[#132c54] hover:bg-[#e6c348] shadow-sm"
                >
                  Definir esta Nova Palavra-Passe
                </button>

                <button
                  type="button"
                  onClick={handleResetToDefault}
                  className="w-full rounded-xl bg-[#132c54] py-2 text-xs font-serif font-bold text-[#d3af37] border border-[#d3af37]/40 hover:bg-[#1c3d73] shadow-sm"
                >
                  Restaurar para a Predefinida (1234)
                </button>

                <button
                  type="button"
                  onClick={() => setShowRecoveryMode(false)}
                  className="text-center text-xs font-semibold text-blue-200 underline mt-1 hover:text-white"
                >
                  Voltar ao Login
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

