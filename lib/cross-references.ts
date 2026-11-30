import { getBookMeta } from './constants';

export interface CrossRefTarget {
  book: string;
  bookName: string;
  chapter: number;
  verse?: number;
  label: string;
  isAvailable: boolean;
}

export type NoteToken =
  | { type: 'text'; value: string }
  | { type: 'ref'; raw: string; target: CrossRefTarget };

const ABBR_TO_CODE: Record<string, string> = {
  // Nuevo Testamento
  mt: 'MAT',
  mat: 'MAT',
  mateo: 'MAT',
  mr: 'MRK',
  mc: 'MRK',
  mar: 'MRK',
  marcos: 'MRK',
  lc: 'LUK',
  luc: 'LUK',
  lucas: 'LUK',
  jn: 'JHN',
  juan: 'JHN',
  hch: 'ACT',
  hech: 'ACT',
  hechos: 'ACT',
  ro: 'ROM',
  rom: 'ROM',
  romanos: 'ROM',
  '1co': '1CO',
  '1cor': '1CO',
  '1corintios': '1CO',
  '2co': '2CO',
  '2cor': '2CO',
  '2corintios': '2CO',
  ga: 'GAL',
  gal: 'GAL',
  galatas: 'GAL',
  ef: 'EPH',
  efe: 'EPH',
  efesios: 'EPH',
  fil: 'PHP',
  flp: 'PHP',
  filipenses: 'PHP',
  col: 'COL',
  colosenses: 'COL',
  '1ts': '1TH',
  '1tes': '1TH',
  '1tesalonicenses': '1TH',
  '2ts': '2TH',
  '2tes': '2TH',
  '2tesalonicenses': '2TH',
  '1ti': '1TI',
  '1tim': '1TI',
  '1timoteo': '1TI',
  '2ti': '2TI',
  '2tim': '2TI',
  '2timoteo': '2TI',
  tit: 'TIT',
  tito: 'TIT',
  flm: 'PHM',
  flmn: 'PHM',
  filemon: 'PHM',
  heb: 'HEB',
  hebreos: 'HEB',
  stg: 'JAS',
  sant: 'JAS',
  santiago: 'JAS',
  '1p': '1PE',
  '1pe': '1PE',
  '1ped': '1PE',
  '1pedro': '1PE',
  '2p': '2PE',
  '2pe': '2PE',
  '2ped': '2PE',
  '2pedro': '2PE',
  '1jn': '1JN',
  '1juan': '1JN',
  '2jn': '2JN',
  '2juan': '2JN',
  '3jn': '3JN',
  '3juan': '3JN',
  jud: 'JUD',
  judas: 'JUD',
  ap: 'REV',
  apoc: 'REV',
  apocalipsis: 'REV',
  // Antiguo Testamento
  gn: 'GEN',
  gen: 'GEN',
  genesis: 'GEN',
  ex: 'EXO',
  exo: 'EXO',
  exodo: 'EXO',
  lv: 'LEV',
  lev: 'LEV',
  levitico: 'LEV',
  nm: 'NUM',
  num: 'NUM',
  numeros: 'NUM',
  dt: 'DEU',
  deut: 'DEU',
  deuteronomio: 'DEU',
  jos: 'JOS',
  josue: 'JOS',
  jue: 'JDG',
  jueces: 'JDG',
  rt: 'RUT',
  rut: 'RUT',
  '1s': '1SA',
  '1sam': '1SA',
  '1samuel': '1SA',
  '2s': '2SA',
  '2sam': '2SA',
  '2samuel': '2SA',
  '1r': '1KI',
  '1rey': '1KI',
  '1reyes': '1KI',
  '2r': '2KI',
  '2rey': '2KI',
  '2reyes': '2KI',
  '1cr': '1CH',
  '1cro': '1CH',
  '2cr': '2CH',
  '2cro': '2CH',
  esd: 'EZR',
  esdras: 'EZR',
  neh: 'NEH',
  nehemias: 'NEH',
  est: 'EST',
  ester: 'EST',
  job: 'JOB',
  sal: 'PSA',
  salmo: 'PSA',
  salmos: 'PSA',
  pr: 'PRO',
  prov: 'PRO',
  proverbios: 'PRO',
  ec: 'ECC',
  ecl: 'ECC',
  cnt: 'SNG',
  cant: 'SNG',
  is: 'ISA',
  isa: 'ISA',
  isaias: 'ISA',
  jer: 'JER',
  jeremias: 'JER',
  lm: 'LAM',
  lam: 'LAM',
  ez: 'EZK',
  eze: 'EZK',
  dn: 'DAN',
  dan: 'DAN',
  daniel: 'DAN',
  os: 'HOS',
  jl: 'JOL',
  joel: 'JOL',
  am: 'AMO',
  amos: 'AMO',
  abd: 'OBA',
  jon: 'JON',
  jonas: 'JON',
  mi: 'MIC',
  miq: 'MIC',
  miqueas: 'MIC',
  nah: 'NAM',
  hab: 'HAB',
  habacuc: 'HAB',
  sof: 'ZEP',
  hag: 'HAG',
  zac: 'ZEC',
  zacarias: 'ZEC',
  mal: 'MAL',
  malaquias: 'MAL',
};

function normalizeAbbrKey(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s.]/g, '');
}

// Expresión regular para detectar citas bíblicas explícitas como "Jn 1:1", "1 Co 13:4", "Lucas 24:39", "Éxodo 16:4", "Gál 2:16-20"
const SCRIPTURE_CITATION_RE =
  /\b((?:[1-3]\s*)?(?:Mateo|Marcos|Lucas|Juan|Hechos|Romanos|Corintios|Gálatas|Galatas|Efesios|Filipenses|Colosenses|Tesalonicenses|Timoteo|Tito|Filemón|Filemon|Hebreos|Santiago|Pedro|Judas|Apocalipsis|Génesis|Genesis|Éxodo|Exodo|Levítico|Levitico|Números|Numeros|Deuteronomio|Josué|Josue|Jueces|Rut|Samuel|Reyes|Crónicas|Cronicas|Esdras|Nehemías|Nehemias|Ester|Job|Salmos?|Proverbios|Eclesiastés|Cantares|Isaías|Isaias|Jeremías|Jeremias|Lamentaciones|Ezequiel|Daniel|Oseas|Joel|Amós|Amos|Abdías|Jonás|Jonas|Miqueas|Nahúm|Habacuc|Sofonías|Hageo|Zacarías|Malaquías|Mt|Mr|Mc|Lc|Jn|Hch|Hech|Ro|Rom|Co|Cor|Gál|Gal|Ga|Ef|Fil|Flp|Col|Ts|Tes|Ti|Tim|Tit|Flm|Heb|Stg|Sant|Pe|Ped|Jud|Ap|Apoc|Gn|Gén|Éx|Ex|Lv|Lev|Nm|Num|Dt|Deut|Jos|Jue|Rt|Sam|Rey|Cr|Esd|Neh|Est|Sal|Pr|Prov|Ec|Cnt|Is|Isa|Jer|Lm|Ez|Dn|Dan|Os|Jl|Am|Abd|Jon|Mi|Miq|Nah|Hab|Sof|Hag|Zac|Mal))\.?\s+(\d{1,3}):(\d{1,3})(?:[–\-]\d{1,3})?/g;

export function tokenizeNoteWithRefs(text: string): NoteToken[] {
  if (!text) return [];
  const tokens: NoteToken[] = [];
  let lastIdx = 0;

  SCRIPTURE_CITATION_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = SCRIPTURE_CITATION_RE.exec(text)) !== null) {
    const fullMatch = m[0];
    const rawBook = m[1];
    const ch = parseInt(m[2], 10);
    const vs = parseInt(m[3], 10);
    const code = ABBR_TO_CODE[normalizeAbbrKey(rawBook)];
    const meta = code ? getBookMeta(code) : undefined;

    if (!meta || ch < 1 || ch > meta.chapters) {
      continue;
    }

    if (m.index > lastIdx) {
      tokens.push({ type: 'text', value: text.slice(lastIdx, m.index) });
    }

    tokens.push({
      type: 'ref',
      raw: fullMatch,
      target: {
        book: meta.code,
        bookName: meta.name,
        chapter: ch,
        verse: vs,
        label: `${meta.name} ${ch}:${vs}`,
        isAvailable: meta.isAvailable,
      },
    });
    lastIdx = m.index + fullMatch.length;
  }

  if (lastIdx < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIdx) });
  }
  return tokens;
}

// Pasajes paralelos y conexiones temáticas clave del NT (por capítulo o versículo)
const CURATED_PARALLELS: Record<string, Array<{ book: string; chapter: number; verse: number }>> = {
  'GEN_1_1': [
    { book: 'JHN', chapter: 1, verse: 1 },
    { book: 'COL', chapter: 1, verse: 16 },
    { book: 'HEB', chapter: 11, verse: 3 },
  ],
  'GEN_1_27': [
    { book: 'MAT', chapter: 19, verse: 4 },
    { book: 'MRK', chapter: 10, verse: 6 },
    { book: 'COL', chapter: 3, verse: 10 },
  ],
  'GEN_3_15': [
    { book: 'ROM', chapter: 16, verse: 20 },
    { book: 'GAL', chapter: 4, verse: 4 },
    { book: 'REV', chapter: 12, verse: 9 },
  ],
  'GEN_12_3': [
    { book: 'GAL', chapter: 3, verse: 8 },
    { book: 'ACT', chapter: 3, verse: 25 },
  ],
  'GEN_15_6': [
    { book: 'ROM', chapter: 4, verse: 3 },
    { book: 'GAL', chapter: 3, verse: 6 },
    { book: 'JAS', chapter: 2, verse: 23 },
  ],
  'GEN_22_2': [
    { book: 'HEB', chapter: 11, verse: 17 },
    { book: 'JHN', chapter: 3, verse: 16 },
    { book: 'ROM', chapter: 8, verse: 32 },
  ],
  'GEN_28_12': [
    { book: 'JHN', chapter: 1, verse: 51 },
  ],
  'GEN_49_10': [
    { book: 'REV', chapter: 5, verse: 5 },
    { book: 'HEB', chapter: 7, verse: 14 },
  ],
  'GEN_50_20': [
    { book: 'ROM', chapter: 8, verse: 28 },
    { book: 'GEN', chapter: 45, verse: 5 },
  ],
  'RUT_1_16': [
    { book: 'MAT', chapter: 1, verse: 5 },
    { book: 'RUT', chapter: 2, verse: 12 },
  ],
  'RUT_2_12': [
    { book: 'RUT', chapter: 3, verse: 9 },
    { book: 'MAT', chapter: 23, verse: 37 },
  ],
  'RUT_4_21': [
    { book: 'MAT', chapter: 1, verse: 5 },
    { book: 'LUK', chapter: 3, verse: 32 },
  ],
  'OBA_1_15': [
    { book: 'GAL', chapter: 6, verse: 7 },
    { book: 'REV', chapter: 18, verse: 6 },
  ],
  'OBA_1_21': [
    { book: 'REV', chapter: 11, verse: 15 },
    { book: 'MAT', chapter: 6, verse: 10 },
  ],
  'NAM_1_7': [
    { book: '2TI', chapter: 2, verse: 19 },
    { book: 'JHN', chapter: 10, verse: 14 },
  ],
  'NAM_1_15': [
    { book: 'ROM', chapter: 10, verse: 15 },
    { book: 'EPH', chapter: 6, verse: 15 },
  ],
  'HAG_2_6': [
    { book: 'HEB', chapter: 12, verse: 26 },
    { book: 'MAT', chapter: 24, verse: 29 },
  ],
  'HAG_2_23': [
    { book: 'MAT', chapter: 1, verse: 12 },
    { book: 'LUK', chapter: 3, verse: 27 },
  ],
  'MAT_1_5': [
    { book: 'RUT', chapter: 4, verse: 21 },
    { book: 'RUT', chapter: 1, verse: 16 },
  ],
  'JON_1_17': [
    { book: 'MAT', chapter: 12, verse: 40 },
    { book: 'LUK', chapter: 11, verse: 30 },
  ],
  'JON_2_9': [
    { book: 'REV', chapter: 7, verse: 10 },
    { book: 'ACT', chapter: 4, verse: 12 },
  ],
  'JON_3_5': [
    { book: 'MAT', chapter: 12, verse: 41 },
    { book: 'LUK', chapter: 11, verse: 32 },
  ],
  'MAT_12_40': [
    { book: 'JON', chapter: 1, verse: 17 },
    { book: 'JON', chapter: 3, verse: 5 },
  ],
  'JHN_1_1': [
    { book: '1JN', chapter: 1, verse: 1 },
    { book: 'COL', chapter: 1, verse: 15 },
    { book: 'HEB', chapter: 1, verse: 2 },
  ],
  'JHN_1_14': [
    { book: 'PHP', chapter: 2, verse: 7 },
    { book: '1TI', chapter: 3, verse: 16 },
    { book: '1JN', chapter: 1, verse: 2 },
  ],
  'JHN_3_16': [
    { book: 'ROM', chapter: 5, verse: 8 },
    { book: '1JN', chapter: 4, verse: 9 },
    { book: 'EPH', chapter: 2, verse: 4 },
  ],
  'MAT_5_3': [
    { book: 'LUK', chapter: 6, verse: 20 },
    { book: 'JAS', chapter: 2, verse: 5 },
  ],
  'MAT_6_9': [
    { book: 'LUK', chapter: 11, verse: 2 },
    { book: 'ROM', chapter: 8, verse: 15 },
    { book: 'GAL', chapter: 4, verse: 6 },
  ],
  'MAT_11_28': [
    { book: 'JHN', chapter: 7, verse: 37 },
    { book: '1PE', chapter: 5, verse: 7 },
    { book: 'HEB', chapter: 4, verse: 9 },
  ],
  'MAT_28_19': [
    { book: 'MRK', chapter: 16, verse: 15 },
    { book: 'ACT', chapter: 1, verse: 8 },
  ],
  'ROM_3_28': [
    { book: 'GAL', chapter: 2, verse: 16 },
    { book: 'EPH', chapter: 2, verse: 8 },
    { book: 'PHP', chapter: 3, verse: 9 },
  ],
  'ROM_8_28': [
    { book: 'EPH', chapter: 1, verse: 11 },
    { book: '2CO', chapter: 4, verse: 17 },
  ],
  'GAL_2_16': [
    { book: 'ROM', chapter: 3, verse: 28 },
    { book: 'EPH', chapter: 2, verse: 8 },
  ],
  'GAL_2_20': [
    { book: 'ROM', chapter: 6, verse: 6 },
    { book: '2CO', chapter: 5, verse: 15 },
    { book: 'COL', chapter: 3, verse: 3 },
  ],
  'GAL_5_22': [
    { book: 'JHN', chapter: 15, verse: 5 },
    { book: 'EPH', chapter: 5, verse: 9 },
    { book: 'COL', chapter: 3, verse: 12 },
  ],
  'EPH_2_8': [
    { book: 'ROM', chapter: 3, verse: 24 },
    { book: 'TIT', chapter: 3, verse: 5 },
  ],
  'PHP_2_6': [
    { book: 'JHN', chapter: 1, verse: 1 },
    { book: '2CO', chapter: 8, verse: 9 },
    { book: 'HEB', chapter: 1, verse: 3 },
  ],
  'PHP_4_6': [
    { book: 'MAT', chapter: 6, verse: 25 },
    { book: '1PE', chapter: 5, verse: 7 },
    { book: 'COL', chapter: 3, verse: 15 },
  ],
  '1CO_13_4': [
    { book: '1JN', chapter: 4, verse: 7 },
    { book: 'COL', chapter: 3, verse: 14 },
    { book: 'ROM', chapter: 12, verse: 9 },
  ],
};

export function getConnectedPassages(
  book: string,
  chapter: number,
  verse: number,
  noteText?: string | null
): CrossRefTarget[] {
  const selfKey = `${book.toUpperCase()}_${chapter}_${verse}`;
  const seen = new Set<string>([selfKey]);
  const results: CrossRefTarget[] = [];

  // 1. Referencias extraídas directamente de la nota del original (disponibles en TDO)
  if (noteText) {
    const tokens = tokenizeNoteWithRefs(noteText);
    for (const tok of tokens) {
      if (tok.type === 'ref' && tok.target.isAvailable) {
        const k = `${tok.target.book}_${tok.target.chapter}_${tok.target.verse || 1}`;
        if (!seen.has(k)) {
          seen.add(k);
          results.push(tok.target);
        }
      }
    }
  }

  // 2. Paralelos curados
  const curated = CURATED_PARALLELS[selfKey] || [];
  for (const item of curated) {
    const meta = getBookMeta(item.book);
    if (!meta || !meta.isAvailable) continue;
    const k = `${meta.code}_${item.chapter}_${item.verse}`;
    if (!seen.has(k)) {
      seen.add(k);
      results.push({
        book: meta.code,
        bookName: meta.name,
        chapter: item.chapter,
        verse: item.verse,
        label: `${meta.name} ${item.chapter}:${item.verse}`,
        isAvailable: true,
      });
    }
  }

  return results.slice(0, 6);
}

/**
 * Formatea una lista ordenada de números de versículos de forma bíblica limpia:
 * [4, 5, 6] -> "4–6"
 * [4, 5, 8] -> "4–5, 8"
 */
export function formatVerseNumbersCompact(nums: number[]): string {
  if (nums.length === 0) return '';
  const sorted = Array.from(new Set(nums)).sort((a, b) => a - b);
  const parts: string[] = [];
  let rangeStart = sorted[0];
  let prev = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const cur = sorted[i];
    if (cur === prev + 1) {
      prev = cur;
    } else {
      parts.push(rangeStart === prev ? `${rangeStart}` : `${rangeStart}–${prev}`);
      rangeStart = cur;
      prev = cur;
    }
  }
  parts.push(rangeStart === prev ? `${rangeStart}` : `${rangeStart}–${prev}`);
  return parts.join(', ');
}

/**
 * Si el usuario seleccionó 2 o más versículos con huecos intermedios (ej. 4 y 7),
 * devuelve el rango completo [4, 5, 6, 7] para que pueda completarlo en 1 toque.
 */
export function getExpandableRange(nums: number[], maxSpan = 20): number[] | null {
  if (nums.length < 2) return null;
  const sorted = Array.from(new Set(nums)).sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const spanLen = max - min + 1;
  if (spanLen <= sorted.length || spanLen > maxSpan) return null;
  return Array.from({ length: spanLen }, (_, i) => min + i);
}
