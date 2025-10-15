'use client';

export default function WearableNowCard() {
  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-fg mb-4">Wearable Now</h3>
      
      <div className="flex flex-col items-center justify-center mb-4">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="rgba(227, 242, 253, 0.1)"
              strokeWidth="16"
            />
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="url(#wearableGradient)"
              strokeWidth="16"
              strokeDasharray="502.4"
              strokeDashoffset="125.6"
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="wearableGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff6b9d" />
                <stop offset="100%" stopColor="#c44569" />
              </linearGradient>
            </defs>
          </svg>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-fg">8,17%</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-fg/60">Learnings</span>
          <span className="text-fg font-medium">59.5%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill bg-gradient-to-r from-pink-500 to-purple-500"
            style={{ width: '59.5%' }}
          />
        </div>
      </div>
    </div>
  );
}
