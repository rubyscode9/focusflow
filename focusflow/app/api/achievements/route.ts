import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const db = getDb();
    const achievements = db.prepare('SELECT * FROM achievements').all();
    return NextResponse.json({ achievements });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch achievements' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { id } = await request.json();
    const db = getDb();
    
    db.prepare(
      'UPDATE achievements SET unlocked = 1, unlocked_at = datetime("now") WHERE id = ?'
    ).run(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to unlock achievement' }, { status: 500 });
  }
}
