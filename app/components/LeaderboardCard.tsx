'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function LeaderboardCard() {
  const leaders = [
    { rank: 1, name: 'Ricardo M.', score: 8455, avatar: '🏆' },
    { rank: 2, name: 'Dave P.', score: 7100, avatar: '🥈' },
    { rank: 3, name: 'Rod T.', score: 6375, avatar: '🥉' },
  ];

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-fg">Sleep Streak Leaders</h3>
        <div className="flex gap-2">
          <button className="p-1 hover:bg-surface rounded transition-colors">
            <ChevronLeft className="w-4 h-4 text-fg" />
          </button>
          <button className="p-1 hover:bg-surface rounded transition-colors">
            <ChevronRight className="w-4 h-4 text-fg" />
          </button>
        </div>
      </div>
      
      <div className="space-y-3">
        {leaders.map((leader) => (
          <div
            key={leader.rank}
            className="flex items-center justify-between p-3 rounded-lg bg-surface/50 hover:bg-surface transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{leader.avatar}</span>
              <div>
                <div className="font-medium text-fg">{leader.name}</div>
                <div className="text-xs text-fg/60">Rank #{leader.rank}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-accent">{leader.score.toLocaleString()}</div>
              <div className="text-xs text-fg/60">points</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
