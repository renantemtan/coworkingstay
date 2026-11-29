import { NextResponse } from 'next/server';
import { sql } from 'drizzle-orm';
import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const timestamp = new Date().toISOString();
  const db = getDb();

  if (!db) {
    return NextResponse.json(
      { ok: true, status: 'healthy', db: 'not_configured', timestamp },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  try {
    await db.execute(sql`select 1`);
    return NextResponse.json(
      { ok: true, status: 'healthy', db: 'connected', timestamp },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('[health] Database connectivity check failed:', err);
    return NextResponse.json(
      { ok: false, status: 'degraded', db: 'error', timestamp },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
