import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getBookMeta } from '@/lib/constants';

export const runtime = 'nodejs';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const BOOK_TTL_MS = 24 * 60 * 60 * 1000;
const bookMemoryCache = new Map<string, { verses: unknown[]; expiresAt: number }>();

export async function GET(
  _request: Request,
  context: { params: Promise<{ book: string }> }
) {
  const resolved = await context.params;
  const book = (resolved.book || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const meta = getBookMeta(book);

  if (!meta || !meta.isAvailable) {
    return NextResponse.json(
      { error: 'Libro no disponible' },
      {
        status: 404,
        headers: {
          'Cache-Control': 'public, s-maxage=3600',
        },
      }
    );
  }

  const cached = bookMemoryCache.get(meta.code);
  if (cached && cached.expiresAt > Date.now()) {
    return NextResponse.json(
      { book: meta.code, verses: cached.verses },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
        },
      }
    );
  }

  try {
    const serverSupabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    // Paginar de 1000 en 1000 para superar el límite por defecto de PostgREST en libros largos (Mateo 1071, Lucas 1151, Hechos 1006)
    const allVerses: unknown[] = [];
    const PAGE_SIZE = 1000;
    for (let offset = 0; offset < 3000; offset += PAGE_SIZE) {
      const { data, error } = await serverSupabase
        .from('verses')
        .select('id, book, chapter, verse, greek_text, translation, translation_notes')
        .eq('book', meta.code)
        .order('chapter', { ascending: true })
        .order('verse', { ascending: true })
        .range(offset, offset + PAGE_SIZE - 1);

      if (error) {
        return NextResponse.json({ error: 'Error consultando libro' }, { status: 500 });
      }
      if (!data || data.length === 0) break;
      allVerses.push(...data);
      if (data.length < PAGE_SIZE) break;
    }

    if (bookMemoryCache.size > 70) {
      bookMemoryCache.clear();
    }
    bookMemoryCache.set(meta.code, {
      verses: allVerses,
      expiresAt: Date.now() + BOOK_TTL_MS,
    });

    return NextResponse.json(
      { book: meta.code, verses: allVerses },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
        },
      }
    );
  } catch {
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
