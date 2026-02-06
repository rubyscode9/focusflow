import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'focusflow.db');
let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    initializeDb();
  }
  return db;
}

function initializeDb() {
  if (!db) return;
  
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      completed INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      completed_at DATETIME
    );

    CREATE TABLE IF NOT EXISTS user_stats (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      streak INTEGER DEFAULT 0,
      last_active_date TEXT,
      total_completed INTEGER DEFAULT 0,
      points INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id TEXT PRIMARY KEY,
      icon TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      unlocked INTEGER DEFAULT 0,
      unlocked_at DATETIME
    );

    INSERT OR IGNORE INTO user_stats (id) VALUES (1);

    INSERT OR IGNORE INTO achievements (id, icon, name, description) VALUES
      ('first_task', '🎯', 'First Steps', 'Complete your first task'),
      ('five_tasks', '⚡', 'Momentum Builder', 'Complete 5 tasks'),
      ('deep_focus', '🧘', 'Deep Focus', 'Complete a 25-minute focus session'),
      ('streak', '🔥', 'On Fire', '3 day streak');
  `);
}
