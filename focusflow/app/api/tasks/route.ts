import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { Task } from '@/types';

export async function GET() {
  try {
    const db = getDb();
    const tasks = db.prepare('SELECT * FROM tasks ORDER BY created_at DESC').all() as Task[];
    return NextResponse.json({ tasks });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();
    if (!text?.trim()) {
      return NextResponse.json({ error: 'Task text is required' }, { status: 400 });
    }

    const db = getDb();
    const result = db.prepare(
      'INSERT INTO tasks (text, completed, created_at, completed_at) VALUES (?, 0, datetime("now"), NULL)'
    ).run(text.trim());

    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid) as Task;
    return NextResponse.json({ task }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 });
  }
}
