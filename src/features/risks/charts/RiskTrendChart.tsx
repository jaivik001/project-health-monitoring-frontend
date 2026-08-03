import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { RiskSnapshot } from '../types/risk.types';

export interface RiskTrendChartProps {
  snapshots?: RiskSnapshot[];
  height?: number;
}

export function RiskTrendChart({ snapshots = [], height = 260 }: RiskTrendChartProps) {
  const chartData = [...snapshots]
    .reverse()
    .map((s) => ({
      date: new Date(s.calculatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      riskScore: s.overallRiskScore,
      level: s.riskLevel,
    }));

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="riskScoreGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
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
            formatter={(value: number) => [`${value}`, 'Risk Score']}
          />
          <Area
            type="monotone"
            dataKey="riskScore"
            stroke="#F59E0B"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#riskScoreGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
