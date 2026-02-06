'use client';

import { Stats } from '@/types';

interface HeaderProps {
  stats: Stats;
}

export default function Header({ stats }: HeaderProps) {
  return (
    <header className="py-6 px-4">
      <div className="max-w-xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            FocusFlow
          </h1>
          <p className="text-gray-400 text-sm mt-1">One thing at a time</p>
        </div>
        
        <div className="flex gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400">{stats.streak}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Day Streak</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">{stats.points}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Points</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{stats.completedCount}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Done</div>
          </div>
        </div>
      </div>
    </header>
  );
}
