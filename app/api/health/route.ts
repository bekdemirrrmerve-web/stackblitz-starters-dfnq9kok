import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    ok: true,
    name: 'Sirius Core API',
    version: '0.1.0',
    status: 'running',
    message: 'Sirius Core API çalışıyor kanka.',
    time: new Date().toISOString(),
  });
}
