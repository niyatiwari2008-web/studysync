import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  CartesianGrid
} from 'recharts';
import { BarChart3, TrendingUp, Award, Clock } from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';

export const WeeklyAnalytics: React.FC = () => {
  const { focusLogs, todayFocusMinutes } = useStudySync();

  const weeklyData = [
    { day: 'Mon', focusMins: 240, targetMins: 300, backlogResolved: 1 },
    { day: 'Tue', focusMins: 310, targetMins: 300, backlogResolved: 2 },
    { day: 'Wed', focusMins: 275, targetMins: 300, backlogResolved: 1 },
    { day: 'Thu', focusMins: 340, targetMins: 300, backlogResolved: 2 },
    { day: 'Fri', focusMins: 290, targetMins: 300, backlogResolved: 0 },
    { day: 'Sat', focusMins: 210, targetMins: 240, backlogResolved: 1 },
    { day: 'Today', focusMins: Math.max(120, todayFocusMinutes), targetMins: 330, backlogResolved: 1 },
  ];

  const totalWeekHours = Math.round(weeklyData.reduce((acc, d) => acc + d.focusMins, 0) / 60 * 10) / 10;
  const avgDailyHours = Math.round((totalWeekHours / 7) * 10) / 10;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-slate-700 bg-slate-900/95 p-3 shadow-2xl backdrop-blur-xl">
          <p className="font-semibold text-xs text-white mb-1.5">{label}</p>
          <div className="space-y-1 text-xs">
            <p className="text-cyan-300">
              Focus Time: <strong className="text-white">{payload[0].value} mins</strong> ({Math.round(payload[0].value / 60 * 10) / 10}h)
            </p>
            {payload[1] && (
              <p className="text-slate-400">
                Target: <strong className="text-slate-200">{payload[1].value} mins</strong>
              </p>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-indigo-400" />
            <h2 className="font-display text-lg font-bold text-white">Focus & Mastery Velocity</h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">7-Day Cognitive Consistency Trend</p>
        </div>

        {/* Quick summary stats */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] uppercase font-semibold text-slate-400">Week Total</p>
            <p className="text-sm font-bold text-cyan-400">{totalWeekHours} hrs</p>
          </div>
          <div className="h-7 w-[1px] bg-slate-800" />
          <div className="text-right">
            <p className="text-[10px] uppercase font-semibold text-slate-400">Daily Average</p>
            <p className="text-sm font-bold text-indigo-400">{avgDailyHours} hrs/day</p>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-56 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="day"
              stroke="#64748B"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#64748B"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${Math.round(v / 60)}h`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="focusMins"
              name="Focus Time"
              fill="url(#focusGradient)"
              radius={[6, 6, 0, 0]}
            />
            <defs>
              <linearGradient id="focusGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#6366F1" stopOpacity={0.4} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-slate-800/60 pt-3 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-glow-teal" />
          <span>Active Focus Duration (Mins)</span>
        </div>
        <div className="flex items-center gap-1 text-emerald-400 font-semibold">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>92% Target Attainment Rate</span>
        </div>
      </div>
    </div>
  );
};
