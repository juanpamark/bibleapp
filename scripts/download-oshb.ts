import * as fs from 'fs';
import * as path from 'path';

const OSHB_FILES: Record<string, string> = {
  GEN: 'Gen.xml',
  EXO: 'Exod.xml',
  LEV: 'Lev.xml',
  NUM: 'Num.xml',
  DEU: 'Deut.xml',
  JOS: 'Josh.xml',
  JDG: 'Judg.xml',
  RUT: 'Ruth.xml',
  '1SA': '1Sam.xml',
  '2SA': '2Sam.xml',
  '1KI': '1Kgs.xml',
  '2KI': '2Kgs.xml',
  '1CH': '1Chr.xml',
  '2CH': '2Chr.xml',
  EZR: 'Ezra.xml',
  NEH: 'Neh.xml',
  EST: 'Esth.xml',
  JOB: 'Job.xml',
  PSA: 'Ps.xml',
  PRO: 'Prov.xml',
  ECC: 'Eccl.xml',
  SNG: 'Song.xml',
  ISA: 'Isa.xml',
  JER: 'Jer.xml',
  LAM: 'Lam.xml',
  EZK: 'Ezek.xml',
  DAN: 'Dan.xml',
  HOS: 'Hos.xml',
  JOL: 'Joel.xml',
  AMO: 'Amos.xml',
  OBA: 'Obad.xml',
  JON: 'Jonah.xml',
  MIC: 'Mic.xml',
  NAM: 'Nah.xml',
  HAB: 'Hab.xml',
  ZEP: 'Zeph.xml',
  HAG: 'Hag.xml',
  ZEC: 'Zech.xml',
  MAL: 'Mal.xml',
};

export interface BaseVerse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface MorphWord {
  surface: string;
  lemma: string;
  morph: string;
  ketiv?: string;
  qere?: string;
}

export interface MorphVerse {
  book: string;
  chapter: number;
  verse: number;
  wlcRef?: string;
  lang: 'he' | 'arc';
  text: string;
  words: MorphWord[];
  variants: Array<{ ketiv: string; qere: string; lemma?: string; morph?: string }>;
}

/**
 * Mapea referencias del Texto Masorético (WLC/BHS) a la numeración canónica estándar occidental/hispana
 * para mantener compatibilidad 100 % con OT_BOOKS, referencias cruzadas del NT y búsquedas del lector.
 */
function mapWlcRefToCanonical(
  book: string,
  ch: number,
  vs: number
): { chapter: number; verse: number } {
  switch (book) {
    case 'JON':
      if (ch === 2 && vs === 1) return { chapter: 1, verse: 17 };
      if (ch === 2 && vs >= 2) return { chapter: 2, verse: vs - 1 };
      return { chapter: ch, verse: vs };

    case 'MAL':
      if (ch === 3 && vs >= 19) return { chapter: 4, verse: vs - 18 };
      return { chapter: ch, verse: vs };

    case 'JOL':
      if (ch === 3) return { chapter: 2, verse: vs + 27 };
      if (ch === 4) return { chapter: 3, verse: vs };
      return { chapter: ch, verse: vs };

    case 'HOS':
      if (ch === 2 && vs <= 2) return { chapter: 1, verse: vs + 9 };
      if (ch === 2 && vs >= 3) return { chapter: 2, verse: vs - 2 };
      if (ch === 12 && vs === 1) return { chapter: 11, verse: 12 };
      if (ch === 12 && vs >= 2) return { chapter: 12, verse: vs - 1 };
      if (ch === 14 && vs === 1) return { chapter: 13, verse: 16 };
      if (ch === 14 && vs >= 2) return { chapter: 14, verse: vs - 1 };
      return { chapter: ch, verse: vs };

    case 'MIC':
      if (ch === 4 && vs === 14) return { chapter: 5, verse: 1 };
      if (ch === 5) return { chapter: 5, verse: vs + 1 };
      return { chapter: ch, verse: vs };

    case 'NAM':
      if (ch === 2 && vs === 1) return { chapter: 1, verse: 15 };
      if (ch === 2 && vs >= 2) return { chapter: 2, verse: vs - 1 };
      return { chapter: ch, verse: vs };

    case 'ZEC':
      if (ch === 2 && vs <= 4) return { chapter: 1, verse: vs + 17 };
      if (ch === 2 && vs >= 5) return { chapter: 2, verse: vs - 4 };
      return { chapter: ch, verse: vs };

    case 'GEN':
      if (ch === 32 && vs === 1) return { chapter: 31, verse: 55 };
      if (ch === 32 && vs >= 2) return { chapter: 32, verse: vs - 1 };
      return { chapter: ch, verse: vs };

    case 'EXO':
      if (ch === 7 && vs >= 26) return { chapter: 8, verse: vs - 25 };
      if (ch === 8) return { chapter: 8, verse: vs + 4 };
      if (ch === 21 && vs === 37) return { chapter: 22, verse: 1 };
      if (ch === 22) return { chapter: 22, verse: vs + 1 };
      return { chapter: ch, verse: vs };

    case 'ISA':
      if (ch === 8 && vs === 23) return { chapter: 9, verse: 1 };
      if (ch === 9) return { chapter: 9, verse: vs + 1 };
      return { chapter: ch, verse: vs };

    case 'DAN':
      if (ch === 3 && vs >= 31) return { chapter: 4, verse: vs - 30 };
      if (ch === 4) return { chapter: 4, verse: vs + 3 };
      if (ch === 6 && vs === 1) return { chapter: 5, verse: 31 };
      if (ch === 6 && vs >= 2) return { chapter: 6, verse: vs - 1 };
      return { chapter: ch, verse: vs };

    default:
      return { chapter: ch, verse: vs };
  }
}

function cleanSurfaceWord(raw: string): string {
  return raw.replace(/\//g, '').replace(/\s+/g, '').trim();
}

function parseVerseXml(
  bookCode: string,
  osisId: string,
  innerXml: string
): MorphVerse {
  const parts = osisId.split('.');
  const wlcCh = parseInt(parts[1], 10);
  const wlcVs = parseInt(parts[2], 10);
  const mapped = mapWlcRefToCanonical(bookCode, wlcCh, wlcVs);
  const wlcRef =
    mapped.chapter !== wlcCh || mapped.verse !== wlcVs ? `${wlcCh}:${wlcVs}` : undefined;

  const variants: Array<{ ketiv: string; qere: string; lemma?: string; morph?: string }> = [];
  const words: MorphWord[] = [];

  // 1. Transformar bloques Ketiv + Qere adyacentes en un marcador limpio
  let working = innerXml;

  // Caso A: <w type="x-ketiv" ...>KETIV</w> seguido de <note type="variant">...<rdg type="x-qere">...</rdg></note>
  working = working.replace(
    /<w\b[^>]*type="x-ketiv"[^>]*>([\s\S]*?)<\/w>\s*<note\b[^>]*type="variant"[^>]*>[\s\S]*?<rdg\b[^>]*type="x-qere"[^>]*>([\s\S]*?)<\/rdg>[\s\S]*?<\/note>/g,
    (_full, ketivRaw: string, qereInner: string) => {
      const ketivClean = cleanSurfaceWord(ketivRaw.replace(/<[^>]+>/g, ''));
      const qereWordMatches = Array.from(
        qereInner.matchAll(/<w\b([^>]*)>([\s\S]*?)<\/w>/g)
      );
      if (qereWordMatches.length === 0) {
        // Ketiv wela Qere (escrito pero no leído): conservar entre paréntesis
        variants.push({ ketiv: ketivClean, qere: '(omitido en Qere)' });
        return '';
      }
      const qereSurfaces = qereWordMatches.map((m) => cleanSurfaceWord(m[2]));
      const firstAttrs = qereWordMatches[0][1];
      const lemmaMatch = firstAttrs.match(/lemma="([^"]*)"/);
      const morphMatch = firstAttrs.match(/morph="([^"]*)"/);
      variants.push({
        ketiv: ketivClean,
        qere: qereSurfaces.join(' '),
        lemma: lemmaMatch?.[1],
        morph: morphMatch?.[1],
      });
      // Dejar las etiquetas <w> del Qere para que el tokenizador normal las procese en su lugar exacto
      return qereWordMatches.map((m) => m[0]).join(' ');
    }
  );

  // Caso B: Qere wela Ketiv (<note type="variant"><rdg type="x-qere"><w ...>...</w></rdg></note> sin ketiv previo)
  working = working.replace(
    /<note\b[^>]*type="variant"[^>]*>[\s\S]*?<rdg\b[^>]*type="x-qere"[^>]*>([\s\S]*?)<\/rdg>[\s\S]*?<\/note>/g,
    (_full, qereInner: string) => {
      const qereWordMatches = Array.from(
        qereInner.matchAll(/<w\b([^>]*)>([\s\S]*?)<\/w>/g)
      );
      const qereSurfaces = qereWordMatches.map((m) => cleanSurfaceWord(m[2]));
      if (qereSurfaces.length > 0) {
        variants.push({
          ketiv: '(ausente en Ketiv)',
          qere: qereSurfaces.join(' '),
        });
      }
      return qereWordMatches.map((m) => m[0]).join(' ');
    }
  );

  // Eliminar cualquier otro <note ...>...</note> editorial/aparato de OSHB para no contaminar el texto hebreo
  working = working.replace(/<note\b[^>]*>[\s\S]*?<\/note>/g, '');
  working = working.replace(/<note\b[^>]*\/>/g, '');

  // 2. Recorrer secuencialmente <w ...>...</w> y <seg ...>...</seg> para armar el texto hebreo exacto
  const tokenRegex = /<(w|seg)\b([^>]*)>([\s\S]*?)<\/\1>/g;
  const streamPieces: Array<{ kind: 'word' | 'maqqef' | 'sof' | 'paseq'; text: string }> = [];
  let hasAramaic = false;

  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(working)) !== null) {
    const tag = match[1];
    const attrs = match[2];
    const body = match[3];

    if (tag === 'w') {
      const surface = cleanSurfaceWord(body.replace(/<[^>]+>/g, ''));
      if (!surface) continue;
      const lemma = attrs.match(/lemma="([^"]*)"/)?.[1] || '';
      const morph = attrs.match(/morph="([^"]*)"/)?.[1] || '';
      if (morph.startsWith('A')) {
        hasAramaic = true;
      }
      words.push({ surface, lemma, morph });
      streamPieces.push({ kind: 'word', text: surface });
    } else if (tag === 'seg') {
      const segType = attrs.match(/type="([^"]*)"/)?.[1] || '';
      if (segType === 'x-maqqef') {
        streamPieces.push({ kind: 'maqqef', text: '־' });
      } else if (segType === 'x-sof-pasuq') {
        streamPieces.push({ kind: 'sof', text: '׃' });
      } else if (segType === 'x-paseq') {
        streamPieces.push({ kind: 'paseq', text: '׀' });
      }
      // Ignorar x-pe (פ) y x-samekh (ס) dentro de la línea del versículo
    }
  }

  // Ensamblar con espaciado masorético exacto (maqqef une sin espacios; sof pasuq pegado al final)
  let assembled = '';
  for (let i = 0; i < streamPieces.length; i++) {
    const cur = streamPieces[i];
    const prev = i > 0 ? streamPieces[i - 1] : null;
    if (cur.kind === 'maqqef') {
      assembled += '־';
    } else if (cur.kind === 'sof') {
      assembled += '׃';
    } else if (cur.kind === 'paseq') {
      assembled += ' ׀';
    } else {
      if (prev && prev.kind !== 'maqqef') {
        assembled += ' ';
      }
      assembled += cur.text;
    }
  }

  return {
    book: bookCode,
    chapter: mapped.chapter,
    verse: mapped.verse,
    wlcRef,
    lang: hasAramaic ? 'arc' : 'he',
    text: assembled.trim(),
    words,
    variants,
  };
}

async function downloadOtBook(bookCode: string): Promise<void> {
  const code = bookCode.toUpperCase();
  const filename = OSHB_FILES[code];
  if (!filename) {
    throw new Error(`Código de libro del AT no soportado: ${code}`);
  }

  const url = `https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/${filename}`;
  console.log(`📥 Descargando Códice de Leningrado (OSHB/WLC 4.20) para ${code} desde ${url}...`);

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Error al descargar ${code}: ${res.status} ${res.statusText}`);
  }

  const xml = await res.text();
  const verseRegex = /<verse\s+osisID="([^"]+)"[^>]*>([\s\S]*?)<\/verse>/g;

  const morphVerses: MorphVerse[] = [];
  let m: RegExpExecArray | null;
  while ((m = verseRegex.exec(xml)) !== null) {
    morphVerses.push(parseVerseXml(code, m[1], m[2]));
  }

  morphVerses.sort((a, b) =>
    a.chapter !== b.chapter ? a.chapter - b.chapter : a.verse - b.verse
  );

  const baseVerses: BaseVerse[] = morphVerses.map((mv) => ({
    book: mv.book,
    chapter: mv.chapter,
    verse: mv.verse,
    text: mv.text,
  }));

  const dataDir = path.resolve(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const baseOut = path.join(dataDir, `${code}.json`);
  const morphOut = path.join(dataDir, `${code}_morph.json`);

  fs.writeFileSync(baseOut, JSON.stringify(baseVerses, null, 2), 'utf-8');
  fs.writeFileSync(morphOut, JSON.stringify(morphVerses, null, 2), 'utf-8');

  const chapters = Array.from(new Set(baseVerses.map((v) => v.chapter))).sort((a, b) => a - b);
  const totalVariants = morphVerses.reduce((acc, v) => acc + v.variants.length, 0);
  const remappedCount = morphVerses.filter((v) => Boolean(v.wlcRef)).length;

  console.log(
    `✅ ${code}: ${baseVerses.length} versículos en ${chapters.length} capítulos (${totalVariants} Ketiv/Qere registrados, ${remappedCount} versículos mapeados WLC->Estándar)`
  );
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.error('Uso: npx tsx scripts/download-oshb.ts RUT JON GEN PSA ...');
    process.exit(1);
  }
  for (const arg of args) {
    await downloadOtBook(arg);
  }
}

main().catch((err) => {
  console.error('❌ Error fatal descargando OSHB:', err);
  process.exit(1);
});
