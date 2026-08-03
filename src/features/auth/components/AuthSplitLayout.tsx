import { ReactNode } from 'react';
import { Activity, ShieldCheck, Lock, Sparkles, TrendingUp } from 'lucide-react';

export interface AuthSplitLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  badgeText?: string;
  bannerTitle?: string;
  bannerDescription?: string;
}

export function AuthSplitLayout({
  title,
  subtitle,
  children,
  badgeText = 'Project Health Analytics',
  bannerTitle = 'Predictive Risk & Health Scorecards',
  bannerDescription = 'Empower engineering leadership with automated commit tracking, velocity analytics, and real-time health alerts.',
}: AuthSplitLayoutProps) {
  return (
    <div className="w-full max-w-6xl overflow-hidden rounded-3xl border border-gray-200/80 bg-white/70 shadow-2xl backdrop-blur-xl dark:border-gray-800/80 dark:bg-gray-900/80 transition-all">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        {/* Left Column: Enterprise Hero Branding & Live Scorecard Preview */}
        <div className="relative hidden lg:flex lg:col-span-6 flex-col justify-between p-10 bg-gradient-to-br from-brand-900 via-brand-950 to-gray-950 text-white overflow-hidden">
          {/* Background Decorative Mesh & Glow */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />

          {/* Top Brand Header */}
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-3.5 py-1 text-xs font-semibold text-brand-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-brand-400" />
              <span>{badgeText}</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/40">
                <Activity className="h-7 w-7" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Project Health Monitor
              </span>
            </div>

            <div className="space-y-2 pt-2">
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl leading-tight">
                {bannerTitle}
              </h1>
              <p className="text-sm text-brand-200/90 leading-relaxed">
                {bannerDescription}
              </p>
            </div>
          </div>

          {/* Middle Live Mock Health Card Preview */}
          <div className="relative z-10 my-8 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-3 w-3 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 animate-pulse" />
                <span className="text-xs font-semibold text-white">Core API Service</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300 border border-emerald-500/30">
                <TrendingUp className="h-3 w-3" />
                98% Healthy
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="rounded-xl bg-white/5 p-3 text-center border border-white/5">
                <span className="block text-[10px] uppercase font-semibold text-brand-200/70">Commits Today</span>
                <span className="text-lg font-bold text-white">42</span>
              </div>
              <div className="rounded-xl bg-white/5 p-3 text-center border border-white/5">
                <span className="block text-[10px] uppercase font-semibold text-brand-200/70">Open PRs</span>
                <span className="text-lg font-bold text-white">8</span>
              </div>
              <div className="rounded-xl bg-white/5 p-3 text-center border border-white/5">
                <span className="block text-[10px] uppercase font-semibold text-brand-200/70">Critical Risks</span>
                <span className="text-lg font-bold text-emerald-400">0</span>
              </div>
            </div>
          </div>

          {/* Bottom Trust Indicators */}
          <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-brand-200/80">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>SOC2 & ISO Compliant</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-brand-400" />
              <span>256-Bit SSL Encrypted</span>
            </div>
          </div>
        </div>

        {/* Right Column: Form & Content Container */}
        <div className="lg:col-span-6 flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          {/* Mobile Logo Display */}
          <div className="mb-6 lg:hidden flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-md">
              <Activity className="h-6 w-6" />
            </div>
            <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
              Project Health Monitor
            </span>
          </div>

          {/* Page Header */}
          <div className="space-y-2 mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-3xl">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
            )}
          </div>

          {/* Page Main Content / Form */}
          {children}
        </div>
      </div>
    </div>
  );
}
