import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { ProjectHealthDistributionData } from '../../types/dashboard.types';

export interface ProjectStatusChartProps {
  data: ProjectHealthDistributionData;
  height?: number;
}

export function ProjectStatusChart({ data, height = 220 }: ProjectStatusChartProps) {
  const chartData = [
    { name: 'Healthy', value: data.healthy, color: '#10B981' },
    { name: 'Warning', value: data.warning, color: '#F59E0B' },
    { name: 'Critical', value: data.critical, color: '#EF4444' },
    { name: 'Neutral', value: data.neutral, color: '#6B7280' },
  ].filter((item) => item.value > 0);

  return (
    <div style={{ width: '100%', height }} className="relative flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={4}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`pie-cell-${index}`} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              borderColor: '#374151',
              borderRadius: '0.5rem',
              color: '#F9FAFB',
              fontSize: '12px',
            }}
            formatter={(value: number) => [`${value} Projects`, 'Count']}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            formatter={(value: string) => <span className="text-xs text-gray-600 dark:text-gray-300">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Center Score Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
        <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">{data.total}</span>
        <span className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">Projects</span>
      </div>
    </div>
  );
}
