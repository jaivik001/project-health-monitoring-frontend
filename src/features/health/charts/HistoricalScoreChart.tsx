import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { HealthSnapshot } from '../types/health.types';

export interface HistoricalScoreChartProps {
  snapshots: HealthSnapshot[];
  height?: number;
}

export function HistoricalScoreChart({ snapshots, height = 260 }: HistoricalScoreChartProps) {
  const chartData = [...snapshots]
    .reverse()
    .map((s) => {
      const riskScore = s.riskLevel === 'CRITICAL' ? 90 : s.riskLevel === 'HIGH' ? 65 : s.riskLevel === 'MEDIUM' ? 35 : 15;
      return {
        date: new Date(s.calculatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        healthScore: s.overallScore,
        riskIndex: riskScore,
      };
    });

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
          />
          <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
          <Line type="monotone" dataKey="healthScore" name="Health Score" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="riskIndex" name="Risk Index" stroke="#F59E0B" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
