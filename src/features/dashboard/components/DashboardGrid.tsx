import { WidgetConfig } from '../types/dashboard.types';
import { getWidgetRegistryEntry } from '../WidgetRegistry';
import { cn } from '@/shared/lib/cn';

export interface DashboardGridProps {
  layout: WidgetConfig[];
  onRefreshWidget?: (widgetId: string) => void;
  className?: string;
}

export function DashboardGrid({ layout, onRefreshWidget, className }: DashboardGridProps) {
  const enabledWidgets = layout
    .filter((w) => w.enabled)
    .sort((a, b) => a.order - b.order);

  return (
    <div
      className={cn(
        'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start',
        className
      )}
    >
      {enabledWidgets.map((widgetConfig) => {
        const registryEntry = getWidgetRegistryEntry(widgetConfig.id);
        if (!registryEntry) return null;

        const WidgetComponent = registryEntry.component;

        // Map column span for desktop: col-span-1, col-span-2, col-span-4
        const desktopSpanClass =
          widgetConfig.span === 'col-span-4'
            ? 'lg:col-span-4 md:col-span-2 col-span-1'
            : widgetConfig.span === 'col-span-3'
            ? 'lg:col-span-3 md:col-span-2 col-span-1'
            : widgetConfig.span === 'col-span-2'
            ? 'lg:col-span-2 md:col-span-2 col-span-1'
            : 'lg:col-span-1 md:col-span-1 col-span-1';

        return (
          <div key={widgetConfig.id} className={cn(desktopSpanClass, 'w-full')}>
            <WidgetComponent
              onRefresh={() => {
                if (onRefreshWidget) onRefreshWidget(widgetConfig.id);
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
