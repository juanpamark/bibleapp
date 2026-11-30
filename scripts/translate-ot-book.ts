import 'dotenv/config';
import * as fs from 'fs';
import * as path from 'path';
import { createClient } from '@supabase/supabase-js';
import { GoogleGenAI, Type } from '@google/genai';
import { MorphVerse } from './download-oshb';

interface TranslatedVerseOutput {
  verse: number;
  translation: string;
  translation_notes: string;
}

interface GeminiBatchResponse {
  verses: TranslatedVerseOutput[];
}

interface DatabaseVerseRecord {
  book: string;
  chapter: number;
  verse: number;
  greek_text: string;
  translation: string;
  translation_notes: string | null;
}

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!SUPABASE_URL || !SUPABASE_SECRET_KEY || !GEMINI_API_KEY) {
  console.error('❌ Error: Faltan credenciales SUPABASE_URL, SUPABASE_SECRET_KEY o GEMINI_API_KEY en .env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
  auth: { persistSession: false },
});

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const OT_SYSTEM_PROMPT = `Eres un especialista en filología semítica, hebreo bíblico masorético (Códice de Leningrado / BHS), arameo imperial y traducción bíblica académica para Biblia · TDO.
Traduce directamente del texto hebreo/arameo vocalizado y su análisis morfológico OSHB hacia un español latinoamericano contemporáneo, digno y fiel, SIN pasar por ninguna traducción intermedia.

REGLAS OBLIGATORIAS TDO (ANTIGUO TESTAMENTO):
1. Nombre Divino: traduce SIEMPRE el Tetragrámaton יהוה (lemma 3068) como «Yahvé» (nunca «Jehová» ni «el SEÑOR»). Traduce אֲדֹנָי como «Señor», אֱלֹהִים como «Dios» y שַׁדַּי como «el Todopoderoso».
2. Registro hispanoamericano neutro: usa SIEMPRE «ustedes» (jamás «vosotros», «os», «vuestro», «habéis» ni imperativos en «-ad/-ed/-id»).
3. Morfología verbal hebrea: respeta el valor de los binyanim (Qal, Nifal, Piel, Pual, Hifil, Hofal, Hitpael), el pretérito narrativo wayyiqtol (con fluidez narrativa natural sin repetir artificialmente «Y aconteció que»), y el infinitivo absoluto + verbo finito como énfasis/certeza.
4. Poesía y léxico del pacto: preserva el paralelismo poético y las imágenes concretas; distingue con precisión חֶסֶד (ḥesed, amor leal / bondad fiel), בְּרִית (berît, pacto), גֹּאֵל (gōʾēl, pariente redentor), נֶפֶשׁ (nefeš, vida/ser/persona según contexto) y שָׁלוֹם (šālôm).
5. Notas filológicas (translation_notes): redacta para cada versículo una nota académica rigurosa del mismo nivel del Nuevo Testamento TDO, citando términos clave en hebreo vocalizado + transliteración, matices morfológicos, trasfondo del Antiguo Oriente Próximo, variantes Ketiv/Qere presentes y diferencias de numeración masorética (wlcRef) si existen.`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    verses: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          verse: { type: Type.INTEGER },
          translation: { type: Type.STRING },
          translation_notes: { type: Type.STRING },
        },
        required: ['verse', 'translation', 'translation_notes'],
      },
    },
  },
  required: ['verses'],
};

const MODELS = [
  process.env.GEMINI_OT_MODEL || 'gemini-2.5-pro',
  'gemini-2.5-flash',
  'gemini-2.0-flash',
];

async function translateOtBatch(
  batch: MorphVerse[],
  prevContext: DatabaseVerseRecord[],
  activeModel: { current: string }
): Promise<GeminiBatchResponse> {
  const payload = batch.map((v) => ({
    verse: v.verse,
    lang: v.lang,
    wlcRef: v.wlcRef || undefined,
    hebrew_text: v.text,
    morphology: v.words.map((w) => `${w.surface}[${w.lemma}:${w.morph}]`).join(' '),
    ketiv_qere: v.variants.length > 0 ? v.variants : undefined,
  }));

  const contextHeader =
    prevContext.length > 0
      ? '--- CONTEXTO PREVIO INMEDIATO ---\n' +
        prevContext
          .map((p) => `[${p.book} ${p.chapter}:${p.verse}] ${p.translation}`)
          .join('\n') +
        '\n---------------------------------\n\n'
      : '';

  const prompt =
    `${contextHeader}Traduce directamente del original hebreo/arameo los siguientes ${batch.length} versículos de ${batch[0].book} capítulo ${batch[0].chapter}:\n\n` +
    JSON.stringify(payload, null, 2);

  let startIdx = Math.max(0, MODELS.indexOf(activeModel.current));
  let lastErr: unknown = null;

  for (let m = startIdx; m < MODELS.length; m++) {
    const model = MODELS[m];
    activeModel.current = model;

    for (let attempt = 1; attempt <= 4; attempt++) {
      try {
        const res = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction: OT_SYSTEM_PROMPT,
            responseMimeType: 'application/json',
            responseSchema: RESPONSE_SCHEMA,
            temperature: 0.15,
          },
        });
        if (!res.text) throw new Error('Respuesta vacía');
        return JSON.parse(res.text) as GeminiBatchResponse;
      } catch (err: any) {
        lastErr = err;
        const msg = String(err?.message || err);
        if (msg.includes('404') || msg.includes('NOT_FOUND') || msg.includes('no longer available')) {
          break;
        }
        const waitMs = msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') ? 22000 : 5000;
        console.warn(`   ⏳ Reintento ${attempt}/4 en ${waitMs / 1000}s (${msg.slice(0, 90)})...`);
        await new Promise((r) => setTimeout(r, waitMs));
      }
    }
  }
  throw new Error(`Fallo en modelos Gemini: ${String(lastErr)}`);
}

async function main() {
  const bookArg = (process.argv[2] || '').toUpperCase();
  const chapterFlagIdx = process.argv.indexOf('--chapter');
  const targetChapter =
    chapterFlagIdx !== -1 && process.argv[chapterFlagIdx + 1]
      ? parseInt(process.argv[chapterFlagIdx + 1], 10)
      : null;

  if (!bookArg) {
    console.error('Uso: npx tsx scripts/translate-ot-book.ts GEN [--chapter 1]');
    process.exit(1);
  }

  const morphPath = path.resolve(process.cwd(), 'data', `${bookArg}_morph.json`);
  if (!fs.existsSync(morphPath)) {
    console.error(`❌ Primero descarga el texto WLC/OSHB: npx tsx scripts/download-oshb.ts ${bookArg}`);
    process.exit(1);
  }

  let verses: MorphVerse[] = JSON.parse(fs.readFileSync(morphPath, 'utf-8'));
  if (targetChapter !== null) {
    verses = verses.filter((v) => v.chapter === targetChapter);
  }

  const chapters = Array.from(new Set(verses.map((v) => v.chapter))).sort((a, b) => a - b);
  const activeModel = { current: MODELS[0] };
  const BATCH_SIZE = 10;

  for (const ch of chapters) {
    const chVerses = verses.filter((v) => v.chapter === ch);
    console.log(`\n📜 Procesando ${bookArg} capítulo ${ch} (${chVerses.length} versículos)...`);
    let prevContext: DatabaseVerseRecord[] = [];

    for (let i = 0; i < chVerses.length; i += BATCH_SIZE) {
      const batch = chVerses.slice(i, i + BATCH_SIZE);
      const { data: existing } = await supabase
        .from('verses')
        .select('book, chapter, verse, greek_text, translation, translation_notes')
        .eq('book', bookArg)
        .eq('chapter', ch)
        .in(
          'verse',
          batch.map((b) => b.verse)
        );

      if (existing && existing.length === batch.length) {
        console.log(`   ⏭️ ${bookArg} ${ch}:${batch[0].verse}-${batch[batch.length - 1].verse} ya existe en Supabase.`);
        prevContext = existing.slice(-3) as DatabaseVerseRecord[];
        continue;
      }

      const out = await translateOtBatch(batch, prevContext, activeModel);
      if (!out.verses || out.verses.length !== batch.length) {
        throw new Error(`Conteo inválido recibido en ${bookArg} ${ch}`);
      }

      const rows: DatabaseVerseRecord[] = batch.map((bv) => {
        const match = out.verses.find((ov) => ov.verse === bv.verse);
        if (!match) throw new Error(`Falta versículo ${bv.verse} en ${bookArg} ${ch}`);
        return {
          book: bookArg,
          chapter: ch,
          verse: bv.verse,
          greek_text: bv.text,
          translation: match.translation.trim(),
          translation_notes: match.translation_notes.trim(),
        };
      });

      const { error } = await supabase
        .from('verses')
        .upsert(rows, { onConflict: 'book,chapter,verse' });
      if (error) throw new Error(error.message);

      console.log(`   ✅ Guardado ${bookArg} ${ch}:${batch[0].verse}-${batch[batch.length - 1].verse}`);
      prevContext = rows.slice(-3);
      await new Promise((r) => setTimeout(r, 3500));
    }
  }
}

main().catch((err) => {
  console.error('❌ Error en pipeline AT:', err);
  process.exit(1);
});
