'use client';

interface MetricCardProps {
  value: string;
  label: string;
  icon: string;
  trend?: string;
}

export default function MetricCard({ value, label, icon, trend }: MetricCardProps) {
  return (
    <div className="metric-card">
      <div className="flex items-center justify-between mb-2">
        <span className="text-3xl">{icon}</span>
        {trend && (
          <span className={`text-sm font-medium ${
            trend.startsWith('+') ? 'text-success' : 'text-danger'
          }`}>
            {trend}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold text-fg mb-1">{value}</div>
      <div className="text-sm text-fg/60">{label}</div>
    </div>
  );
}
