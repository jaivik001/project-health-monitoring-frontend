import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { IntegrationStatusData } from '../../types/dashboard.types';

export interface IntegrationStatusChartProps {
  data: IntegrationStatusData;
  height?: number;
}

export function IntegrationStatusChart({ data, height = 180 }: IntegrationStatusChartProps) {
  const chartData = [
    {
      name: 'GitHub Repos',
      count: data.github.itemsCount,
      status: data.github.status,
      color: data.github.status === 'HEALTHY' ? '#10B981' : '#EF4444',
    },
    {
      name: 'ClickUp Workspaces',
      count: data.clickup.itemsCount,
      status: data.clickup.status,
      color: data.clickup.status === 'HEALTHY' ? '#8B5CF6' : '#EF4444',
    },
  ];

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.2)" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              borderColor: '#374151',
              borderRadius: '0.5rem',
              color: '#F9FAFB',
              fontSize: '12px',
            }}
            formatter={(value: number) => [`${value} Entities Synced`, 'Count']}
          />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={40}>
            {chartData.map((entry, index) => (
              <Cell key={`bar-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
