import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { RiskCategoryItem } from '../../types/dashboard.types';

export interface RiskDistributionChartProps {
  categories: RiskCategoryItem[];
  height?: number;
}

const SEVERITY_COLORS: Record<string, string> = {
  HIGH: '#EF4444',
  MEDIUM: '#F59E0B',
  LOW: '#3B82F6',
};

export function RiskDistributionChart({ categories, height = 220 }: RiskDistributionChartProps) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={categories} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(156, 163, 175, 0.2)" />
          <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
          <YAxis
            type="category"
            dataKey="category"
            tickLine={false}
            axisLine={false}
            width={120}
            tick={{ fontSize: 11, fill: '#6B7280' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              borderColor: '#374151',
              borderRadius: '0.5rem',
              color: '#F9FAFB',
              fontSize: '12px',
            }}
            formatter={(value: number, _name: string, props: { payload?: RiskCategoryItem }) => [
              `${value} Open Risks (${props.payload?.severity || 'LOW'})`,
              'Risks',
            ]}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {categories.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={SEVERITY_COLORS[entry.severity] || '#6B7280'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
