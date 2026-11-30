'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { X, Copy, Check, BookOpen, Edit3, Link2, ArrowUpRight } from 'lucide-react';
import { VerseRecord } from '@/lib/supabase';
import { getBookMeta } from '@/lib/constants';
import { fetchChapterWithCache } from '@/lib/chapter-cache';
import {
  tokenizeNoteWithRefs,
  getConnectedPassages,
  CrossRefTarget,
} from '@/lib/cross-references';

interface ExegesisDrawerProps {
  verse: VerseRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onAddNote?: (verse: VerseRecord) => void;
}

export default function ExegesisDrawer({
  verse,
  isOpen,
  onClose,
  onAddNote,
}: ExegesisDrawerProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [previewTarget, setPreviewTarget] = useState<CrossRefTarget | null>(null);
  const [previewText, setPreviewText] = useState<string | null>(null);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      setPreviewTarget(null);
      setPreviewText(null);
      window.dispatchEvent(new CustomEvent('biblia-toggle-nav', { detail: { visible: false } }));
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      window.dispatchEvent(new CustomEvent('biblia-toggle-nav', { detail: { visible: true } }));
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const noteTokens = useMemo(
    () => tokenizeNoteWithRefs(verse?.translation_notes || ''),
    [verse?.translation_notes]
  );

  const connectedPassages = useMemo(() => {
    if (!verse) return [];
    return getConnectedPassages(verse.book, verse.chapter, verse.verse, verse.translation_notes);
  }, [verse]);

  if (!isOpen || !verse) return null;

  const bookMeta = getBookMeta(verse.book);
  const bookName = bookMeta ? bookMeta.name : verse.book;
  const reference = `${bookName} ${verse.chapter}:${verse.verse}`;
  const isHebrewOrAramaic =
    bookMeta?.testament === 'AT' || /[\u0590-\u05FF]/.test(verse.greek_text || '');

  const handleSelectCrossRef = async (target: CrossRefTarget) => {
    if (!target.isAvailable) return;
    if (
      previewTarget &&
      previewTarget.book === target.book &&
      previewTarget.chapter === target.chapter &&
      previewTarget.verse === target.verse
    ) {
      setPreviewTarget(null);
      setPreviewText(null);
      return;
    }
    setPreviewTarget(target);
    setPreviewText(null);
    setLoadingPreview(true);
    try {
      const chVerses = await fetchChapterWithCache(target.book, target.chapter);
      const found = target.verse
        ? chVerses.find((v) => v.verse === target.verse)
        : chVerses[0];
      setPreviewText(found?.translation || 'Pasaje disponible al abrir el capítulo.');
    } catch {
      setPreviewText('Abre el pasaje para leerlo completo.');
    } finally {
      setLoadingPreview(false);
    }
  };

  const handleGoToCrossRef = (target: CrossRefTarget) => {
    onClose();
    router.push(
      `/lector/${target.book}/${target.chapter}${target.verse ? `?verse=${target.verse}` : ''}`
    );
  };

  const handleCopyNote = async () => {
    const textToCopy = `${reference} (TDO)\n«${verse.translation}»\n\nTexto original:\n${verse.greek_text}\n\nNota de estudio:\n${verse.translation_notes || 'Lectura directa del texto base.'}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error('Error al copiar:', e);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Estudio de ${reference}`}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-surface-container-lowest text-on-surface rounded-t-3xl sm:rounded-3xl shadow-2xl border border-outline-variant/50 max-h-[88dvh] flex flex-col z-10 animate-slide-up sm:animate-fade-in overflow-hidden">
        <div className="w-10 h-1 bg-outline-variant rounded-full mx-auto mt-2.5 sm:hidden" />

        {/* Header */}
        <div className="px-5 py-4 border-b border-outline-variant/30 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-lg font-bold text-primary">{reference}</h2>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant">
                TDO
              </span>
            </div>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Texto original y notas de traducción
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar estudio del versículo"
            className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container active:scale-95 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-on-surface-variant block">
              Traducción
            </span>
            <p className="font-serif text-base sm:text-lg leading-relaxed text-on-surface">
              «{verse.translation}»
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface-container-low space-y-1.5">
            <span className="text-xs font-semibold text-primary block">
              {isHebrewOrAramaic ? 'Texto hebreo / arameo original' : 'Texto griego original'}
            </span>
            <p
              dir={isHebrewOrAramaic ? 'rtl' : 'ltr'}
              className="font-serif text-lg sm:text-xl text-on-surface leading-relaxed"
            >
              {verse.greek_text || '(Texto original no disponible)'}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-on-surface">
              <BookOpen className="w-4 h-4 text-primary" />
              <h3 className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                Notas de estudio
              </h3>
            </div>
            {verse.translation_notes ? (
              <div className="text-sm sm:text-[15px] leading-relaxed text-on-surface/90 whitespace-pre-line">
                {noteTokens.map((tok, idx) => {
                  if (tok.type === 'text') {
                    return <span key={idx}>{tok.value}</span>;
                  }
                  if (!tok.target.isAvailable) {
                    return (
                      <span
                        key={idx}
                        title={`${tok.target.label} (Antiguo Testamento)`}
                        className="font-medium text-on-surface"
                      >
                        {tok.raw}
                      </span>
                    );
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => void handleSelectCrossRef(tok.target)}
                      className="inline font-semibold text-primary underline decoration-primary/45 underline-offset-2 hover:decoration-primary transition-colors"
                    >
                      {tok.raw}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant italic">
                Este versículo sigue de manera unánime la lectura de los manuscritos más antiguos.
              </p>
            )}
          </div>

          {/* Pasajes conectados y vista previa rápida sin perder la lectura */}
          {connectedPassages.length > 0 && (
            <div className="pt-2 border-t border-outline-variant/25 space-y-2.5">
              <div className="flex items-center gap-1.5 text-on-surface">
                <Link2 className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-semibold text-on-surface-variant">
                  Pasajes conectados (toca para previsualizar)
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {connectedPassages.map((ref) => {
                  const isActive =
                    previewTarget?.book === ref.book &&
                    previewTarget?.chapter === ref.chapter &&
                    previewTarget?.verse === ref.verse;
                  return (
                    <button
                      key={`${ref.book}-${ref.chapter}-${ref.verse || 1}`}
                      type="button"
                      onClick={() => void handleSelectCrossRef(ref)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 ${
                        isActive
                          ? 'bg-primary text-on-primary shadow-xs'
                          : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                      }`}
                    >
                      <span>{ref.label}</span>
                    </button>
                  );
                })}
              </div>

              {previewTarget && (
                <div className="p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/40 space-y-2 animate-fade-in">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-primary">{previewTarget.label}</span>
                    <button
                      type="button"
                      onClick={() => handleGoToCrossRef(previewTarget)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      <span>Abrir capítulo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="font-serif text-sm text-on-surface leading-relaxed">
                    {loadingPreview ? 'Cargando versículo…' : `«${previewText || ''}»`}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-outline-variant/30 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleCopyNote}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-on-surface bg-surface-container hover:bg-surface-container-high active:scale-95 transition-all"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-primary" />
                <span>Copiar estudio</span>
              </>
            )}
          </button>

          {onAddNote && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onAddNote(verse);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-primary hover:bg-tertiary text-on-primary active:scale-95 transition-all"
            >
              <Edit3 className="w-4 h-4" />
              <span>Escribir nota</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
