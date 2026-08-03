import { useState } from 'react';
import { ShieldAlert, Clock, AlertTriangle, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { RiskEngineSettings } from '../types/settings.types';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';

export interface RiskSettingsSectionProps {
  risks: RiskEngineSettings;
}

export function RiskSettingsSection({ risks }: RiskSettingsSectionProps) {
  const [enabled, setEnabled] = useState(risks.enabled);
  const [schedule, setSchedule] = useState(risks.calculationSchedule || 'Daily at 00:00 UTC');
  const [criticalDrop, setCriticalDrop] = useState(risks.criticalThresholdCommitDropPercentage ?? 50);
  const [highDelay, setHighDelay] = useState(risks.highThresholdPrReviewDelayHours ?? 48);
  const [mediumOverdue, setMediumOverdue] = useState(risks.mediumThresholdOverdueTaskDays ?? 3);

  const handleSave = () => {
    toast.success('Risk engine thresholds updated successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-amber-500" />
            Risk Engine Settings
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Configure automated risk threshold alerts, anomaly sensitivity, and evaluation frequency
          </p>
        </div>
        <Button onClick={handleSave} className="gap-2 font-semibold shadow-sm bg-amber-600 hover:bg-amber-700 text-white">
          <Save className="h-4 w-4" /> Save Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Toggle: Risk Calculation Enabled */}
        <div className="phm-card p-4 flex items-center justify-between md:col-span-2">
          <div>
            <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100">Risk Engine Evaluation</h3>
            <p className="text-[11px] text-gray-500">Automatically flag threshold breaches and trigger vulnerability events</p>
          </div>
          <button
            type="button"
            onClick={() => setEnabled(!enabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              enabled ? 'bg-amber-500' : 'bg-gray-300 dark:bg-gray-700'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Calculation Schedule */}
        <div className="space-y-1.5 md:col-span-2">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-gray-400" /> Calculation Frequency Schedule
          </label>
          <select
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-900 focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            <option value="Every 2 Hours">Every 2 Hours</option>
            <option value="Every 6 Hours">Every 6 Hours</option>
            <option value="Daily at 00:00 UTC">Daily at 00:00 UTC (Default)</option>
          </select>
        </div>

        {/* Threshold Summary Configuration */}
        <div className="phm-card p-5 space-y-4 md:col-span-2 border-amber-100/60 dark:border-amber-950">
          <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4 text-amber-500" /> Vulnerability Alert Threshold Parameters
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Critical Commit Drop */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Critical Commit Drop (%)
              </label>
              <Input
                type="number"
                value={criticalDrop}
                onChange={(e) => setCriticalDrop(Number(e.target.value))}
                className="text-xs"
              />
              <span className="text-[10px] text-gray-400">Triggers CRITICAL risk event</span>
            </div>

            {/* High PR Review Delay */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                PR Review Stale Delay (Hours)
              </label>
              <Input
                type="number"
                value={highDelay}
                onChange={(e) => setHighDelay(Number(e.target.value))}
                className="text-xs"
              />
              <span className="text-[10px] text-gray-400">Triggers HIGH risk event</span>
            </div>

            {/* Medium Overdue Task Days */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                Task Overdue Threshold (Days)
              </label>
              <Input
                type="number"
                value={mediumOverdue}
                onChange={(e) => setMediumOverdue(Number(e.target.value))}
                className="text-xs"
              />
              <span className="text-[10px] text-gray-400">Triggers MEDIUM risk event</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
