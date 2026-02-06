'use client';

import { Achievement } from '@/types';

interface AchievementsProps {
  achievements: Achievement[];
}

export default function Achievements({ achievements }: AchievementsProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span>🏆</span> Achievements
      </h2>
      
      <div className="grid grid-cols-2 gap-3">
        {achievements.map((ach) => (
          <div
            key={ach.id}
            className={`p-4 rounded-xl border transition-all ${
              ach.unlocked
                ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-400/50'
                : 'bg-white/5 border-white/10 opacity-60'
            }`}
          >
            <div className="text-3xl mb-2">{ach.icon}</div>
            <h3 className={`font-semibold ${ach.unlocked ? 'text-white' : 'text-gray-400'}`}>
              {ach.name}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{ach.description}</p>
            {ach.unlocked && (
              <div className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-purple-400">
                <span>✓</span> Unlocked!
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
