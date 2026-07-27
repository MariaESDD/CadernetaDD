import React, { useState } from 'react';
import { BackupSnapshot } from '../types';
import { X, Download, Upload, History, ShieldCheck, CheckCircle2, RotateCcw, FileJson, AlertTriangle } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  backups: BackupSnapshot[];
  onRestore: (snapshot: BackupSnapshot) => void;
  onExportJSON: () => void;
  onImportJSON: (jsonText: string) => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  isOpen,
  onClose,
  backups,
  onRestore,
  onExportJSON,
  onImportJSON,
}) => {
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const content = event.target?.result as string;
          onImportJSON(content);
          soundManager.playStickerSound();
          setSuccessMsg('Cópia de segurança restaurada com sucesso!');
          setErrorMsg('');
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : 'Erro ao importar ficheiro.';
          setErrorMsg(message);
          setSuccessMsg('');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl rounded-3xl border-2 border-[#d3af37]/40 bg-[#2b74c1] p-6 text-white shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#d3af37]/20 pb-3 mb-4">
          <div className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d3af37] text-[#132c54] shadow-sm">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-white">Cópias de Segurança Automáticas</h3>
              <p className="text-xs text-blue-200 font-semibold">Proteção contínua contra perda de dados da sua caderneta</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-white hover:bg-[#132c54] hover:text-[#d3af37] border border-[#d3af37]/30">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Action Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <button
            onClick={() => {
              soundManager.playClick();
              onExportJSON();
              setSuccessMsg('Ficheiro de cópia descarregado com sucesso!');
            }}
            className="flex items-center justify-center space-x-2 rounded-2xl bg-[#d3af37] border border-[#d3af37] p-3 text-xs font-serif font-bold text-[#132c54] hover:bg-[#e6c348] transition-colors shadow-sm"
          >
            <Download className="h-4 w-4" />
            <span>Descarregar Cópia JSON (.json)</span>
          </button>

          <label className="flex items-center justify-center space-x-2 rounded-2xl bg-[#132c54] border border-[#d3af37]/40 p-3 text-xs font-serif font-bold text-white hover:bg-[#1c3d73] transition-colors cursor-pointer">
            <Upload className="h-4 w-4 text-[#d3af37]" />
            <span>Restaurar Ficheiro JSON</span>
            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        {/* Feedback Messages */}
        {successMsg && (
          <div className="mb-4 flex items-center space-x-2 rounded-xl bg-emerald-950 p-3 border border-emerald-700 text-xs text-emerald-300 font-bold">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 flex items-center space-x-2 rounded-xl bg-rose-950 p-3 border border-rose-700 text-xs text-rose-300 font-bold">
            <AlertTriangle className="h-4 w-4 flex-shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* History of Auto Backups */}
        <div>
          <h4 className="text-xs font-serif font-bold uppercase tracking-wider text-blue-100 mb-2 flex items-center space-x-1.5">
            <History className="h-4 w-4 text-[#d3af37]" />
            <span>Histórico de Salvaguardas Automáticas ({backups.length})</span>
          </h4>

          {backups.length === 0 ? (
            <div className="rounded-2xl border border-[#d3af37]/30 bg-[#1c3d73] p-6 text-center text-xs text-blue-200 font-semibold">
              Ainda não existem cópias anteriores. A primeira será criada na próxima alteração.
            </div>
          ) : (
            <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
              {backups.map((snap) => (
                <div
                  key={snap.id}
                  className="flex items-center justify-between rounded-2xl border border-[#d3af37]/30 bg-[#1c3d73] p-3 text-xs hover:border-[#d3af37] transition-colors"
                >
                  <div className="space-y-0.5">
                    <p className="font-serif font-bold text-white">{snap.label}</p>
                    <p className="text-[11px] text-blue-200 font-medium">
                      {new Date(snap.timestamp).toLocaleString('pt-PT')} • {snap.stickersCount} cromos ({snap.stuckCount} colados)
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      soundManager.playStickerSound();
                      onRestore(snap);
                      setSuccessMsg(`Restaurada cópia de ${new Date(snap.timestamp).toLocaleTimeString('pt-PT')}!`);
                    }}
                    className="inline-flex items-center space-x-1 rounded-full bg-[#d3af37] px-3.5 py-1.5 text-xs font-serif font-bold text-[#132c54] hover:bg-[#e6c348] transition-colors shadow"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Restaurar</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 pt-3 border-t border-[#d3af37]/20 text-right">
          <button
            onClick={onClose}
            className="rounded-full bg-[#132c54] border border-[#d3af37]/40 px-5 py-2 text-xs font-serif font-bold text-white hover:bg-[#1c3d73]"
          >
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
};
