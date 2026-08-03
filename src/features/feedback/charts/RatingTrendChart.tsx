import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { FeedbackItem } from '../types/feedback.types';

export interface RatingTrendChartProps {
  feedbacks?: FeedbackItem[];
  height?: number;
}

export function RatingTrendChart({ feedbacks = [], height = 260 }: RatingTrendChartProps) {
  const chartData = [...feedbacks]
    .reverse()
    .map((f) => ({
      date: new Date(f.submittedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      rating: f.overallRating,
      client: f.clientName,
    }));

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="ratingTrendGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-gray-200 dark:text-gray-800" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 11 }} stroke="currentColor" className="text-gray-400" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              borderColor: '#334155',
              borderRadius: '0.5rem',
              color: '#F8FAFC',
              fontSize: '12px',
            }}
            formatter={(value: number) => [`${value} ★`, 'Overall Rating']}
          />
          <Area
            type="monotone"
            dataKey="rating"
            stroke="#3B82F6"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#ratingTrendGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
