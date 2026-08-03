import { Activity, Zap, ShieldCheck, Clock } from 'lucide-react';
import { Badge } from '@/shared/components/ui/Badge';

export interface ProviderHealthCardProps {
  latencyMs?: number;
  rateLimitRemaining?: number;
  webhookStatus?: 'HEALTHY' | 'DEGRADED' | 'FAILED';
}

export function ProviderHealthCard({
  latencyMs = 42,
  rateLimitRemaining = 98,
  webhookStatus = 'HEALTHY',
}: ProviderHealthCardProps) {
  return (
    <div className="rounded-2xl border border-purple-200/60 bg-purple-50/40 p-5 dark:border-purple-900/40 dark:bg-purple-950/20 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-900/60 dark:text-purple-300">
            <Activity className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">
              ClickUp API Infrastructure Health
            </h4>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">
              Live connection latency and rate-limit counters.
            </p>
          </div>
        </div>

        <Badge variant="success">Operational</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-gray-900 border border-purple-100 dark:border-purple-950">
          <Clock className="h-4 w-4 text-purple-500 shrink-0" />
          <div>
            <span className="text-[11px] text-gray-400 block">Response Latency</span>
            <span className="font-extrabold text-gray-900 dark:text-gray-100">{latencyMs} ms</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-gray-900 border border-purple-100 dark:border-purple-950">
          <Zap className="h-4 w-4 text-amber-500 shrink-0" />
          <div>
            <span className="text-[11px] text-gray-400 block">API Quota Remaining</span>
            <span className="font-extrabold text-gray-900 dark:text-gray-100">{rateLimitRemaining} / 100 req/min</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-gray-900 border border-purple-100 dark:border-purple-950">
          <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
          <div>
            <span className="text-[11px] text-gray-400 block">Webhook Stream</span>
            <span className="font-extrabold text-emerald-600 dark:text-emerald-400">{webhookStatus}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
