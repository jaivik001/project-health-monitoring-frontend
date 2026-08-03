import { useState, useMemo } from 'react';
import { Search, Filter, ShieldAlert, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { RiskWidgetWrapper } from '../components/RiskWidgetWrapper';
import { RiskEventItem, RiskSeverity, RiskStatus } from '../types/risk.types';
import { SEVERITY_OPTIONS, STATUS_OPTIONS } from '../constants/risk.constants';
import { Badge } from '@/shared/components/ui/Badge';
import { Input } from '@/shared/components/ui/Input';

export interface RiskListWidgetProps {
  events?: RiskEventItem[];
  isLoading?: boolean;
  isError?: boolean;
  onRefresh?: () => void;
  updatedAt?: string;
}

export function RiskListWidget({
  events = [],
  isLoading,
  isError,
  onRefresh,
  updatedAt,
}: RiskListWidgetProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<RiskSeverity | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<RiskStatus | 'ALL'>('ALL');
  const [sortField, setSortField] = useState<'severity' | 'detectedAt'>('detectedAt');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('DESC');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // Filtered & Sorted events list
  const filteredEvents = useMemo(() => {
    return events
      .filter((evt) => {
        const matchesSearch =
          !searchTerm ||
          evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (evt.description && evt.description.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesSeverity = severityFilter === 'ALL' || evt.severity === severityFilter;
        const matchesStatus = statusFilter === 'ALL' || evt.status === statusFilter;

        return matchesSearch && matchesSeverity && matchesStatus;
      })
      .sort((a, b) => {
        if (sortField === 'severity') {
          const weightMap: Record<RiskSeverity, number> = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
          const diff = weightMap[b.severity] - weightMap[a.severity];
          return sortOrder === 'DESC' ? diff : -diff;
        } else {
          const timeA = new Date(a.detectedAt).getTime();
          const timeB = new Date(b.detectedAt).getTime();
          return sortOrder === 'DESC' ? timeB - timeA : timeA - timeB;
        }
      });
  }, [events, searchTerm, severityFilter, statusFilter, sortField, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / pageSize));
  const paginatedEvents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredEvents.slice(start, start + pageSize);
  }, [filteredEvents, currentPage]);

  const renderSeverityBadge = (severity: RiskSeverity) => {
    switch (severity) {
      case 'CRITICAL':
        return <Badge variant="danger" size="sm">CRITICAL</Badge>;
      case 'HIGH':
        return <Badge variant="warning" size="sm">HIGH</Badge>;
      case 'MEDIUM':
        return <Badge variant="info" size="sm">MEDIUM</Badge>;
      case 'LOW':
        return <Badge variant="success" size="sm">LOW</Badge>;
    }
  };

  const renderStatusBadge = (status: RiskStatus) => {
    switch (status) {
      case 'OPEN':
        return <Badge variant="danger" size="sm">OPEN</Badge>;
      case 'ACKNOWLEDGED':
        return <Badge variant="warning" size="sm">ACKNOWLEDGED</Badge>;
      case 'RESOLVED':
        return <Badge variant="success" size="sm">RESOLVED</Badge>;
      case 'IGNORED':
        return <Badge variant="neutral" size="sm">IGNORED</Badge>;
    }
  };

  const formatDate = (timeStr: string) => {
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

  const toggleSort = (field: 'severity' | 'detectedAt') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortField(field);
      setSortOrder('DESC');
    }
  };

  return (
    <RiskWidgetWrapper
      title="Active Risk Events & Vulnerabilities"
      subtitle="Detected risk alerts, threshold breaches, & mitigation status"
      icon={<ShieldAlert className="h-5 w-5 text-amber-500" />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={events.length === 0}
      onRefresh={onRefresh}
      updatedAt={updatedAt}
    >
      <div className="space-y-4">
        {/* Toolbar: Search, Filters, & Sorting */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search risk events..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-9 text-xs"
            />
          </div>

          {/* Filters & Sorting Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Severity Filter */}
            <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-800/80 px-2 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700">
              <Filter className="h-3.5 w-3.5 text-gray-400" />
              <select
                value={severityFilter}
                onChange={(e) => {
                  setSeverityFilter(e.target.value as RiskSeverity | 'ALL');
                  setCurrentPage(1);
                }}
                className="bg-transparent text-xs font-semibold text-gray-700 dark:text-gray-200 focus:outline-none cursor-pointer"
              >
                {SEVERITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="dark:bg-gray-900">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-800/80 px-2 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as RiskStatus | 'ALL');
                  setCurrentPage(1);
                }}
                className="bg-transparent text-xs font-semibold text-gray-700 dark:text-gray-200 focus:outline-none cursor-pointer"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value} className="dark:bg-gray-900">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Risk Events Table */}
        <div className="overflow-x-auto -mx-5 sm:mx-0">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 font-semibold uppercase tracking-wider bg-gray-50/50 dark:bg-gray-900/50">
                <th className="py-2.5 px-3">Risk Title & Description</th>
                <th
                  className="py-2.5 px-3 cursor-pointer hover:text-gray-900 dark:hover:text-gray-100"
                  onClick={() => toggleSort('severity')}
                >
                  <div className="flex items-center gap-1">
                    Severity <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-2.5 px-3">Current / Threshold</th>
                <th className="py-2.5 px-3">Source</th>
                <th className="py-2.5 px-3">Status</th>
                <th
                  className="py-2.5 px-3 text-right cursor-pointer hover:text-gray-900 dark:hover:text-gray-100"
                  onClick={() => toggleSort('detectedAt')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Detected At <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {paginatedEvents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-400 font-medium">
                    No risk events match the selected filters.
                  </td>
                </tr>
              ) : (
                paginatedEvents.map((evt) => (
                  <tr key={evt.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
                    <td className="py-3 px-3 max-w-[280px]">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 truncate">{evt.title}</h4>
                      {evt.description && (
                        <p className="text-[11px] text-gray-500 truncate mt-0.5">{evt.description}</p>
                      )}
                    </td>
                    <td className="py-3 px-3">{renderSeverityBadge(evt.severity)}</td>
                    <td className="py-3 px-3 font-mono text-gray-700 dark:text-gray-300 font-medium">
                      {evt.currentValue} / {evt.thresholdValue}
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-[10px] font-mono font-bold text-gray-600 dark:text-gray-400">
                        {evt.source || 'SYSTEM'}
                      </span>
                    </td>
                    <td className="py-3 px-3">{renderStatusBadge(evt.status)}</td>
                    <td className="py-3 px-3 text-right text-gray-500 font-medium">
                      {formatDate(evt.detectedAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800 text-xs">
            <span className="text-gray-500">
              Showing {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredEvents.length)} of {filteredEvents.length} risks
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-semibold text-gray-700 dark:text-gray-300">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </RiskWidgetWrapper>
  );
}
