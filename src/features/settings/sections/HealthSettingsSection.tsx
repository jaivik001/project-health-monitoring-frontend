import { useState } from 'react';
import { Activity, Clock, Sliders, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { HealthEngineSettings } from '../types/settings.types';
import { Button } from '@/shared/components/ui/Button';

export interface HealthSettingsSectionProps {
  health: HealthEngineSettings;
}

export function HealthSettingsSection({ health }: HealthSettingsSectionProps) {
  const [enabled, setEnabled] = useState(health.enabled);
  const [autoCalculate, setAutoCalculate] = useState(health.autoCalculate);
  const [schedule, setSchedule] = useState(health.calculationSchedule || 'Every 6 Hours');
  const [githubWeight, setGithubWeight] = useState(health.metricsWeighting?.githubWeight ?? 40);
  const [clickupWeight, setClickupWeight] = useState(health.metricsWeighting?.clickupWeight ?? 40);
  const [feedbackWeight, setFeedbackWeight] = useState(health.metricsWeighting?.clientFeedbackWeight ?? 20);

  const handleSave = () => {
    toast.success('Health engine configuration updated');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Activity className="h-5 w-5 text-emerald-500" />
            Health Engine Settings
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Backend automated calculation schedules & category weighting algorithms
          </p>
        </div>
        <Button onClick={handleSave} className="gap-2 font-semibold shadow-sm">
          <Save className="h-4 w-4" /> Save Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Toggle 1: Calculation Enabled */}
        <div className="phm-card p-4 flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100">Health Calculation Engine</h3>
            <p className="text-[11px] text-gray-500">Enable or disable automated background health evaluations</p>
          </div>
          <button
            type="button"
            onClick={() => setEnabled(!enabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              enabled ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-gray-700'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Toggle 2: Auto Calculate */}
        <div className="phm-card p-4 flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100">Auto-Calculate Snapshots</h3>
            <p className="text-[11px] text-gray-500">Automatically trigger snapshots upon integration sync events</p>
          </div>
          <button
            type="button"
            onClick={() => setAutoCalculate(!autoCalculate)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              autoCalculate ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-gray-700'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                autoCalculate ? 'translate-x-6' : 'translate-x-1'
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
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-900 focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            <option value="Every 1 Hour">Every 1 Hour</option>
            <option value="Every 6 Hours">Every 6 Hours (Default)</option>
            <option value="Daily at 00:00 UTC">Daily at 00:00 UTC</option>
            <option value="Weekly on Monday">Weekly on Monday</option>
          </select>
        </div>

        {/* Category Weightings */}
        <div className="phm-card p-5 space-y-4 md:col-span-2">
          <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100 flex items-center gap-1.5">
            <Sliders className="h-4 w-4 text-emerald-500" /> Category Health Score Weights (%)
          </h3>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>GitHub Development Weight</span>
                <span>{githubWeight}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={githubWeight}
                onChange={(e) => setGithubWeight(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>ClickUp Task Velocity Weight</span>
                <span>{clickupWeight}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={clickupWeight}
                onChange={(e) => setClickupWeight(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Client Satisfaction Rating Weight</span>
                <span>{feedbackWeight}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={feedbackWeight}
                onChange={(e) => setFeedbackWeight(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
