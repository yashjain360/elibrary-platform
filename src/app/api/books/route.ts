import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Book } from '@/types';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q')?.toLowerCase() || '';
    const category = searchParams.get('category') || '';
    const isDigital = searchParams.get('digital');
    const isPhysical = searchParams.get('physical');

    let books = db.getBooks();

    if (category && category !== 'all') {
      books = books.filter((b) => b.category === category);
    }

    if (isDigital === 'true') {
      books = books.filter((b) => b.isDigital);
    }

    if (isPhysical === 'true') {
      books = books.filter((b) => b.isPhysical);
    }

    if (query) {
      books = books.filter(
        (b) =>
          b.title.toLowerCase().includes(query) ||
          b.author.toLowerCase().includes(query) ||
          b.tag.toLowerCase().includes(query) ||
          b.desc.toLowerCase().includes(query) ||
          (b.isbn && b.isbn.toLowerCase().includes(query)) ||
          (b.rackLocation && b.rackLocation.toLowerCase().includes(query))
      );
    }

    return NextResponse.json({ books, count: books.length });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.title || !body.author) {
      return NextResponse.json({ error: 'Title and Author are required' }, { status: 400 });
    }

    const newBook: Book = {
      id: body.id || 'book-' + Date.now(),
      title: body.title,
      author: body.author,
      isbn: body.isbn || undefined,
      publication: body.publication || undefined,
      publishedYear: body.publishedYear ? Number(body.publishedYear) : undefined,
      category: body.category || 'library',
      tag: body.tag || 'Resource',
      desc: body.desc || '',
      href: body.href || undefined,
      coverImage: body.coverImage || undefined,
      pdfUrl: body.pdfUrl || undefined,
      isDigital: body.isDigital !== undefined ? body.isDigital : true,
      isPhysical: body.isPhysical !== undefined ? body.isPhysical : false,
      rackLocation: body.rackLocation || undefined,
      totalCopies: Number(body.totalCopies || 1),
      availableCopies: Number(body.availableCopies || body.totalCopies || 1),
      rating: 5.0,
      ratingsCount: 1,
    };

    const saved = db.saveBook(newBook);
    return NextResponse.json({ success: true, book: saved });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
