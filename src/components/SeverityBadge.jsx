import React from 'react'

export default function SeverityBadge({ severity }) {
  let styleClasses = ''
  let dotClass = ''
  const cleanSeverity = severity?.toLowerCase()

  switch (cleanSeverity) {
    case 'critical':
      styleClasses = 'bg-critical-900/30 border-critical-700/50 text-critical-400'
      dotClass = 'bg-critical-500'
      break
    case 'high':
      styleClasses = 'bg-high-900/30 border-high-700/50 text-high-400'
      dotClass = 'bg-high-500'
      break
    case 'medium':
      styleClasses = 'bg-medium-900/30 border-medium-700/50 text-medium-400'
      dotClass = 'bg-medium-500'
      break
    case 'low':
      styleClasses = 'bg-low-900/30 border-low-700/50 text-low-400'
      dotClass = 'bg-low-500'
      break
    default:
      styleClasses = 'bg-slate-800 border-slate-700 text-slate-400'
      dotClass = 'bg-slate-500'
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styleClasses}`}>
      <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${dotClass}`}></span>
      <span className="capitalize">{severity}</span>
    </span>
  )
}
