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
import { CategoryScoreItem } from '../types/health.types';

export interface CategoryBreakdownChartProps {
  categories: CategoryScoreItem[];
  height?: number;
}

export function CategoryBreakdownChart({ categories, height = 260 }: CategoryBreakdownChartProps) {
  const getBarColor = (score: number) => {
    if (score >= 85) return '#10B981'; // emerald
    if (score >= 70) return '#3B82F6'; // blue
    if (score >= 50) return '#F59E0B'; // amber
    return '#EF4444'; // red
  };

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={categories} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-gray-200 dark:text-gray-800" />
          <XAxis dataKey="categoryName" tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              borderColor: '#334155',
              borderRadius: '0.5rem',
              color: '#F8FAFC',
              fontSize: '12px',
            }}
            formatter={(value: number) => [`${value}%`, 'Score']}
          />
          <Bar dataKey="score" radius={[6, 6, 0, 0]}>
            {categories.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.score)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
