import { ShieldAlert, Clock, Play, Sparkles } from 'lucide-react';
import { RiskSnapshot } from '../types/risk.types';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';

export interface RiskHeaderWidgetProps {
  snapshot?: RiskSnapshot;
  isGenerating?: boolean;
  onGenerateSnapshot?: () => void;
  canGenerate?: boolean;
}

export function RiskHeaderWidget({
  snapshot,
  isGenerating,
  onGenerateSnapshot,
  canGenerate = true,
}: RiskHeaderWidgetProps) {
  const score = snapshot?.overallRiskScore ?? 28.5;
  const level = snapshot?.riskLevel || 'LOW';
  const calculatedAt = snapshot?.calculatedAt;

  const critical = snapshot?.criticalRiskCount || 0;
  const high = snapshot?.highRiskCount || 0;
  const medium = snapshot?.mediumRiskCount || 0;
  const low = snapshot?.lowRiskCount || 0;

  const renderLevelBadge = () => {
    switch (level) {
      case 'CRITICAL':
        return <Badge variant="danger" size="md">CRITICAL RISK</Badge>;
      case 'HIGH':
        return <Badge variant="danger" size="md">HIGH RISK</Badge>;
      case 'MEDIUM':
        return <Badge variant="warning" size="md">MEDIUM RISK</Badge>;
      default:
        return <Badge variant="success" size="md">LOW RISK</Badge>;
    }
  };

  const formatCalculatedTime = (timeStr?: string) => {
    if (!timeStr) return 'Recently';
    try {
      const date = new Date(timeStr);
      return date.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return timeStr;
    }
  };

  return (
    <div className="phm-card p-6 border-amber-100/60 dark:border-amber-900/40">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left: Overall Risk Level & Score */}
        <div className="flex items-center gap-5">
          <div className="p-4 rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 shrink-0">
            <ShieldAlert className="h-9 w-9" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">
                {score.toFixed(1)} <span className="text-base font-normal text-gray-500">Risk Index</span>
              </h2>
              {renderLevelBadge()}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gray-400" />
              Calculated at: <span className="font-semibold text-gray-700 dark:text-gray-300">{formatCalculatedTime(calculatedAt)}</span>
            </p>
          </div>
        </div>

        {/* Center: Severity Badges Breakdown */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="danger" size="md" className="gap-1">
            <span className="font-extrabold">{critical}</span> Critical
          </Badge>
          <Badge variant="warning" size="md" className="gap-1">
            <span className="font-extrabold">{high}</span> High
          </Badge>
          <Badge variant="info" size="md" className="gap-1">
            <span className="font-extrabold">{medium}</span> Medium
          </Badge>
          <Badge variant="success" size="md" className="gap-1">
            <span className="font-extrabold">{low}</span> Low
          </Badge>
        </div>

        {/* Right: Action Button */}
        {canGenerate && onGenerateSnapshot && (
          <div className="flex items-center gap-3 shrink-0">
            <Button
              variant="primary"
              onClick={onGenerateSnapshot}
              disabled={isGenerating}
              className="bg-amber-600 hover:bg-amber-700 text-white gap-2 font-semibold shadow-md shadow-amber-500/20"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="h-4 w-4 animate-spin" />
                  Analyzing Risks...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  Generate Risk Snapshot
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
