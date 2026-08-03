import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { HealthSnapshot } from '../types/health.types';

export interface HealthTrendChartProps {
  snapshots: HealthSnapshot[];
  height?: number;
}

export function HealthTrendChart({ snapshots, height = 260 }: HealthTrendChartProps) {
  const chartData = [...snapshots]
    .reverse()
    .map((s) => ({
      date: new Date(s.calculatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      score: s.overallScore,
      grade: s.healthGrade,
    }));

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="healthScoreGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-gray-200 dark:text-gray-800" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              borderColor: '#334155',
              borderRadius: '0.5rem',
              color: '#F8FAFC',
              fontSize: '12px',
            }}
            formatter={(value: number) => [`${value}%`, 'Health Score']}
          />
          <Area
            type="monotone"
            dataKey="score"
            stroke="#10B981"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#healthScoreGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
