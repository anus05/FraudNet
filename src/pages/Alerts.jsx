import React, { useState, useEffect } from 'react'
import { getAlerts, updateAlertFeedback } from '../api/alerts'
import AlertCard from '../components/AlertCard'
import SeverityBadge from '../components/SeverityBadge'
import { ShieldCheck, ShieldX, Search, Filter, AlertTriangle, Layers, HelpCircle, Laptop, Network } from 'lucide-react'

export default function Alerts() {
  const [alerts, setAlerts] = useState([])
  const [filteredAlerts, setFilteredAlerts] = useState([])
  const [selectedAlert, setSelectedAlert] = useState(null)
  const [loading, setLoading] = useState(true)

  // Filters
  const [search, setSearch] = useState('')
  const [severityFilter, setSeverityFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('pending')

  useEffect(() => {
    const fetchAlerts = async () => {
      const res = await getAlerts()
      if (res.success) {
        setAlerts(res.data)
        // Select the first pending alert by default for presentation impact
        const firstPending = res.data.find(a => a.status === 'pending')
        setSelectedAlert(firstPending || res.data[0])
      }
      setLoading(false)
    }
    fetchAlerts()
  }, [])

  // Apply filters
  useEffect(() => {
    let result = [...alerts]

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (a) =>
          a.id.toLowerCase().includes(q) ||
          a.sourceAccount.toLowerCase().includes(q) ||
          a.destAccount.toLowerCase().includes(q) ||
          a.fraudType.toLowerCase().includes(q)
      )
    }

    if (severityFilter !== 'all') {
      result = result.filter((a) => a.severity.toLowerCase() === severityFilter.toLowerCase())
    }

    if (statusFilter !== 'all') {
      result = result.filter((a) => a.status.toLowerCase() === statusFilter.toLowerCase())
    }

    setFilteredAlerts(result)
  }, [alerts, search, severityFilter, statusFilter])

  const handleFeedback = async (status) => {
    if (!selectedAlert) return

    const res = await updateAlertFeedback(selectedAlert.id, status)
    if (res.success) {
      // Update local alerts array to maintain reactivity
      setAlerts((prevAlerts) =>
        prevAlerts.map((a) =>
          a.id === selectedAlert.id ? { ...a, status } : a
        )
      )
      // Update selected alert state
      setSelectedAlert((prev) => ({ ...prev, status }))
    }
  }

  // Pre-defined static coordinates for GNN subgraph nodes to render them in a clean, readable network structure
  const getNodePosition = (index, total) => {
    const positions = [
      { x: 100, y: 150 }, // Root Source
      { x: 260, y: 70 },  // Mule Node A
      { x: 260, y: 230 }, // Associate Node B
      { x: 420, y: 150 }, // Cash-out Destination
      { x: 100, y: 60 },  // Associate C
    ]
    return positions[index] || { x: 50 + index * 60, y: 150 + (index % 2) * 50 }
  }

  const getNodeColor = (type) => {
    switch (type) {
      case 'source': return { bg: 'fill-teal-500', stroke: 'stroke-teal-400', glow: 'rgba(34,211,238,0.3)' }
      case 'mule': return { bg: 'fill-high-500', stroke: 'stroke-high-400', glow: 'rgba(249,115,22,0.3)' }
      case 'cashout': return { bg: 'fill-critical-500', stroke: 'stroke-critical-400', glow: 'rgba(239,68,68,0.4)' }
      default: return { bg: 'fill-slate-600', stroke: 'stroke-slate-500', glow: 'rgba(100,116,139,0.1)' }
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8rem)]">
      {/* Left Column: Alerts List & Filter Panel (5 Cols) */}
      <div className="lg:col-span-5 flex flex-col space-y-4 overflow-hidden h-full">
        {/* Filters */}
        <div className="bg-navy-800/60 p-4 rounded-2xl border border-navy-700/40 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-navy-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search alert ID, account, fraud type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-navy-900 border border-navy-700 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-navy-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
            />
          </div>

          <div className="flex gap-2">
            {/* Severity Filter */}
            <div className="flex-1">
              <label className="text-[10px] font-bold text-navy-300 uppercase block mb-1">Severity</label>
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="w-full bg-navy-900 border border-navy-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-teal-500"
              >
                <option value="all">All Severities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex-1">
              <label className="text-[10px] font-bold text-navy-300 uppercase block mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-navy-900 border border-navy-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-teal-500"
              >
                <option value="all">All Alerts</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="dismissed">Dismissed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Alerts List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {loading ? (
            <div className="flex items-center justify-center h-48">
              <span className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></span>
            </div>
          ) : filteredAlerts.length === 0 ? (
            <div className="text-center py-12 bg-navy-800/20 border border-navy-700/40 rounded-2xl">
              <AlertTriangle className="w-8 h-8 text-navy-400 mx-auto mb-2" />
              <p className="text-xs text-navy-300 font-medium">No alerts matching filter criteria</p>
            </div>
          ) : (
            filteredAlerts.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                isSelected={selectedAlert?.id === alert.id}
                onClick={() => setSelectedAlert(alert)}
              />
            ))
          )}
        </div>
      </div>

      {/* Right Column: Explainable AI Drawer / Console (7 Cols) */}
      <div className="lg:col-span-7 bg-navy-800/40 rounded-2xl border border-navy-700/40 overflow-hidden flex flex-col h-full">
        {selectedAlert ? (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Console Header */}
            <div className="p-4 border-b border-navy-700 bg-navy-900/60 flex justify-between items-center flex-shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-teal-400 font-bold">{selectedAlert.id}</span>
                  <SeverityBadge severity={selectedAlert.severity} />
                  {selectedAlert.status !== 'pending' && (
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                      selectedAlert.status === 'confirmed' ? 'bg-critical-900/40 text-critical-400 border border-critical-700/50' : 'bg-slate-700/50 text-slate-300 border border-slate-600/50'
                    }`}>
                      {selectedAlert.status}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-extrabold text-slate-100 mt-1">{selectedAlert.fraudType}</h3>
              </div>

              {/* Triage Verdict Controls */}
              {selectedAlert.status === 'pending' ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleFeedback('dismissed')}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-navy-850 hover:bg-navy-700 border border-navy-700 rounded-xl text-xs font-bold text-slate-300 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <ShieldX className="w-3.5 h-3.5 text-navy-300" />
                    Dismiss Alert
                  </button>
                  <button
                    onClick={() => handleFeedback('confirmed')}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-critical-600 hover:bg-critical-500 rounded-xl text-xs font-bold text-slate-100 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-critical-500/10"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Confirm Fraud
                  </button>
                </div>
              ) : (
                <div className="text-xs text-navy-300 italic">Triage completed. Verdict submitted.</div>
              )}
            </div>

            {/* Console Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Account / Amount Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-navy-900/60 p-4 rounded-xl border border-navy-700/40 space-y-1">
                  <div className="text-[10px] font-bold text-navy-400 uppercase tracking-wide">Flow Vector</div>
                  <div className="text-xs font-semibold text-slate-200">
                    {selectedAlert.sourceAccount} <span className="text-teal-400 font-bold">&rarr;</span> {selectedAlert.destAccount}
                  </div>
                  <div className="text-[10px] text-navy-300 font-mono pt-1">
                    Amount: <span className="font-bold text-teal-400">${selectedAlert.amount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="bg-navy-900/60 p-4 rounded-xl border border-navy-700/40 space-y-1">
                  <div className="text-[10px] font-bold text-navy-400 uppercase tracking-wide">Network Device Profile</div>
                  <div className="text-xs font-semibold text-slate-200 flex items-center gap-1">
                    <Laptop className="w-3.5 h-3.5 text-teal-400" />
                    {selectedAlert.deviceDetails.split('|')[0].replace('Device: ', '')}
                  </div>
                  <div className="text-[10px] text-navy-300 truncate font-mono">
                    {selectedAlert.deviceDetails.split('|')[2] || 'IP Address: Verified Local'}
                  </div>
                </div>
              </div>

              {/* GNNExplainer Subgraph Visualization */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="text-teal-400 w-4 h-4" />
                  GNNExplainer Subgraph (Attention-weighted)
                </h4>
                <div className="bg-navy-900/80 rounded-2xl border border-navy-700/50 p-4 relative overflow-hidden flex items-center justify-center h-[260px] shadow-inner">
                  {/* Subtle Grid Pattern Overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-30"></div>

                  <svg className="w-full h-full min-h-[220px] max-w-[500px]" viewBox="0 0 500 300">
                    {/* Render Edges */}
                    {selectedAlert.gnnExplanation.edges.map((edge, i) => {
                      const sourceIndex = selectedAlert.gnnExplanation.nodes.findIndex(n => n.id === edge.source)
                      const targetIndex = selectedAlert.gnnExplanation.nodes.findIndex(n => n.id === edge.target)
                      if (sourceIndex === -1 || targetIndex === -1) return null

                      const p1 = getNodePosition(sourceIndex, selectedAlert.gnnExplanation.nodes.length)
                      const p2 = getNodePosition(targetIndex, selectedAlert.gnnExplanation.nodes.length)

                      return (
                        <g key={`edge-${i}`}>
                          <line
                            x1={p1.x}
                            y1={p1.y}
                            x2={p2.x}
                            y2={p2.y}
                            className="stroke-teal-500/40 stroke-[2] dash-anim"
                            strokeDasharray="4 4"
                          />
                          {/* Transfer Amount Text on Edge */}
                          <text
                            x={(p1.x + p2.x) / 2}
                            y={(p1.y + p2.y) / 2 - 4}
                            className="fill-teal-400 font-mono font-bold text-[8px] text-center"
                            textAnchor="middle"
                          >
                            {edge.label.split(' ')[1]}
                          </text>
                        </g>
                      )
                    })}

                    {/* Render Nodes */}
                    {selectedAlert.gnnExplanation.nodes.map((node, i) => {
                      const pos = getNodePosition(i, selectedAlert.gnnExplanation.nodes.length)
                      const colors = getNodeColor(node.type)

                      return (
                        <g key={node.id} className="cursor-pointer group">
                          {/* Inner glowing ring for high risk */}
                          {node.risk > 80 && (
                            <circle
                              cx={pos.x}
                              cy={pos.y}
                              r={22}
                              fill="none"
                              className={`stroke-2 ${colors.stroke} opacity-50 animate-ping`}
                            />
                          )}
                          <circle
                            cx={pos.x}
                            cy={pos.y}
                            r={18}
                            className={`${colors.bg} ${colors.stroke} stroke-2 transition-all duration-300`}
                          />
                          {/* GNN Score Label */}
                          <text
                            cx={pos.x}
                            cy={pos.y}
                            x={pos.x}
                            y={pos.y + 4}
                            className="fill-slate-100 font-bold text-[9px] text-center font-mono"
                            textAnchor="middle"
                          >
                            {node.risk}%
                          </text>
                          {/* Node Label Text */}
                          <text
                            cx={pos.x}
                            cy={pos.y}
                            x={pos.x}
                            y={pos.y + 32}
                            className="fill-slate-300 font-semibold text-[8px] text-center"
                            textAnchor="middle"
                          >
                            {node.label.split(' ')[0]}
                          </text>
                          {/* Tooltip on hover */}
                          <title>{`${node.label} | GNN Risk: ${node.risk}%`}</title>
                        </g>
                      )
                    })}
                  </svg>
                </div>
              </div>

              {/* SHAP Explanations (Feature Importance) */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Network className="text-teal-400 w-4 h-4" />
                  SHAP Local Feature Importance (Explainable AI)
                </h4>
                <div className="bg-navy-900/60 p-4 rounded-xl border border-navy-700/40 space-y-4">
                  {selectedAlert.shapValues.map((sv) => (
                    <div key={sv.feature} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-200 font-medium">{sv.feature}</span>
                        <span className={`font-mono font-bold ${
                          sv.impact === 'high' ? 'text-critical-400' : sv.impact === 'medium' ? 'text-high-400' : 'text-teal-400'
                        }`}>
                          +{sv.value}%
                        </span>
                      </div>
                      <div className="w-full bg-navy-950 h-2 rounded-full overflow-hidden border border-navy-800">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            sv.impact === 'high' ? 'bg-critical-500' : sv.impact === 'medium' ? 'bg-high-500' : 'bg-teal-500'
                          }`}
                          style={{ width: `${sv.value}%` }}
                        ></div>
                      </div>
                      <span className="text-[9px] text-navy-300 block italic leading-none">{sv.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <AlertTriangle className="w-12 h-12 text-navy-400 mb-4 animate-bounce" />
            <h3 className="font-extrabold text-slate-200 text-sm md:text-base mb-1">No Alert Selected</h3>
            <p className="text-xs text-navy-300 max-w-sm">
              Select a fraud alert card from the feed to view GNNExplainer neighborhood subgraphs, SHAP indicators, and submit verdicts.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
