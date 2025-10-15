'use client';

export default function PredictiveChart() {
  const data = [
    { label: 'Deep', value: 30, color: '#0052ff' },
    { label: 'Never Tired', value: 25, color: '#00d395' },
    { label: 'Lazy Sleeper', value: 20, color: '#5eead4' },
    { label: 'Dis-turb', value: 15, color: '#ffb020' },
    { label: 'Nap', value: 10, color: '#ff5252' },
  ];

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-fg mb-4">
        Predictive Quality: Sleep
      </h3>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-4">
        {data.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-fg/80">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Chart Area */}
      <div className="relative h-48">
        <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
          {/* Grid Lines */}
          {[0, 25, 50, 75, 100].map((y) => (
            <line
              key={y}
              x1="0"
              y1={200 - (y * 2)}
              x2="400"
              y2={200 - (y * 2)}
              stroke="rgba(227, 242, 253, 0.05)"
              strokeWidth="1"
            />
          ))}

          {/* Area Chart */}
          <path
            d="M 0,180 Q 50,150 100,140 T 200,120 T 300,100 T 400,80 L 400,200 L 0,200 Z"
            fill="url(#chartGradient1)"
            opacity="0.6"
          />
          <path
            d="M 0,160 Q 50,130 100,120 T 200,100 T 300,80 T 400,60 L 400,200 L 0,200 Z"
            fill="url(#chartGradient2)"
            opacity="0.4"
          />

          <defs>
            <linearGradient id="chartGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0052ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0052ff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="chartGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5eead4" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-fg/60 -ml-8">
          <span>10M</span>
          <span>8.5M</span>
          <span>6.0M</span>
          <span>3.5M</span>
          <span>0</span>
        </div>
      </div>
    </div>
  );
}
