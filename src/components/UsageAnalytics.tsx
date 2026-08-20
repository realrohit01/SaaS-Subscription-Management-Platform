'use client';

import { useState } from 'react';
import { Activity, Server, HardDrive, Database, TrendingUp, AlertCircle, Calendar } from 'lucide-react';

export default function UsageAnalytics() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  // Simulated chart data points for 30 days
  const dailyData = [
    { day: 'Aug 01', requests: 12400, storage: 8.2 },
    { day: 'Aug 04', requests: 14200, storage: 8.9 },
    { day: 'Aug 08', requests: 11800, storage: 9.4 },
    { day: 'Aug 12', requests: 18500, storage: 10.1 },
    { day: 'Aug 16', requests: 22100, storage: 11.2 },
    { day: 'Aug 20', requests: 24800, storage: 12.4 },
  ];

  const maxRequests = 30000;

  return (
    <div className="space-y-8">
      {/* Top Bar with Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Usage Analytics Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">
            Real-time telemetry, API request volumes, database storage consumption, and quota tracking.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl self-start sm:self-auto">
          <Calendar className="w-4 h-4 text-slate-500 ml-2" />
          {(['7d', '30d', '90d'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                timeRange === range
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {range === '7d' ? 'Last 7 Days' : range === '30d' ? 'Last 30 Days' : 'Last 90 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">API Requests</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900">342,850</div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mt-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +14.2% vs previous period
            </div>
          </div>
          <div className="space-y-1 pt-2">
            <div className="flex justify-between text-xs font-medium text-slate-500">
              <span>Quota Used (500k limit)</span>
              <span className="font-bold text-slate-700">68.5%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: '68.5%' }} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bandwidth Transfer</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <Server className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900">48.2 GB</div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mt-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +8.7% vs previous period
            </div>
          </div>
          <div className="space-y-1 pt-2">
            <div className="flex justify-between text-xs font-medium text-slate-500">
              <span>Included Bandwidth (100 GB)</span>
              <span className="font-bold text-slate-700">48.2%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '48.2%' }} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Database Storage</span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <Database className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900">12.4 GB</div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mt-1">
              Stable consumption rate
            </div>
          </div>
          <div className="space-y-1 pt-2">
            <div className="flex justify-between text-xs font-medium text-slate-500">
              <span>PostgreSQL Cluster</span>
              <span className="font-bold text-slate-700">Healthy</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: '31%' }} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg Latency</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <HardDrive className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-900">42 ms</div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mt-1">
              -4 ms response improvement
            </div>
          </div>
          <div className="space-y-1 pt-2">
            <div className="flex justify-between text-xs font-medium text-slate-500">
              <span>SLA Target (&lt; 100ms)</span>
              <span className="font-bold text-emerald-600">Optimal</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: '42%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Analytics Chart Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Daily API Request Volumes</h2>
            <p className="text-slate-500 text-xs mt-0.5">Aggregated API request trends processed by Node.js backend</p>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-blue-600">
              <span className="w-3 h-3 rounded-full bg-blue-600 inline-block" />
              API Requests
            </span>
            <span className="flex items-center gap-1.5 text-emerald-500">
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
              DB Queries
            </span>
          </div>
        </div>

        {/* Visual Bar Chart */}
        <div className="h-64 flex items-end justify-between gap-3 sm:gap-6 pt-8 px-2">
          {dailyData.map((item, idx) => {
            const heightPercent = (item.requests / maxRequests) * 100;

            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative">
                {/* Tooltip */}
                <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-xs py-1 px-2 rounded-md font-medium whitespace-nowrap z-20 pointer-events-none shadow-lg">
                  {item.requests.toLocaleString()} calls
                </div>

                <div className="w-full bg-slate-100 rounded-t-xl overflow-hidden flex flex-col justify-end h-48">
                  <div
                    className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-xl transition-all duration-500 group-hover:from-blue-700 group-hover:to-blue-500"
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-500">{item.day}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
