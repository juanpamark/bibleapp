'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  X,
  Search,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Clock,
  Download,
  CheckCircle2,
} from 'lucide-react';
import { NT_BOOKS, OT_BOOKS, AVAILABLE_BOOKS, BookMeta, getBookMeta } from '@/lib/constants';
import { getRecentPassages, LastReadPosition } from '@/lib/storage';
import { useSwipeToClose } from '@/lib/useSwipeToClose';
import {
  getOfflineBibleMeta,
  downloadFullNTOffline,
  OfflineBibleMeta,
  OfflineDownloadProgress,
} from '@/lib/offline-bible';

interface BookChapterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  currentBookCode: string;
  currentChapter: number;
}

export default function BookChapterSheet({
  isOpen,
  onClose,
  currentBookCode,
  currentChapter,
}: BookChapterSheetProps) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [expandedBook, setExpandedBook] = useState<string>(currentBookCode);
  const [recents, setRecents] = useState<LastReadPosition[]>([]);
  const [offlineMeta, setOfflineMeta] = useState<OfflineBibleMeta>({
    downloadedBooks: [],
    totalChapters: 0,
    totalVerses: 0,
    completedAt: null,
  });
  const [downloadingOffline, setDownloadingOffline] = useState(false);
  const [offlineProgress, setOfflineProgress] = useState<OfflineDownloadProgress | null>(null);
  const activeBookRowRef = useRef<HTMLDivElement | null>(null);
  const wasOpenRef = useRef(false);

  const { scrollContainerRef, headerTouchHandlers, bodyTouchHandlers, sheetStyle } =
    useSwipeToClose({ onClose });

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      setExpandedBook(currentBookCode.toUpperCase());
      setRecents(getRecentPassages());
      setOfflineMeta(getOfflineBibleMeta());
      setSearch('');
      window.dispatchEvent(new CustomEvent('biblia-toggle-nav', { detail: { visible: false } }));

      const timer = window.setTimeout(() => {
        activeBookRowRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }, 90);
      return () => window.clearTimeout(timer);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      window.dispatchEvent(new CustomEvent('biblia-toggle-nav', { detail: { visible: true } }));
    }
  }, [isOpen, currentBookCode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const { filteredOT, filteredNT } = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filterList = (list: BookMeta[]) =>
      q
        ? list.filter(
            (b) =>
              b.name.toLowerCase().includes(q) ||
              b.code.toLowerCase().includes(q) ||
              b.genre.toLowerCase().includes(q)
          )
        : list;

    return {
      filteredOT: filterList(OT_BOOKS),
      filteredNT: filterList(NT_BOOKS),
    };
  }, [search]);

  if (!isOpen) return null;

  const navigateTo = (bookCode: string, chapter: number) => {
    onClose();
    router.push(`/lector/${bookCode}/${chapter}`);
  };

  const handleToggleBook = (b: BookMeta) => {
    setExpandedBook((prev) => (prev === b.code ? '' : b.code));
  };

  const handleQuickOfflineDownload = async () => {
    if (downloadingOffline) return;
    setDownloadingOffline(true);
    try {
      const meta = await downloadFullNTOffline((p) => setOfflineProgress(p));
      setOfflineMeta(meta);
    } catch {
      // Silencioso si falla red; el usuario puede reintentar
    } finally {
      setDownloadingOffline(false);
      setOfflineProgress(null);
    }
  };

  const renderBookRow = (b: BookMeta) => {
    const isExpanded = expandedBook === b.code;
    const isCurrentBook = b.code === currentBookCode.toUpperCase();

    return (
      <div key={b.code} ref={isCurrentBook ? activeBookRowRef : null}>
        <button
          type="button"
          onClick={() => handleToggleBook(b)}
          aria-expanded={isExpanded}
          className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-left transition-colors active:scale-[0.99] ${
            isExpanded || isCurrentBook
              ? 'bg-surface-container-low/80 text-on-surface'
              : 'hover:bg-surface-container-low/50 text-on-surface'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`font-serif text-[14px] sm:text-[15px] uppercase tracking-wide truncate ${
                isCurrentBook ? 'font-bold text-primary' : 'font-semibold'
              }`}
            >
              {b.name}
            </span>
            {!b.isAvailable && (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant flex-shrink-0">
                Próximamente
              </span>
            )}
          </div>

          <div className="flex items-center flex-shrink-0 text-on-surface-variant">
            {isExpanded ? (
              <ChevronDown className="w-4 h-4 text-primary" />
            ) : (
              <ChevronRight className="w-4 h-4 text-outline" />
            )}
          </div>
        </button>

        {/* Acordeón de Contexto (Cap. 0) + Capítulos */}
        {isExpanded && (
          <div className="px-3 pt-2 pb-4 space-y-2.5 animate-fade-in">
            {b.isAvailable ? (
              <>
                <button
                  type="button"
                  onClick={() => navigateTo(b.code, 0)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left transition-all active:scale-[0.99] ${
                    isCurrentBook && currentChapter === 0
                      ? 'bg-primary text-on-primary border-primary font-semibold'
                      : 'bg-surface-container-low hover:bg-surface-container border-outline-variant/40 text-on-surface'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <BookOpen
                      className={`w-4 h-4 ${
                        isCurrentBook && currentChapter === 0 ? 'text-on-primary' : 'text-primary'
                      }`}
                    />
                    <div>
                      <span className="text-xs font-semibold block">Contexto del libro</span>
                      <span
                        className={`text-[11px] block ${
                          isCurrentBook && currentChapter === 0
                            ? 'text-on-primary/80'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        Autor, destinatarios y propósito antes del capítulo 1
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-75" />
                </button>

                <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
                  {Array.from({ length: b.chapters }, (_, i) => i + 1).map((c) => {
                    const isCurrentChapter = isCurrentBook && c === currentChapter;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => navigateTo(b.code, c)}
                        className={`h-11 rounded-xl flex items-center justify-center text-sm font-semibold tabular-nums transition-all active:scale-95 ${
                          isCurrentChapter
                            ? 'bg-primary text-on-primary shadow-xs font-bold'
                            : b.isAvailable
                            ? 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                            : 'bg-surface-container-low/70 hover:bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <p className="text-xs text-on-surface-variant py-2 px-1">
                Este libro del Antiguo Testamento se habilitará cuando iniciemos la traducción del texto hebreo y arameo.
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  const totalMatches = filteredOT.length + filteredNT.length;
  const isNtOfflineReady = Boolean(
    offlineMeta.completedAt && offlineMeta.downloadedBooks.length >= AVAILABLE_BOOKS.length
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Seleccionar libro y capítulo"
      className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center sm:p-4"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <div
        style={sheetStyle}
        className="relative w-full sm:max-w-lg bg-surface-container-lowest text-on-surface rounded-none sm:rounded-3xl shadow-2xl sm:border sm:border-outline-variant/50 h-[100dvh] sm:h-[92vh] flex flex-col z-10 animate-slide-up sm:animate-fade-in overflow-hidden pt-[env(safe-area-inset-top)] sm:pt-0"
      >
        {/* Zona superior deslizable hacia abajo para cerrar */}
        <div {...headerTouchHandlers} className="touch-none select-none">
          <div className="w-10 h-1 bg-outline-variant rounded-full mx-auto mt-2.5 sm:hidden" />

          <div className="px-4 pt-3 pb-3 border-b border-outline-variant/30 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-lg font-bold text-on-surface">Libros</h2>

              <div className="flex items-center gap-1.5">
                {isNtOfflineReady ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 text-[11px] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Offline listo</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleQuickOfflineDownload()}
                    disabled={downloadingOffline}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container hover:bg-surface-container-high text-xs font-semibold text-primary active:scale-95 transition-all tabular-nums"
                    title="Guardar los 27 libros del Nuevo Testamento para leer sin internet"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>
                      {downloadingOffline
                        ? `Descargando ${offlineProgress?.percent || 0}%`
                        : 'Guardar offline'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar selector"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container active:scale-95 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Buscador rápido en todos los libros */}
            <div className="relative">
              <Search className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar libro (ej. Juan, Romanos, Salmos...)"
                className="w-full pl-9 pr-8 py-2 rounded-full bg-surface-container text-sm text-on-surface placeholder:text-outline outline-none border border-transparent focus:border-primary/50 transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Lista unificada en orden bíblico (AT + NT) */}
        <div
          ref={scrollContainerRef}
          {...bodyTouchHandlers}
          className="flex-1 overflow-y-auto px-3 py-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] space-y-4"
        >
          {/* Recientes */}
          {!search && recents.length > 0 && (
            <div className="px-1">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-on-surface-variant mb-2">
                <Clock className="w-3.5 h-3.5" />
                <span>Recientes</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {recents.map((item) => {
                  const meta = getBookMeta(item.book);
                  if (!meta) return null;
                  return (
                    <button
                      key={`${item.book}-${item.chapter}`}
                      type="button"
                      onClick={() => navigateTo(item.book, item.chapter)}
                      className="flex-shrink-0 px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-xs font-medium text-on-surface transition-all active:scale-95"
                    >
                      {meta.name} {item.chapter === 0 ? '· Contexto' : item.chapter}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Bloque Antiguo Testamento */}
          {filteredOT.length > 0 && (
            <section className="space-y-1">
              <h3 className="px-3 pt-1 pb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
                Antiguo Testamento
              </h3>
              <div className="space-y-0.5">{filteredOT.map(renderBookRow)}</div>
            </section>
          )}

          {/* Bloque Nuevo Testamento */}
          {filteredNT.length > 0 && (
            <section className="space-y-1">
              <h3 className="px-3 pt-3 pb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
                Nuevo Testamento
              </h3>
              <div className="space-y-0.5">{filteredNT.map(renderBookRow)}</div>
            </section>
          )}

          {totalMatches === 0 && (
            <div className="py-12 text-center text-sm text-on-surface-variant">
              No se encontraron libros para «{search}».
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
