import { Check } from 'lucide-react';

export interface SetupProgressProps {
  currentStep: number; // 1 | 2 | 3
}

export function SetupProgress({ currentStep }: SetupProgressProps) {
  const steps = [
    { number: 1, label: 'Organization Identity' },
    { number: 2, label: 'Regional Standards' },
    { number: 3, label: 'Workspace Active' },
  ];

  return (
    <div className="w-full py-4">
      <div className="flex items-center justify-between">
        {steps.map((step, idx) => {
          const isCompleted = currentStep > step.number;
          const isCurrent = currentStep === step.number;

          return (
            <div key={step.number} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    isCompleted
                      ? 'bg-emerald-600 text-white shadow-md'
                      : isCurrent
                      ? 'bg-brand-600 text-white ring-4 ring-brand-100 dark:ring-brand-950 shadow-md'
                      : 'bg-gray-200 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : step.number}
                </div>
                <span
                  className={`text-[11px] font-semibold tracking-tight text-center ${
                    isCurrent
                      ? 'text-brand-600 dark:text-brand-400'
                      : 'text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {idx < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-3 rounded-full transition-colors ${
                    isCompleted
                      ? 'bg-emerald-500'
                      : 'bg-gray-200 dark:bg-gray-800'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
