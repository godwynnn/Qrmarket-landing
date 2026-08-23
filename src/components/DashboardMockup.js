"use client";

import { useMemo } from "react";

export default function DashboardMockup({ scanEvents = [] }) {
  // Hardcoded default logs to show initial activity
  const initialLogs = useMemo(() => [
    { id: "init-1", channel: "Shopify", order: "#1041", status: "Buffered", time: "2 mins ago" },
    { id: "init-2", channel: "Amazon", order: "#9820", status: "Processing", time: "1 min ago" },
  ], []);

  return (
    <div className="w-full max-w-4xl mx-auto bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl">
      {/* Dashboard Top bar */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
            <span className="w-3 h-3 rounded-full bg-green-400"></span>
          </div>
          <span className="text-sm font-semibold text-slate-500 font-mono">pipeline_control_center</span>
        </div>
        <div className="flex items-center space-x-2 bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full font-medium border border-emerald-100">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>System Active</span>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric 1 */}
        <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-xl">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Scanned</span>
          <div className="flex items-baseline space-x-2 mt-1">
            <span className="text-2xl font-bold font-mono text-slate-800">
              {1482 + scanEvents.length}
            </span>
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              +{scanEvents.length} live
            </span>
          </div>
          {/* Micro sparkline */}
          <div className="h-6 mt-3 flex items-end space-x-1">
            <div className="h-2 w-full bg-slate-200 rounded-sm"></div>
            <div className="h-4 w-full bg-slate-200 rounded-sm"></div>
            <div className="h-3 w-full bg-slate-200 rounded-sm"></div>
            <div className="h-5 w-full bg-slate-200 rounded-sm"></div>
            <div className="h-3 w-full bg-slate-200 rounded-sm"></div>
            <div className="h-6 w-full bg-emerald-400 rounded-sm"></div>
            <div className={`h-5 w-full rounded-sm transition-all duration-300 ${scanEvents.length > 0 ? 'bg-emerald-500' : 'bg-slate-200'}`}></div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-xl">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Channels</span>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-2xl font-bold font-mono text-slate-800">Shopify & Amazon</span>
          </div>
          <div className="flex space-x-2 mt-4">
            <span className="text-[10px] font-medium bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-100">
              Left Road (Shopify)
            </span>
            <span className="text-[10px] font-medium bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-100">
              Right Road (Amazon)
            </span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-xl">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Fulfillment Rate</span>
          <div className="flex items-baseline space-x-2 mt-1">
            <span className="text-2xl font-bold font-mono text-slate-800">99.98%</span>
            <span className="text-xs font-medium text-emerald-600">Optimal</span>
          </div>
          {/* Progress bar */}
          <div className="w-full bg-slate-100 h-2 rounded-full mt-5 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full w-[99.98%] shadow-inner"></div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 grid grid-cols-1 md:grid-cols-2">
        {/* Live Chart Visual */}
        <div className="p-6 border-r border-slate-100">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Pipeline Bandwidth</h4>
          <div className="h-44 w-full relative flex items-end">
            {/* SVG Wave Line */}
            <svg className="w-full h-full text-emerald-500" viewBox="0 0 100 40" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Shaded Area */}
              <path
                d="M0 40 Q 15 25, 30 35 T 60 15 T 85 25 T 100 10 L 100 40 Z"
                fill="url(#chartGrad)"
              />
              {/* Stroke Line */}
              <path
                d="M0 40 Q 15 25, 30 35 T 60 15 T 85 25 T 100 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute top-2 left-2 text-[10px] text-slate-400 font-mono bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
              340 orders/min avg
            </div>
          </div>
        </div>

        {/* Live Logs Terminal Feed */}
        <div className="p-6 flex flex-col">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Live Merged Logs</h4>
          <div className="flex-1 bg-slate-900 rounded-xl p-4 font-mono text-xs text-slate-300 min-h-[176px] shadow-inner overflow-hidden flex flex-col justify-end">
            <div className="space-y-1.5">
              {/* Static past logs */}
              {initialLogs.map((log) => (
                <div key={log.id} className="flex justify-between items-center text-slate-500 opacity-60">
                  <div className="flex space-x-2">
                    <span className="text-emerald-500">[{log.channel}]</span>
                    <span>Order {log.order}</span>
                  </div>
                  <span>{log.status}</span>
                </div>
              ))}

              {/* Dynamic live scroll logs */}
              {scanEvents.map((evt, idx) => (
                <div
                  key={evt.id}
                  className={`flex justify-between items-center transition-all duration-500 ${
                    idx === scanEvents.length - 1 ? "text-emerald-400 scale-102 origin-left" : "text-slate-300"
                  }`}
                  style={{
                    animation: "float 0.3s ease-out"
                  }}
                >
                  <div className="flex space-x-2">
                    <span className={evt.channel === "Shopify" ? "text-emerald-400" : "text-blue-400"}>
                      [{evt.channel}]
                    </span>
                    <span className="font-bold text-white">Order {evt.order}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span>{evt.status}</span>
                  </div>
                </div>
              ))}

              {scanEvents.length === 0 && (
                <div className="text-slate-500 text-center py-8 italic">
                  Scroll down to feed packages into the pipeline...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
