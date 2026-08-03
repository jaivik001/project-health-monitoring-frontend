import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { HealthHistoricalPoint } from '../../types/dashboard.types';

export interface HealthTrendChartProps {
  data: HealthHistoricalPoint[];
  height?: number;
}

export function HealthTrendChart({ data, height = 220 }: HealthTrendChartProps) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="healthScoreGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.2)" />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: '#6B7280' }}
          />
          <YAxis
            domain={[0, 100]}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: '#6B7280' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              borderColor: '#374151',
              borderRadius: '0.5rem',
              color: '#F9FAFB',
              fontSize: '12px',
            }}
            itemStyle={{ color: '#10B981' }}
            formatter={(value: number) => [`${value} / 100`, 'Health Score']}
          />
          <Area
            type="monotone"
            dataKey="score"
            stroke="#10B981"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#healthScoreGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
