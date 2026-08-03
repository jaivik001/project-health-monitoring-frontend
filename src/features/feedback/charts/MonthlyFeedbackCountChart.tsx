import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { FeedbackSummaryData } from '../types/feedback.types';

export interface MonthlyFeedbackCountChartProps {
  summary?: FeedbackSummaryData;
  height?: number;
}

export function MonthlyFeedbackCountChart({ summary, height = 260 }: MonthlyFeedbackCountChartProps) {
  const chartData = summary?.monthlyCounts || [
    { month: 'Apr', count: 2, averageRating: 4.3 },
    { month: 'May', count: 3, averageRating: 4.5 },
    { month: 'Jun', count: 3, averageRating: 4.6 },
    { month: 'Jul', count: 4, averageRating: 4.8 },
  ];

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-gray-200 dark:text-gray-800" />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              borderColor: '#334155',
              borderRadius: '0.5rem',
              color: '#F8FAFC',
              fontSize: '12px',
            }}
            formatter={(value: number, name: string) => [value, name === 'count' ? 'Submissions' : 'Average Rating']}
          />
          <Bar dataKey="count" name="Submissions" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
