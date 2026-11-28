import { NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';

export const dynamic = 'force-dynamic';

const filePath = path.join(process.cwd(), 'data', 'messages.json');

type Entry = {
  name: string;
  email: string;
  message: string;
  at: string;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim().slice(0, 80);
    const email = String(body?.email ?? '').trim().slice(0, 120);
    const message = String(body?.message ?? '').trim().slice(0, 1200);

    if (!name || !message) {
      return NextResponse.json({ ok: false, error: 'name and message are required' }, { status: 400 });
    }

    await fs.mkdir(path.dirname(filePath), { recursive: true });

    let list: Entry[] = [];
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) list = parsed as Entry[];
    } catch {
      list = [];
    }

    const entry: Entry = { name, email, message, at: new Date().toISOString() };
    list.push(entry);
    await fs.writeFile(filePath, JSON.stringify(list.slice(-300), null, 2), 'utf8');

    return NextResponse.json({ ok: true, entry });
  } catch {
    return NextResponse.json({ ok: false, error: 'could not save message' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const list = JSON.parse(raw);
    return NextResponse.json({ ok: true, count: Array.isArray(list) ? list.length : 0 });
  } catch {
    return NextResponse.json({ ok: true, count: 0 });
  }
}
