'use client';

interface SleepScoreGaugeProps {
  score: number;
  label: string;
}

export default function SleepScoreGauge({ score, label }: SleepScoreGaugeProps) {
  const percentage = (score / 10) * 100;
  const rotation = (percentage / 100) * 180 - 90;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-48 h-48">
        {/* Background Circle */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="rgba(227, 242, 253, 0.1)"
            strokeWidth="20"
            strokeDasharray="251.2 251.2"
            strokeDashoffset="125.6"
          />
          {/* Progress Circle */}
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="20"
            strokeDasharray="251.2 251.2"
            strokeDashoffset={251.2 - (251.2 * percentage) / 100}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d395" />
              <stop offset="100%" stopColor="#0052ff" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Score Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-fg">{score}%</span>
          <span className="text-sm text-fg/60 mt-1">{label}</span>
        </div>
      </div>
    </div>
  );
}
