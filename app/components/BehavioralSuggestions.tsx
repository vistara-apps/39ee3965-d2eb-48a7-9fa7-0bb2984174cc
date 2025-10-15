'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BehavioralSuggestions() {
  const suggestions = [
    {
      icon: '🍽️',
      title: 'Dinner Time',
      subtitle: 'Carbohydrate Intensity',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: '📱',
      title: 'Screen Time',
      subtitle: 'Very Visual Intensity',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '💪',
      title: 'Workout Intensity',
      subtitle: 'Activate Immediately',
      color: 'from-green-500 to-teal-500',
    },
  ];

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-fg">Near Time</h3>
          <p className="text-sm text-fg/60">Real time behavioral suggestions</p>
        </div>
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
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded-lg bg-surface/50 hover:bg-surface transition-all duration-200 cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${suggestion.color} flex items-center justify-center text-xl`}>
                {suggestion.icon}
              </div>
              <div>
                <div className="font-medium text-fg">{suggestion.title}</div>
                <div className="text-xs text-fg/60">{suggestion.subtitle}</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-fg/40 group-hover:text-fg transition-colors" />
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-lg bg-surface/30">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-fg/60">Bedtime Wash</span>
          <span className="text-2xl font-bold text-fg">00</span>
        </div>
        <div className="text-xs text-fg/60 mb-3">Saving Time</div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-fg/60">Screen Time</span>
            <span className="text-fg font-medium">39%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill bg-gradient-to-r from-blue-500 to-cyan-500"
              style={{ width: '39%' }}
            />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-fg/60">Caffeine</span>
          <div className="flex items-center gap-2">
            <span className="text-fg">☕</span>
            <span className="text-fg font-medium">Caffeine Decrease 3%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
