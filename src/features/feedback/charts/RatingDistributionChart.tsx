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
import { FeedbackSummaryData } from '../types/feedback.types';

export interface RatingDistributionChartProps {
  summary?: FeedbackSummaryData;
  height?: number;
}

export function RatingDistributionChart({ summary, height = 260 }: RatingDistributionChartProps) {
  const dist = summary?.ratingDistribution || { fiveStar: 8, fourStar: 3, threeStar: 1, twoStar: 0, oneStar: 0 };

  const chartData = [
    { stars: '5 Stars', count: dist.fiveStar, color: '#10B981' },
    { stars: '4 Stars', count: dist.fourStar, color: '#3B82F6' },
    { stars: '3 Stars', count: dist.threeStar, color: '#F59E0B' },
    { stars: '2 Stars', count: dist.twoStar, color: '#F97316' },
    { stars: '1 Star', count: dist.oneStar, color: '#EF4444' },
  ];

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-gray-200 dark:text-gray-800" />
          <XAxis dataKey="stars" tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              borderColor: '#334155',
              borderRadius: '0.5rem',
              color: '#F8FAFC',
              fontSize: '12px',
            }}
            formatter={(value: number) => [`${value} submissions`, 'Count']}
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
