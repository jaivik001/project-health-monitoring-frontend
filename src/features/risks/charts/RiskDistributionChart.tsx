import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import { RiskSnapshot } from '../types/risk.types';

export interface RiskDistributionChartProps {
  snapshot?: RiskSnapshot;
  height?: number;
}

export function RiskDistributionChart({ snapshot, height = 260 }: RiskDistributionChartProps) {
  const chartData = [
    { name: 'Critical', value: snapshot?.criticalRiskCount || 0, color: '#EF4444' },
    { name: 'High', value: snapshot?.highRiskCount || 0, color: '#F59E0B' },
    { name: 'Medium', value: snapshot?.mediumRiskCount || 0, color: '#3B82F6' },
    { name: 'Low', value: snapshot?.lowRiskCount || 0, color: '#10B981' },
  ].filter((d) => d.value > 0);

  const displayData = chartData.length > 0 ? chartData : [{ name: 'No Open Risks', value: 1, color: '#9CA3AF' }];

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={displayData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
          >
            {displayData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              borderColor: '#334155',
              borderRadius: '0.5rem',
              color: '#F8FAFC',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
