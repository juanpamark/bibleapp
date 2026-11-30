import { VerseRecord } from './supabase';
import { AVAILABLE_BOOKS } from './constants';

const DB_NAME = 'biblia_tdo_offline_v1';
const DB_VERSION = 1;
const STORE_CHAPTERS = 'chapters';
const OFFLINE_META_KEY = 'biblia_offline_nt_meta_v1';

interface OfflineChapterRecord {
  key: string; // e.g. "MAT_1"
  book: string;
  chapter: number;
  verses: VerseRecord[];
  updatedAt: number;
}

export interface OfflineBibleMeta {
  downloadedBooks: string[];
  totalChapters: number;
  totalVerses: number;
  completedAt: string | null;
}

export interface OfflineDownloadProgress {
  completedBooks: number;
  totalBooks: number;
  currentBookName: string;
  percent: number;
  totalChaptersSaved: number;
}

function normalizeSearchStr(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function openOfflineDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_CHAPTERS)) {
          const store = db.createObjectStore(STORE_CHAPTERS, { keyPath: 'key' });
          store.createIndex('by_book', 'book', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export function getOfflineBibleMeta(): OfflineBibleMeta {
  if (typeof window === 'undefined') {
    return { downloadedBooks: [], totalChapters: 0, totalVerses: 0, completedAt: null };
  }
  try {
    const raw = localStorage.getItem(OFFLINE_META_KEY);
    if (!raw) {
      return { downloadedBooks: [], totalChapters: 0, totalVerses: 0, completedAt: null };
    }
    const parsed = JSON.parse(raw) as Partial<OfflineBibleMeta>;
    return {
      downloadedBooks: Array.isArray(parsed.downloadedBooks) ? parsed.downloadedBooks : [],
      totalChapters: typeof parsed.totalChapters === 'number' ? parsed.totalChapters : 0,
      totalVerses: typeof parsed.totalVerses === 'number' ? parsed.totalVerses : 0,
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : null,
    };
  } catch {
    return { downloadedBooks: [], totalChapters: 0, totalVerses: 0, completedAt: null };
  }
}

function saveOfflineBibleMeta(meta: OfflineBibleMeta): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(OFFLINE_META_KEY, JSON.stringify(meta));
    window.dispatchEvent(new CustomEvent('biblia-offline-change'));
  } catch {}
}

export async function getOfflineChapterFromIdb(
  book: string,
  chapter: number
): Promise<VerseRecord[] | null> {
  const db = await openOfflineDb();
  if (!db) return null;
  const key = `${book.toUpperCase()}_${chapter}`;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_CHAPTERS, 'readonly');
      const store = tx.objectStore(STORE_CHAPTERS);
      const req = store.get(key);
      req.onsuccess = () => {
        const rec = req.result as OfflineChapterRecord | undefined;
        db.close();
        if (rec && Array.isArray(rec.verses) && rec.verses.length > 0) {
          resolve(rec.verses);
        } else {
          resolve(null);
        }
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export async function saveOfflineChapterToIdb(
  book: string,
  chapter: number,
  verses: VerseRecord[]
): Promise<void> {
  if (!verses || verses.length === 0) return;
  const db = await openOfflineDb();
  if (!db) return;
  const normalizedBook = book.toUpperCase();
  const record: OfflineChapterRecord = {
    key: `${normalizedBook}_${chapter}`,
    book: normalizedBook,
    chapter,
    verses,
    updatedAt: Date.now(),
  };
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_CHAPTERS, 'readwrite');
      tx.objectStore(STORE_CHAPTERS).put(record);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

async function saveWholeBookToIdb(book: string, verses: VerseRecord[]): Promise<number> {
  const db = await openOfflineDb();
  if (!db) return 0;
  const normalizedBook = book.toUpperCase();
  const byChapter = new Map<number, VerseRecord[]>();
  for (const v of verses) {
    const list = byChapter.get(v.chapter) || [];
    list.push(v);
    byChapter.set(v.chapter, list);
  }

  const now = Date.now();
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_CHAPTERS, 'readwrite');
      const store = tx.objectStore(STORE_CHAPTERS);
      byChapter.forEach((chVerses, chNum) => {
        chVerses.sort((a, b) => a.verse - b.verse);
        store.put({
          key: `${normalizedBook}_${chNum}`,
          book: normalizedBook,
          chapter: chNum,
          verses: chVerses,
          updatedAt: now,
        } satisfies OfflineChapterRecord);
      });
      tx.oncomplete = () => {
        db.close();
        resolve(byChapter.size);
      };
      tx.onerror = () => {
        db.close();
        resolve(0);
      };
    } catch {
      db.close();
      resolve(0);
    }
  });
}

export async function downloadFullNTOffline(
  onProgress?: (p: OfflineDownloadProgress) => void,
  signal?: AbortSignal
): Promise<OfflineBibleMeta> {
  const books = AVAILABLE_BOOKS;
  const totalBooks = books.length;
  const existingMeta = getOfflineBibleMeta();
  const downloadedSet = new Set<string>(existingMeta.downloadedBooks);
  let chaptersCount = 0;
  let versesCount = 0;
  let completedBooks = 0;

  // Descargar en bloques controlados de 3 libros en paralelo para máxima rapidez sin saturar red móvil
  const CONCURRENCY = 3;
  for (let i = 0; i < books.length; i += CONCURRENCY) {
    if (signal?.aborted) {
      throw new Error('Descarga cancelada');
    }
    const batch = books.slice(i, i + CONCURRENCY);

    await Promise.all(
      batch.map(async (b) => {
        if (signal?.aborted) return;
        const res = await fetch(`/api/offline/${encodeURIComponent(b.code)}`, { signal });
        if (!res.ok) {
          throw new Error(`Error descargando ${b.name}`);
        }
        const json = (await res.json()) as { verses?: VerseRecord[] };
        const bookVerses = Array.isArray(json.verses) ? json.verses : [];
        if (bookVerses.length === 0) {
          throw new Error(`Sin datos recibidos para ${b.name}`);
        }
        const savedChapters = await saveWholeBookToIdb(b.code, bookVerses);
        chaptersCount += savedChapters;
        versesCount += bookVerses.length;
        downloadedSet.add(b.code);
        completedBooks += 1;

        onProgress?.({
          completedBooks,
          totalBooks,
          currentBookName: b.name,
          percent: Math.min(100, Math.round((completedBooks / totalBooks) * 100)),
          totalChaptersSaved: chaptersCount,
        });
      })
    );
  }

  const finalMeta: OfflineBibleMeta = {
    downloadedBooks: Array.from(downloadedSet),
    totalChapters: chaptersCount,
    totalVerses: versesCount,
    completedAt: new Date().toISOString(),
  };
  saveOfflineBibleMeta(finalMeta);
  return finalMeta;
}

export async function clearOfflineBible(): Promise<void> {
  const db = await openOfflineDb();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_CHAPTERS, 'readwrite');
        tx.objectStore(STORE_CHAPTERS).clear();
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          resolve();
        };
      } catch {
        db.close();
        resolve();
      }
    });
  }
  saveOfflineBibleMeta({
    downloadedBooks: [],
    totalChapters: 0,
    totalVerses: 0,
    completedAt: null,
  });
}

export async function searchOfflineVerses(
  rawQuery: string,
  bookFilter = 'ALL',
  limit = 40
): Promise<VerseRecord[]> {
  const norm = normalizeSearchStr(rawQuery.trim());
  if (norm.length < 2) return [];

  const db = await openOfflineDb();
  if (!db) return [];

  return new Promise((resolve) => {
    const matches: VerseRecord[] = [];
    try {
      const tx = db.transaction(STORE_CHAPTERS, 'readonly');
      const store = tx.objectStore(STORE_CHAPTERS);
      const req =
        bookFilter !== 'ALL'
          ? store.index('by_book').openCursor(IDBKeyRange.only(bookFilter.toUpperCase()))
          : store.openCursor();

      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor || matches.length >= limit) {
          db.close();
          resolve(matches);
          return;
        }
        const record = cursor.value as OfflineChapterRecord;
        if (record && Array.isArray(record.verses)) {
          for (const v of record.verses) {
            if (
              normalizeSearchStr(v.translation || '').includes(norm) ||
              (v.translation_notes && normalizeSearchStr(v.translation_notes).includes(norm))
            ) {
              matches.push(v);
              if (matches.length >= limit) break;
            }
          }
        }
        cursor.continue();
      };
      req.onerror = () => {
        db.close();
        resolve(matches);
      };
    } catch {
      db.close();
      resolve([]);
    }
  });
}
