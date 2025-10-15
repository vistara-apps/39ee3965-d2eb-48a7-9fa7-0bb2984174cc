'use client';

import { ChevronRight } from 'lucide-react';

interface NudgeCardProps {
  icon: string;
  title: string;
  subtitle: string;
  value: string;
  color: string;
}

export default function NudgeCard({ icon, title, subtitle, value, color }: NudgeCardProps) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-surface/50 hover:bg-surface transition-all duration-200 cursor-pointer group">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-xl`}>
          {icon}
        </div>
        <div>
          <div className="font-medium text-fg">{title}</div>
          <div className="text-xs text-fg/60">{subtitle}</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-semibold text-accent">{value}</span>
        <ChevronRight className="w-4 h-4 text-fg/40 group-hover:text-fg transition-colors" />
      </div>
    </div>
  );
}
