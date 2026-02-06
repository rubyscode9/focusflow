import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

interface UserStats {
  streak: number;
  total_completed: number;
  points: number;
}

export async function GET() {
  try {
    const db = getDb();
    const stats = db.prepare('SELECT * FROM user_stats WHERE id = 1').get() as UserStats | undefined;
    
    if (!stats) {
      return NextResponse.json({
        streak: 0,
        completedCount: 0,
        points: 0,
      });
    }

    return NextResponse.json({
      streak: stats.streak || 0,
      completedCount: stats.total_completed || 0,
      points: stats.points || 0,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
