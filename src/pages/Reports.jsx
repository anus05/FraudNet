import React from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts'
import { BarChart3, TrendingUp, DollarSign, Award } from 'lucide-react'

// Data 1: GNN Model metrics climb over the 8-week training/refinement roadmap
const performanceData = [
  { name: 'Week 1', accuracy: 88.2, precision: 84.5, recall: 81.0 },
  { name: 'Week 2', accuracy: 90.1, precision: 86.8, recall: 84.3 },
  { name: 'Week 3', accuracy: 91.5, precision: 89.2, recall: 87.0 },
  { name: 'Week 4', accuracy: 93.4, precision: 91.0, recall: 89.5 },
  { name: 'Week 5', accuracy: 95.8, precision: 93.4, recall: 92.1 },
  { name: 'Week 6', accuracy: 97.2, precision: 95.9, recall: 94.8 },
  { name: 'Week 7', accuracy: 98.1, precision: 97.2, recall: 96.5 },
  { name: 'Week 8', accuracy: 98.4, precision: 97.8, recall: 97.2 },
]

// Data 2: Alert loads by severity levels during the past week
const alertDistribution = [
  { day: 'Mon', critical: 12, high: 24, medium: 35, low: 45 },
  { day: 'Tue', critical: 8, high: 19, medium: 28, low: 52 },
  { day: 'Wed', critical: 15, high: 32, medium: 42, low: 38 },
  { day: 'Thu', critical: 22, high: 28, medium: 39, low: 41 },
  { day: 'Fri', critical: 18, high: 22, medium: 31, low: 49 },
  { day: 'Sat', critical: 5, high: 12, medium: 18, low: 22 },
  { day: 'Sun', critical: 7, high: 15, medium: 22, low: 29 },
]

// Data 3: Cumulative banking savings prevented (Millions USD)
const savingsData = [
  { name: 'Jan', savings: 1.2 },
  { name: 'Feb', savings: 2.8 },
  { name: 'Mar', savings: 4.5 },
  { name: 'Apr', savings: 6.9 },
  { name: 'May', savings: 9.4 },
  { name: 'Jun', savings: 12.8 },
]

export default function Reports() {
  return (
    <div className="space-y-6 pb-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* KPI 1 */}
        <div className="bg-navy-800/60 p-5 rounded-2xl border border-navy-700/40 flex items-center gap-4">
          <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center text-teal-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-navy-300 uppercase tracking-wider">Model Accuracy</div>
            <div className="text-xl font-black text-slate-100">98.4%</div>
            <span className="text-[9px] text-emerald-400 font-semibold">+10.2% vs legacy rules</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-navy-800/60 p-5 rounded-2xl border border-navy-700/40 flex items-center gap-4">
          <div className="w-12 h-12 bg-critical-500/10 rounded-xl flex items-center justify-center text-critical-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-navy-300 uppercase tracking-wider">False Positive Rate</div>
            <div className="text-xl font-black text-slate-100">~2.4%</div>
            <span className="text-[9px] text-emerald-400 font-semibold">Reduced alert fatigue by 40%</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-navy-800/60 p-5 rounded-2xl border border-navy-700/40 flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-navy-300 uppercase tracking-wider">Total Fraud Saved</div>
            <div className="text-xl font-black text-slate-100">$12.8M</div>
            <span className="text-[9px] text-emerald-400 font-semibold">Prevented before auth</span>
          </div>
        </div>
      </div>

      {/* Grid: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Model Accuracy & Precision Area Chart */}
        <div className="bg-navy-800/60 p-5 rounded-2xl border border-navy-700/40 space-y-4">
          <div>
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wide">GNN GAT Performance Curve</h4>
            <p className="text-[10px] text-navy-300 mt-0.5">8-week training and fine-tuning accuracy gains.</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPrec" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '10px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '10px' }} domain={[70, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '12px' }} labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }} itemStyle={{ fontSize: '11px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Area name="Accuracy (%)" type="monotone" dataKey="accuracy" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorAcc)" />
                <Area name="Precision (%)" type="monotone" dataKey="precision" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorPrec)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Alert Load Bar Chart */}
        <div className="bg-navy-800/60 p-5 rounded-2xl border border-navy-700/40 space-y-4">
          <div>
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wide">Weekly Alert Ingestion Load</h4>
            <p className="text-[10px] text-navy-300 mt-0.5">Distribution of ingest volumes split by GNN risk levels.</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={alertDistribution} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis dataKey="day" stroke="#64748b" style={{ fontSize: '10px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '10px' }} />
                <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '12px' }} labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }} itemStyle={{ fontSize: '11px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar name="Critical" dataKey="critical" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]} />
                <Bar name="High" dataKey="high" stackId="a" fill="#f97316" />
                <Bar name="Medium" dataKey="medium" stackId="a" fill="#eab308" />
                <Bar name="Low" dataKey="low" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Financial Prevention Line Chart (Span 2 cols on wide view) */}
        <div className="bg-navy-800/60 p-5 rounded-2xl border border-navy-700/40 space-y-4 lg:col-span-2">
          <div>
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wide">Loss Prevention ROI Trend</h4>
            <p className="text-[10px] text-navy-300 mt-0.5">Cumulative prevented fraud value before authorization phase ($ Millions).</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={savingsData} margin={{ top: 10, right: 20, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '10px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '10px' }} />
                <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '12px' }} labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }} itemStyle={{ fontSize: '11px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line name="Cumulative Savings ($M)" type="monotone" dataKey="savings" stroke="#10b981" strokeWidth={3} activeDot={{ r: 8 }} dot={{ stroke: '#059669', strokeWidth: 2, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
