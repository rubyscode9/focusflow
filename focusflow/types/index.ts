export interface Task {
  id: number;
  text: string;
  completed: boolean;
  createdAt: string;
  completedAt: string | null;
}

export interface Achievement {
  id: string;
  icon: string;
  name: string;
  description: string;
  unlocked: boolean;
}

export interface Stats {
  completedCount: number;
  points: number;
  streak: number;
}

export type ViewMode = 'tasks' | 'focus' | 'wins';
