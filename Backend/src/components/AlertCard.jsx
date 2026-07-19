import React from 'react'
import SeverityBadge from './SeverityBadge'
import { DollarSign, Clock, ArrowRight, ShieldAlert } from 'lucide-react'

export default function AlertCard({ alert, isSelected, onClick }) {
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(alert.amount)

  const formattedTime = new Date(alert.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  // Format account display to hide long labels in compact views
  const getShortAccount = (accStr) => {
    return accStr.split(' ')[0]
  }

  // Border color based on status
  const getStatusBorder = () => {
    if (alert.status === 'confirmed') return 'border-critical-500/40 hover:border-critical-500'
    if (alert.status === 'dismissed') return 'border-slate-700/60 hover:border-slate-500'
    return isSelected
      ? 'border-teal-500 shadow-md shadow-teal-500/10'
      : 'border-navy-700 hover:border-navy-500'
  }

  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-xl border bg-navy-800/80 transition-all duration-200 cursor-pointer ${getStatusBorder()} ${
        isSelected ? 'bg-navy-800' : 'hover:bg-navy-800'
      }`}
    >
      <div className="flex justify-between items-center mb-2">
        <SeverityBadge severity={alert.severity} />
        <span className="text-xs text-navy-300 flex items-center gap-1 bg-navy-900/60 px-2 py-0.5 rounded border border-navy-700/40">
          <Clock className="w-3 h-3 text-teal-400" />
          {formattedTime}
        </span>
      </div>

      <h4 className="font-semibold text-slate-200 mb-1 text-sm md:text-base flex items-center gap-1.5">
        <ShieldAlert className={`w-4 h-4 ${alert.status === 'confirmed' ? 'text-critical-400' : 'text-teal-400'}`} />
        {alert.fraudType}
      </h4>
      <p className="text-xs text-navy-300 line-clamp-1 mb-3">{alert.description}</p>

      <div className="flex justify-between items-center bg-navy-900/80 p-2.5 rounded-lg border border-navy-700/40 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-slate-300 font-mono text-[10px] truncate max-w-[80px]">{getShortAccount(alert.sourceAccount)}</span>
          <ArrowRight className="w-3 h-3 text-navy-400" />
          <span className="text-slate-300 font-mono text-[10px] truncate max-w-[80px]">{getShortAccount(alert.destAccount)}</span>
        </div>
        <div className="font-bold text-teal-400">{formattedAmount}</div>
      </div>

      <div className="mt-3 flex justify-between items-center text-xs">
        <span className="text-navy-400 text-[10px] font-mono">ID: {alert.id}</span>
        <div className="flex items-center gap-1">
          <span className="text-navy-300">GNN Risk:</span>
          <span className={`font-bold ${alert.riskScore >= 90 ? 'text-critical-400' : 'text-high-400'}`}>
            {alert.riskScore}%
          </span>
        </div>
      </div>
    </div>
  )
}
