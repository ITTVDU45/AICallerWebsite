import { NextRequest, NextResponse } from 'next/server';
import { phoneSchema } from '@/lib/validations';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  const url = process.env.N8N_WEBHOOK_URL;
  if (!url) {
    return NextResponse.json({ error: 'N8N_WEBHOOK_URL nicht konfiguriert' }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Ungültiges JSON' }, { status: 400 });
  }

  const parsed = phoneSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Ungültige Eingabe', issues: parsed.error.issues }, { status: 400 });
  }

  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data)
    });
    const text = await resp.text();
    return NextResponse.json({ ok: true, forwarded: true, status: resp.status, body: text });
  } catch (err) {
    return NextResponse.json({ error: 'Weiterleitung fehlgeschlagen' }, { status: 500 });
  }
}


