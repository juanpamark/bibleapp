import * as fs from 'fs';
import * as path from 'path';
import { MorphVerse } from './download-oshb';

interface CompiledVerse {
  book: string;
  chapter: number;
  verse: number;
  greek_text: string;
  translation: string;
  translation_notes: string;
}

const FORBIDDEN_IBERIAN_RE =
  /\b(vosotros|vosotras|vuestro|vuestra|vuestros|vuestras|habéis|sois|estáis|tenéis|sabéis|podéis|queréis|hacéis|decís|venís|id\b|oíd|mirad|escuchad|guardad|temed|amad|buscad|clamad|volveos|arrepentíos|quedaos)\b/i;

const FORBIDDEN_DIVINE_CALQUES_RE = /\b(Jehová|Jehova|Adonay)\b/;

function verifyOtBook(bookCode: string): void {
  const code = bookCode.toUpperCase();
  const morphPath = path.resolve(process.cwd(), 'data', `${code}_morph.json`);
  const transPath = path.resolve(process.cwd(), 'data', `${code}_translated.json`);

  if (!fs.existsSync(morphPath)) {
    throw new Error(`No existe archivo morfológico base: ${morphPath}`);
  }
  if (!fs.existsSync(transPath)) {
    throw new Error(`No existe archivo ensamblado traducido: ${transPath}`);
  }

  const morphVerses: MorphVerse[] = JSON.parse(fs.readFileSync(morphPath, 'utf-8'));
  const transVerses: CompiledVerse[] = JSON.parse(fs.readFileSync(transPath, 'utf-8'));

  console.log(`\n======================================================================`);
  console.log(`🔬 AUDITORÍA FILOLÓGICA Y DE INTEGRIDAD AT — LIBRO: ${code}`);
  console.log(`======================================================================`);

  if (transVerses.length !== morphVerses.length) {
    throw new Error(
      `Discrepancia de conteo en ${code}: traducidos=${transVerses.length}, base WLC=${morphVerses.length}`
    );
  }

  let errors = 0;
  let warnings = 0;
  let yhwhChecked = 0;
  let ketivChecked = 0;
  let wlcRemapChecked = 0;

  for (let i = 0; i < morphVerses.length; i++) {
    const mv = morphVerses[i];
    const tv = transVerses[i];
    const ref = `${code} ${mv.chapter}:${mv.verse}`;

    if (tv.chapter !== mv.chapter || tv.verse !== mv.verse) {
      console.error(`❌ [${ref}] Desajuste de referencia: recibido ${tv.chapter}:${tv.verse}`);
      errors++;
    }

    // 1. Texto original hebreo/arameo intacto
    if (tv.greek_text !== mv.text) {
      console.error(`❌ [${ref}] El texto hebreo/arameo original difiere del Códice de Leningrado.`);
      errors++;
    }
    if (!/[\u0590-\u05FF]/.test(tv.greek_text)) {
      console.error(`❌ [${ref}] No contiene caracteres hebreos Unicode válidos.`);
      errors++;
    }

    // 2. Español latinoamericano sin formas peninsulares ni "Jehová"
    if (FORBIDDEN_IBERIAN_RE.test(tv.translation)) {
      console.error(`❌ [${ref}] Detectada forma verbal/pronominal peninsular en traducción: "${tv.translation}"`);
      errors++;
    }
    if (FORBIDDEN_DIVINE_CALQUES_RE.test(tv.translation)) {
      console.error(`❌ [${ref}] Detectado "Jehová/Adonay" en lugar de la norma TDO ("Yahvé"): "${tv.translation}"`);
      errors++;
    }

    // 3. Verificación estricta del Tetragrámaton (יהוה, lemma 3068) -> "Yahvé"
    const hasYhwhLemma = mv.words.some((w) => /(?:^|\/)3068(?:\s|$)/.test(w.lemma));
    if (hasYhwhLemma) {
      yhwhChecked++;
      if (!tv.translation.includes('Yahvé')) {
        console.error(
          `❌ [${ref}] El texto hebreo contiene el Tetragrámaton (יהוה), pero la traducción no incluye "Yahvé": "${tv.translation}"`
        );
        errors++;
      }
    }

    // 4. Notas filológicas sustantivas
    if (!tv.translation_notes || tv.translation_notes.trim().length < 35) {
      console.error(`❌ [${ref}] Nota filológica demasiado breve o vacía.`);
      errors++;
    }

    // 5. Verificación de variantes Ketiv/Qere documentadas en notas
    if (mv.variants && mv.variants.length > 0) {
      ketivChecked++;
      const noteLower = tv.translation_notes.toLowerCase();
      if (!noteLower.includes('ketiv') && !noteLower.includes('qere')) {
        console.warn(
          `⚠️ [${ref}] El versículo contiene variante masorética Ketiv/Qere (${JSON.stringify(
            mv.variants
          )}), se recomienda mencionarla explícitamente en translation_notes.`
        );
        warnings++;
      }
    }

    // 6. Verificación de versificación remapeada en el inicio del cambio
    if (mv.wlcRef && (mv.wlcRef === '2:1' || mv.wlcRef === '2:2')) {
      wlcRemapChecked++;
      const noteLower = tv.translation_notes.toLowerCase();
      if (!noteLower.includes('masorético') && !noteLower.includes('wlc') && !noteLower.includes('bhs') && !noteLower.includes('hebreo')) {
        console.warn(`⚠️ [${ref}] Cambio de versificación WLC (${mv.wlcRef}) sin mención explícita en la nota.`);
        warnings++;
      }
    }
  }

  console.log(`✅ Versículos auditados: ${transVerses.length}/${morphVerses.length}`);
  console.log(`✅ Apariciones de יהוה verificadas como «Yahvé»: ${yhwhChecked}`);
  console.log(`✅ Versículos con Ketiv/Qere auditados: ${ketivChecked}`);
  if (wlcRemapChecked > 0) {
    console.log(`✅ Puntos de transición de versificación WLC verificados: ${wlcRemapChecked}`);
  }
  if (warnings > 0) {
    console.log(`ℹ️ Advertencias menores: ${warnings}`);
  }

  if (errors > 0) {
    throw new Error(`Se encontraron ${errors} errores críticos en ${code}. Corrige antes de subir a Supabase.`);
  }

  console.log(`🎯 DICTAMEN FINAL PARA ${code}: APROBADO (0 errores críticos).\n`);
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.error('Uso: npx tsx scripts/verify-ot-book.ts RUT JON ...');
    process.exit(1);
  }
  for (const arg of args) {
    verifyOtBook(arg);
  }
}

main();
