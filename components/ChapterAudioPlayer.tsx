'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, SkipBack, SkipForward, X, Volume2 } from 'lucide-react';
import { VerseRecord } from '@/lib/supabase';

interface ChapterAudioPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  bookName: string;
  chapter: number;
  verses: VerseRecord[];
  initialVerseIndex?: number;
  onActiveVerseChange?: (verseNum: number | null) => void;
}

const SPEED_OPTIONS = [0.85, 1, 1.15, 1.3] as const;

function pickBestSpanishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;
  const esVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  if (esVoices.length === 0) return null;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    let score = 0;
    const lang = v.lang.toLowerCase();
    const name = v.name.toLowerCase();
    if (
      lang.includes('es-mx') ||
      lang.includes('es-419') ||
      lang.includes('es-us') ||
      lang.includes('es-co')
    ) {
      score += 40;
    } else if (lang.startsWith('es') && !lang.includes('es-es')) {
      score += 25;
    } else {
      score += 10;
    }
    if (name.includes('natural') || name.includes('neural') || name.includes('online')) score += 35;
    if (
      name.includes('google') ||
      name.includes('paulina') ||
      name.includes('sabina') ||
      name.includes('dalia')
    ) {
      score += 20;
    }
    if (!v.localService) score += 8;
    return score;
  };

  return [...esVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] || esVoices[0];
}

export default function ChapterAudioPlayer({
  isOpen,
  onClose,
  bookName,
  chapter,
  verses,
  initialVerseIndex = 0,
  onActiveVerseChange,
}: ChapterAudioPlayerProps) {
  const [supported, setSupported] = useState(true);
  const [voiceUnavailable, setVoiceUnavailable] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(initialVerseIndex);
  const [rate, setRate] = useState<number>(1);

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speakTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentIndexRef = useRef(initialVerseIndex);
  const rateRef = useRef(1);
  const isPlayingRef = useRef(false);
  const sessionTokenRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  const stopSpeech = useCallback(() => {
    sessionTokenRef.current += 1;
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (speakTimerRef.current) {
      clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    utteranceRef.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {}
    }
  }, []);

  const updateMediaSession = useCallback(
    (verseNum: number, playing: boolean) => {
      if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
      try {
        if (typeof MediaMetadata !== 'undefined') {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: `${bookName} ${chapter}:${verseNum}`,
            artist: 'Biblia · TDO',
            album: `${bookName} · Capítulo ${chapter}`,
            artwork: [
              { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
              { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
            ],
          });
        }
        navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
      } catch {}
    },
    [bookName, chapter]
  );

  const speakAtIndex = useCallback(
    (idx: number, overrideRate?: number) => {
      if (
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        verses.length === 0
      ) {
        return;
      }

      if (idx < 0 || idx >= verses.length) {
        stopSpeech();
        onActiveVerseChange?.(null);
        return;
      }

      const token = ++sessionTokenRef.current;
      if (speakTimerRef.current) {
        clearTimeout(speakTimerRef.current);
        speakTimerRef.current = null;
      }

      const synth = window.speechSynthesis;
      const hadActiveSpeech = synth.speaking || synth.pending;
      if (hadActiveSpeech) {
        try {
          synth.cancel();
        } catch {}
      }

      const target = verses[idx];
      currentIndexRef.current = idx;
      setCurrentIndex(idx);
      setVoiceUnavailable(false);
      isPlayingRef.current = true;
      setIsPlaying(true);
      onActiveVerseChange?.(target.verse);
      updateMediaSession(target.verse, true);

      const el = document.getElementById(`verse-${target.verse}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      const enqueueUtterance = () => {
        if (sessionTokenRef.current !== token) return;

        const spokenText =
          idx === 0
            ? `${bookName}, capítulo ${chapter}. ${target.translation}`
            : target.translation;

        const utterance = new SpeechSynthesisUtterance(spokenText);
        // Mantener referencia viva para evitar recolección de basura prematura en Chrome/Safari
        utteranceRef.current = utterance;

        const availableVoices =
          voicesRef.current.length > 0 ? voicesRef.current : synth.getVoices();
        const voice = pickBestSpanishVoice(availableVoices);
        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang;
        } else {
          utterance.lang = 'es-419';
        }
        utterance.rate = overrideRate ?? rateRef.current;
        utterance.pitch = 1;

        const enqueuedAt = performance.now();
        let started = false;

        utterance.onstart = () => {
          started = true;
        };

        utterance.onend = () => {
          if (sessionTokenRef.current !== token || !isPlayingRef.current) return;
          const elapsed = performance.now() - enqueuedAt;

          // Protección contra entornos sin voces del sistema (donde onend dispara en <180ms sin hablar):
          // evita saltar en cascada del versículo 1 al último.
          if (!started && elapsed < 220) {
            isPlayingRef.current = false;
            setIsPlaying(false);
            setVoiceUnavailable(true);
            updateMediaSession(target.verse, false);
            return;
          }

          const nextIdx = idx + 1;
          if (nextIdx < verses.length) {
            speakAtIndex(nextIdx);
          } else {
            isPlayingRef.current = false;
            setIsPlaying(false);
            onActiveVerseChange?.(null);
            updateMediaSession(target.verse, false);
          }
        };

        utterance.onerror = () => {
          if (sessionTokenRef.current !== token) return;
          isPlayingRef.current = false;
          setIsPlaying(false);
          updateMediaSession(target.verse, false);
        };

        try {
          synth.resume?.();
          synth.speak(utterance);
        } catch {
          isPlayingRef.current = false;
          setIsPlaying(false);
          setVoiceUnavailable(true);
        }
      };

      // En Blink/Chromium, cancelar y hablar en el mismo tick puede abortar la nueva locución
      if (hadActiveSpeech) {
        speakTimerRef.current = setTimeout(enqueueUtterance, 45);
      } else {
        enqueueUtterance();
      }
    },
    [bookName, chapter, verses, onActiveVerseChange, stopSpeech, updateMediaSession]
  );

  // Preparar versículo inicial al abrir el reproductor
  useEffect(() => {
    if (!isOpen) {
      stopSpeech();
      onActiveVerseChange?.(null);
      return;
    }
    const startIdx = Math.max(0, Math.min(initialVerseIndex, Math.max(0, verses.length - 1)));
    setCurrentIndex(startIdx);
    currentIndexRef.current = startIdx;
    setVoiceUnavailable(false);
    if (supported && verses.length > 0) {
      speakAtIndex(startIdx);
    }
  }, [isOpen, bookName, chapter, verses.length]); // eslint-disable-line react-hooks/exhaustive-deps

  // Controles de pantalla bloqueada / audífonos (Media Session API)
  useEffect(() => {
    if (!isOpen || typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.setActionHandler('play', () => {
        speakAtIndex(currentIndexRef.current);
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        stopSpeech();
        const v = verses[currentIndexRef.current];
        if (v) updateMediaSession(v.verse, false);
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => {
        const prev = Math.max(0, currentIndexRef.current - 1);
        speakAtIndex(prev);
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => {
        const next = Math.min(verses.length - 1, currentIndexRef.current + 1);
        speakAtIndex(next);
      });
      navigator.mediaSession.setActionHandler('stop', () => {
        stopSpeech();
        onActiveVerseChange?.(null);
      });
    } catch {}

    return () => {
      try {
        navigator.mediaSession.setActionHandler('play', null);
        navigator.mediaSession.setActionHandler('pause', null);
        navigator.mediaSession.setActionHandler('previoustrack', null);
        navigator.mediaSession.setActionHandler('nexttrack', null);
        navigator.mediaSession.setActionHandler('stop', null);
      } catch {}
    };
  }, [isOpen, verses, speakAtIndex, stopSpeech, onActiveVerseChange, updateMediaSession]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  if (!isOpen) return null;

  const activeVerse = verses[currentIndex];

  const handleStepVerse = (delta: number) => {
    const nextIdx = Math.max(0, Math.min(verses.length - 1, currentIndex + delta));
    currentIndexRef.current = nextIdx;
    setCurrentIndex(nextIdx);
    const target = verses[nextIdx];
    if (target) {
      onActiveVerseChange?.(target.verse);
      const el = document.getElementById(`verse-${target.verse}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (isPlayingRef.current || !voiceUnavailable) {
      speakAtIndex(nextIdx);
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopSpeech();
      if (activeVerse) updateMediaSession(activeVerse.verse, false);
    } else {
      speakAtIndex(currentIndexRef.current);
    }
  };

  const handleCycleSpeed = () => {
    const nextIdx =
      (SPEED_OPTIONS.indexOf(rate as (typeof SPEED_OPTIONS)[number]) + 1) % SPEED_OPTIONS.length;
    const nextRate = SPEED_OPTIONS[nextIdx];
    rateRef.current = nextRate;
    setRate(nextRate);
    if (isPlayingRef.current) {
      speakAtIndex(currentIndexRef.current, nextRate);
    }
  };

  const handleClose = () => {
    stopSpeech();
    onActiveVerseChange?.(null);
    onClose();
  };

  return (
    <div className="fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] md:bottom-5 z-40 flex justify-center px-3 pointer-events-none">
      <div
        role="region"
        aria-label={`Audio lectura de ${bookName} ${chapter}`}
        className="pointer-events-auto w-full max-w-md liquid-glass-elevated rounded-full px-3 py-2 flex items-center justify-between gap-2 animate-dock-in"
      >
        {!supported ? (
          <div className="flex-1 px-2 text-xs text-on-surface-variant">
            Tu navegador no admite síntesis de voz integrada.
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 min-w-0 pl-1">
              <span className="w-8 h-8 rounded-full bg-primary/12 text-primary flex items-center justify-center flex-shrink-0">
                <Volume2 className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-on-surface truncate tabular-nums">
                  {bookName} {chapter}:{activeVerse?.verse || 1}
                </p>
                <p className="text-[11px] text-on-surface-variant tabular-nums truncate">
                  {voiceUnavailable
                    ? 'Activa una voz en ajustes del sistema'
                    : `Versículo ${Math.min(currentIndex + 1, verses.length)} de ${verses.length}`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                type="button"
                onClick={handleCycleSpeed}
                aria-label={`Velocidad de lectura ${rate}x`}
                title="Cambiar velocidad"
                className="px-2 py-1 rounded-full bg-on-surface/[0.06] hover:bg-on-surface/[0.12] text-[11px] font-semibold text-on-surface tabular-nums active:scale-95 transition-all"
              >
                {rate}x
              </button>

              <button
                type="button"
                onClick={() => handleStepVerse(-1)}
                disabled={currentIndex <= 0}
                aria-label="Versículo anterior"
                className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-on-surface/[0.08] disabled:opacity-35 active:scale-95 transition-all"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={
                  isPlaying ? 'Pausar lectura en voz alta' : 'Reproducir lectura en voz alta'
                }
                className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-xs active:scale-95 transition-all"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleStepVerse(1)}
                disabled={currentIndex >= verses.length - 1}
                aria-label="Siguiente versículo"
                className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-on-surface/[0.08] disabled:opacity-35 active:scale-95 transition-all"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>
          </>
        )}

        <button
          type="button"
          onClick={handleClose}
          aria-label="Cerrar audio lectura"
          className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-on-surface/10 active:scale-95 transition-colors flex-shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
