import React, { useState, useEffect } from 'react'
import { getAlerts } from '../api/alerts'
import SeverityBadge from '../components/SeverityBadge'
import AlertCard from '../components/AlertCard'
import { useNavigate } from 'react-router-dom'
import { ShieldAlert, Zap, Layers, Network, Terminal as TermIcon, ArrowRight } from 'lucide-react'

export default function Dashboard() {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [logs, setLogs] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchDashboardData = async () => {
      const res = await getAlerts()
      if (res.success) {
        setAlerts(res.data)
      }
      setLoading(false)
    }

    fetchDashboardData()
  }, [])

  // Simulate real-time Kafka transaction logs ticker
  useEffect(() => {
    const logTemplates = [
      'Ingesting transaction TXN-{id} | Node degree update completed',
      'Kafka message parsed | Source: ACC-{acc1} | Dest: ACC-{acc2} | Amt: ${amt}',
      'Neo4j Hot Subgraph fetched in {ms}ms for path analysis',
      'Running GNN message-passing inference | Model: GraphSAGE/GAT',
      'GNN Node scoring completed in {ms}ms | Risk score computed',
      'Alert Engine processed score | Verdict: {status} | Action triggered',
    ]

    const randomRange = (min, max) => Math.floor(Math.random() * (max - min + 1) + min)

    const interval = setInterval(() => {
      const id = randomRange(1000, 9999)
      const acc1 = randomRange(1000, 9999)
      const acc2 = randomRange(1000, 9999)
      const amt = randomRange(500, 150000).toLocaleString()
      const ms = randomRange(12, 45)
      const status = ms > 35 ? 'HIGH RISK' : 'LOW RISK'

      const template = logTemplates[randomRange(0, logTemplates.length - 1)]
      const message = template
        .replace('{id}', id)
        .replace('{acc1}', acc1)
        .replace('{acc2}', acc2)
        .replace('{amt}', amt)
        .replace('{ms}', ms)
        .replace('{status}', status)

      const timestamp = new Date().toLocaleTimeString()
      const logEntry = `[${timestamp}] ${message}`

      setLogs((prevLogs) => [logEntry, ...prevLogs.slice(0, 14)])
    }, 2500)

    return () => clearInterval(interval)
  }, [])

  const getSeverityCount = (severity) => {
    return alerts.filter((a) => a.severity.toLowerCase() === severity.toLowerCase()).length
  }

  // Active status totals
  const pendingCount = alerts.filter((a) => a.status === 'pending').length

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-navy-800 to-navy-850 p-6 rounded-2xl border border-navy-700/60 shadow-xl">
        <div>
          <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Zap className="text-teal-400 w-5 h-5 animate-pulse" />
            GNN Explainer Triage Console
          </h3>
          <p className="text-xs text-navy-300 mt-1">
            Analyzing transaction subgraphs using Graph Attention Networks (GAT) to stop coordinated ring fraud.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-navy-900/80 px-4 py-2.5 rounded-xl border border-navy-700/40 text-center min-w-[100px]">
            <div className="text-xs text-navy-300 font-medium">Inference Latency</div>
            <div className="text-lg font-black text-teal-400">38ms</div>
          </div>
          <div className="bg-navy-900/80 px-4 py-2.5 rounded-xl border border-navy-700/40 text-center min-w-[100px]">
            <div className="text-xs text-navy-300 font-medium">Active Graph Size</div>
            <div className="text-lg font-black text-teal-400">1.4M nodes</div>
          </div>
        </div>
      </div>

      {/* Severity Counters Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Critical */}
        <div className="bg-navy-800/60 p-5 rounded-2xl border border-critical-700/30 hover:border-critical-500/50 transition-all duration-300 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-xs text-navy-300 font-bold uppercase tracking-wider">Critical</span>
            <div className="w-2.5 h-2.5 rounded-full bg-critical-500 animate-ping"></div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-critical-400">{loading ? '...' : getSeverityCount('critical')}</span>
            <span className="text-[10px] text-navy-400">high risk trigger</span>
          </div>
        </div>

        {/* High */}
        <div className="bg-navy-800/60 p-5 rounded-2xl border border-high-700/30 hover:border-high-500/50 transition-all duration-300 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-xs text-navy-300 font-bold uppercase tracking-wider">High Risk</span>
            <div className="w-2.5 h-2.5 rounded-full bg-high-500"></div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-high-400">{loading ? '...' : getSeverityCount('high')}</span>
            <span className="text-[10px] text-navy-400">GNN score &gt;80%</span>
          </div>
        </div>

        {/* Medium */}
        <div className="bg-navy-800/60 p-5 rounded-2xl border border-medium-700/30 hover:border-medium-500/50 transition-all duration-300 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-xs text-navy-300 font-bold uppercase tracking-wider">Medium</span>
            <div className="w-2.5 h-2.5 rounded-full bg-medium-500"></div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-medium-400">{loading ? '...' : getSeverityCount('medium')}</span>
            <span className="text-[10px] text-navy-400">anomaly flag</span>
          </div>
        </div>

        {/* Low */}
        <div className="bg-navy-800/60 p-5 rounded-2xl border border-low-700/30 hover:border-low-500/50 transition-all duration-300 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-xs text-navy-300 font-bold uppercase tracking-wider">Low</span>
            <div className="w-2.5 h-2.5 rounded-full bg-low-500"></div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-low-400">{loading ? '...' : getSeverityCount('low')}</span>
            <span className="text-[10px] text-navy-400">rule-based alerts</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Alert Feed and Live Pipeline Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Recent High-Risk Alerts Feed */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
              <Layers className="text-teal-400 w-4 h-4" />
              Recent High Risk Alerts ({pendingCount} pending)
            </h4>
            <button
              onClick={() => navigate('/alerts')}
              className="text-xs text-teal-400 hover:text-teal-300 font-semibold flex items-center gap-1 group transition-all"
            >
              Open Alerts Feed
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-48 bg-navy-800/30 rounded-2xl border border-navy-850">
              <span className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></span>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.slice(0, 3).map((alert) => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  isSelected={false}
                  onClick={() => navigate('/alerts')}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Live Kafka Ingestion Log Terminal */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
            <TermIcon className="text-teal-400 w-4 h-4" />
            Kafka Ingestion Logs
          </h4>
          <div className="flex-1 bg-navy-950 p-4 rounded-2xl border border-navy-800 font-mono text-[11px] text-teal-400/80 leading-relaxed overflow-hidden h-[340px] shadow-inner relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-950/80 pointer-events-none"></div>
            <div className="space-y-1 overflow-y-auto h-full pr-2 select-none">
              {logs.length === 0 ? (
                <div className="text-navy-400 italic">Listening for live network events on topic 'fraudnet-transactions'...</div>
              ) : (
                logs.map((log, index) => (
                  <div key={index} className="truncate whitespace-pre-wrap">
                    {index === 0 ? (
                      <span className="text-slate-200 font-bold flex items-start gap-1">
                        <span className="text-teal-400">&gt;</span>
                        {log}
                      </span>
                    ) : (
                      <span className="opacity-60">{log}</span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
