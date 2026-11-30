'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { X, Share2, Download, Copy, Check, Smartphone, Square } from 'lucide-react';
import { APP_PUBLIC_URL } from '@/lib/share';

export interface ShareCardPayload {
  reference: string;
  text: string;
  shareUrl?: string;
}

interface VerseShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  payload: ShareCardPayload | null;
}

type CardAspect = 'story' | 'square';

interface CardThemeSpec {
  id: 'obsidian' | 'parchment' | 'dawn' | 'olive';
  label: string;
  swatch: string;
  bgStart: string;
  bgEnd: string;
  glowColor: string;
  textColor: string;
  accentColor: string;
  mutedColor: string;
  ruleColor: string;
}

const CARD_THEMES: CardThemeSpec[] = [
  {
    id: 'obsidian',
    label: 'Obsidiana',
    swatch: '#111114',
    bgStart: '#0B0B0D',
    bgEnd: '#18181C',
    glowColor: 'rgba(255, 255, 255, 0.06)',
    textColor: '#F5F5F6',
    accentColor: '#E4E4E7',
    mutedColor: 'rgba(228, 228, 231, 0.62)',
    ruleColor: 'rgba(255, 255, 255, 0.18)',
  },
  {
    id: 'parchment',
    label: 'Pergamino',
    swatch: '#F5EFE6',
    bgStart: '#FAF6F1',
    bgEnd: '#EDE3D6',
    glowColor: 'rgba(154, 67, 34, 0.08)',
    textColor: '#1B1816',
    accentColor: '#9A4322',
    mutedColor: 'rgba(62, 52, 46, 0.68)',
    ruleColor: 'rgba(154, 67, 34, 0.24)',
  },
  {
    id: 'dawn',
    label: 'Alba',
    swatch: '#382317',
    bgStart: '#1C130E',
    bgEnd: '#3B2518',
    glowColor: 'rgba(235, 192, 117, 0.16)',
    textColor: '#FAF6F1',
    accentColor: '#FCE1AE',
    mutedColor: 'rgba(250, 246, 241, 0.66)',
    ruleColor: 'rgba(252, 225, 174, 0.24)',
  },
  {
    id: 'olive',
    label: 'Olivo',
    swatch: '#1D2C25',
    bgStart: '#111A16',
    bgEnd: '#203129',
    glowColor: 'rgba(190, 222, 204, 0.11)',
    textColor: '#F4F7F5',
    accentColor: '#CFE3D6',
    mutedColor: 'rgba(244, 247, 245, 0.64)',
    ruleColor: 'rgba(207, 227, 214, 0.22)',
  },
];

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawEditorialVerseCard(
  canvas: HTMLCanvasElement,
  payload: ShareCardPayload,
  theme: CardThemeSpec,
  aspect: CardAspect
): void {
  const width = 1080;
  const height = aspect === 'story' ? 1920 : 1080;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Fondo editorial con degradado suave y luz ambiental radial
  const grad = ctx.createLinearGradient(0, 0, width * 0.35, height);
  grad.addColorStop(0, theme.bgStart);
  grad.addColorStop(1, theme.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  const radial = ctx.createRadialGradient(
    width * 0.5,
    height * 0.32,
    40,
    width * 0.5,
    height * 0.32,
    width * 0.78
  );
  radial.addColorStop(0, theme.glowColor);
  radial.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, width, height);

  // 2. Marco interior fino tipo libro impreso
  const frameInset = aspect === 'story' ? 68 : 56;
  ctx.strokeStyle = theme.ruleColor;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(
    frameInset,
    frameInset,
    width - frameInset * 2,
    height - frameInset * 2
  );

  // 3. Cálculo dinámico de tamaño tipográfico según extensión del pasaje
  const padX = aspect === 'story' ? 128 : 116;
  const maxTextWidth = width - padX * 2;
  const maxTextHeight = aspect === 'story' ? 1060 : 560;
  const quoted = `«${payload.text.trim()}»`;

  let fontSize = aspect === 'story' ? 62 : 52;
  let lineHeight = Math.round(fontSize * 1.48);
  let lines: string[] = [];

  while (fontSize >= 28) {
    ctx.font = `400 ${fontSize}px Georgia, "Times New Roman", serif`;
    lineHeight = Math.round(fontSize * 1.48);
    lines = wrapTextLines(ctx, quoted, maxTextWidth);
    if (lines.length * lineHeight <= maxTextHeight) {
      break;
    }
    fontSize -= 3;
  }

  // Si aún excede en pasajes muy largos, recortar con puntos suspensivos limpios
  const maxAllowedLines = Math.max(4, Math.floor(maxTextHeight / lineHeight));
  if (lines.length > maxAllowedLines) {
    lines = lines.slice(0, maxAllowedLines);
    lines[lines.length - 1] = lines[lines.length - 1].replace(/[».,;:\s]+$/, '') + '…»';
  }

  const blockHeight = lines.length * lineHeight;
  const refSpacing = aspect === 'story' ? 76 : 56;
  const totalCenterHeight = blockHeight + refSpacing + 46;
  const startY = Math.round((height - totalCenterHeight) / 2) + fontSize;

  // 4. Dibujar texto bíblico
  ctx.fillStyle = theme.textColor;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `400 ${fontSize}px Georgia, "Times New Roman", serif`;

  lines.forEach((line, idx) => {
    ctx.fillText(line, padX, startY + idx * lineHeight);
  });

  // 5. Línea divisoria corta + Cita bíblica
  const ruleY = startY + (lines.length - 1) * lineHeight + Math.round(refSpacing * 0.6);
  ctx.strokeStyle = theme.accentColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(padX, ruleY);
  ctx.lineTo(padX + 84, ruleY);
  ctx.stroke();

  const refY = ruleY + Math.round(refSpacing * 0.72);
  ctx.fillStyle = theme.accentColor;
  ctx.font = `700 ${aspect === 'story' ? 34 : 30}px Georgia, "Times New Roman", serif`;
  ctx.fillText(`${payload.reference} · TDO`, padX, refY);

  // 6. Firma inferior discreta
  const footerY = height - frameInset - (aspect === 'story' ? 58 : 44);
  ctx.fillStyle = theme.mutedColor;
  ctx.font = `600 21px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillText('BIBLIA · TDO   |   Traducción Directa del Original', padX, footerY);
}

export default function VerseShareModal({
  isOpen,
  onClose,
  payload,
}: VerseShareModalProps) {
  const [themeId, setThemeId] = useState<CardThemeSpec['id']>('obsidian');
  const [aspect, setAspect] = useState<CardAspect>('story');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [blobState, setBlobState] = useState<Blob | null>(null);
  const [copiedText, setCopiedText] = useState(false);
  const [sharingImage, setSharingImage] = useState(false);
  const wasOpenRef = useRef(false);
  const prevUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      window.dispatchEvent(new CustomEvent('biblia-toggle-nav', { detail: { visible: false } }));
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      window.dispatchEvent(new CustomEvent('biblia-toggle-nav', { detail: { visible: true } }));
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const renderCard = useCallback(() => {
    if (!isOpen || !payload || typeof document === 'undefined') return;
    const spec = CARD_THEMES.find((t) => t.id === themeId) || CARD_THEMES[0];
    const canvas = document.createElement('canvas');
    drawEditorialVerseCard(canvas, payload, spec, aspect);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const nextUrl = URL.createObjectURL(blob);
        if (prevUrlRef.current) {
          URL.revokeObjectURL(prevUrlRef.current);
        }
        prevUrlRef.current = nextUrl;
        setBlobState(blob);
        setPreviewUrl(nextUrl);
      },
      'image/png',
      0.95
    );
  }, [isOpen, payload, themeId, aspect]);

  useEffect(() => {
    renderCard();
  }, [renderCard]);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) {
        URL.revokeObjectURL(prevUrlRef.current);
        prevUrlRef.current = null;
      }
    };
  }, []);

  if (!isOpen || !payload) return null;

  const plainShareText = `«${payload.text.trim()}»\n— ${payload.reference} (TDO)\n${
    payload.shareUrl || APP_PUBLIC_URL
  }`;

  const fileSafeName = `biblia-tdo-${payload.reference
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')}.png`;

  const handleDownloadPng = () => {
    if (!previewUrl) return;
    const a = document.createElement('a');
    a.href = previewUrl;
    a.download = fileSafeName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleShareImage = async () => {
    if (!blobState) return;
    setSharingImage(true);
    try {
      const file = new File([blobState], fileSafeName, { type: 'image/png' });
      const nav = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
      };
      if (nav.share && nav.canShare?.({ files: [file] })) {
        await nav.share({
          files: [file],
          title: `${payload.reference} · Biblia TDO`,
          text: `«${payload.text.trim()}» — ${payload.reference} (TDO)`,
        });
        setSharingImage(false);
        return;
      }
      // Si el navegador (ej. escritorio) no comparte archivos directos, descarga la imagen lista
      handleDownloadPng();
    } catch {
      // Cancelado por el usuario
    } finally {
      setSharingImage(false);
    }
  };

  const handleShareOrCopyText = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${payload.reference} · Biblia TDO`,
          text: plainShareText,
        });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(plainShareText);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 1800);
    } catch {}
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Compartir ${payload.reference}`}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[3px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md bg-surface-container-lowest text-on-surface rounded-t-3xl sm:rounded-3xl border border-outline-variant/50 shadow-2xl max-h-[92dvh] flex flex-col overflow-hidden animate-slide-up sm:animate-fade-in">
        <div className="px-5 py-3.5 border-b border-outline-variant/30 flex items-center justify-between gap-2">
          <h2 className="font-serif text-lg font-bold text-on-surface truncate">
            Compartir {payload.reference}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de compartir"
            className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container active:scale-95 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          {/* Vista previa de la postal generada */}
          <div className="rounded-2xl bg-surface-container-low border border-outline-variant/30 p-3 flex items-center justify-center">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`Postal de ${payload.reference}`}
                className={`rounded-xl shadow-md object-contain transition-all ${
                  aspect === 'story' ? 'max-h-[300px] sm:max-h-[330px]' : 'max-h-[260px] sm:max-h-[290px]'
                }`}
              />
            ) : (
              <div className="h-60 flex items-center justify-center text-xs text-on-surface-variant">
                Preparando postal…
              </div>
            )}
          </div>

          {/* Controles de formato (9:16 Stories / 1:1 Cuadrado) y paleta editorial */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="inline-flex items-center p-1 rounded-full bg-surface-container text-xs font-semibold">
              <button
                type="button"
                onClick={() => setAspect('story')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
                  aspect === 'story'
                    ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Historia 9:16</span>
              </button>
              <button
                type="button"
                onClick={() => setAspect('square')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
                  aspect === 'square'
                    ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Square className="w-3.5 h-3.5" />
                <span>Cuadrada 1:1</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {CARD_THEMES.map((t) => {
                const active = themeId === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    aria-label={`Estilo ${t.label}`}
                    title={t.label}
                    className={`w-7 h-7 rounded-full border border-outline-variant/60 transition-transform active:scale-95 ${
                      active ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface scale-105' : ''
                    }`}
                    style={{ backgroundColor: t.swatch }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Acciones: Compartir imagen, Guardar PNG o Enviar texto */}
        <div className="px-4 sm:px-5 py-3.5 border-t border-outline-variant/30 space-y-2 pb-[max(0.875rem,env(safe-area-inset-bottom,0px))]">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleShareImage}
              disabled={!blobState || sharingImage}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-primary hover:bg-tertiary text-on-primary text-xs sm:text-sm font-semibold shadow-xs active:scale-95 transition-all disabled:opacity-50"
            >
              <Share2 className="w-4 h-4" />
              <span>Compartir postal</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={!previewUrl}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-xs sm:text-sm font-semibold active:scale-95 transition-all disabled:opacity-50"
            >
              <Download className="w-4 h-4 text-primary" />
              <span>Guardar imagen</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleShareOrCopyText}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60 active:scale-[0.99] transition-all"
          >
            {copiedText ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Texto copiado al portapapeles</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Enviar o copiar solo como texto</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
