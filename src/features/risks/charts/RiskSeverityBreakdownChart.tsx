import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import { RiskSnapshot } from '../types/risk.types';

export interface RiskSeverityBreakdownChartProps {
  snapshot?: RiskSnapshot;
  height?: number;
}

export function RiskSeverityBreakdownChart({ snapshot, height = 260 }: RiskSeverityBreakdownChartProps) {
  const chartData = [
    { severity: 'Critical', count: snapshot?.criticalRiskCount || 0, color: '#EF4444' },
    { severity: 'High', count: snapshot?.highRiskCount || 0, color: '#F59E0B' },
    { severity: 'Medium', count: snapshot?.mediumRiskCount || 0, color: '#3B82F6' },
    { severity: 'Low', count: snapshot?.lowRiskCount || 0, color: '#10B981' },
  ];

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-gray-200 dark:text-gray-800" />
          <XAxis dataKey="severity" tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              borderColor: '#334155',
              borderRadius: '0.5rem',
              color: '#F8FAFC',
              fontSize: '12px',
            }}
            formatter={(value: number) => [`${value} risks`, 'Count']}
          />
          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
