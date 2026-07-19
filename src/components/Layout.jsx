import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { logout } from '../api/auth'
import { LayoutDashboard, ShieldAlert, BarChart3, LogOut, Radio } from 'lucide-react'

export default function Layout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Alerts Feed', path: '/alerts', icon: ShieldAlert },
    { name: 'Reports & Analytics', path: '/reports', icon: BarChart3 },
  ]

  // Translate paths to nicer screen titles
  const getPageTitle = () => {
    const path = location.pathname
    if (path === '/dashboard') return 'Overview Dashboard'
    if (path === '/alerts') return 'Real-Time Alerts Feed'
    if (path === '/reports') return 'System Performance & Reports'
    return 'FraudNet Portal'
  }

  return (
    <div className="flex h-screen bg-navy-900 overflow-hidden text-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-navy-900 border-r border-navy-800 flex flex-col justify-between flex-shrink-0 z-20">
        <div>
          {/* Logo / Branding */}
          <div className="p-6 border-b border-navy-800 flex flex-col">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-tr from-teal-600 to-teal-400 text-navy-900 p-2 rounded-xl font-black text-lg tracking-wider shadow-lg shadow-teal-500/20">
                FN
              </div>
              <div>
                <h1 className="font-extrabold text-base text-slate-100 tracking-tight leading-none">FraudNet</h1>
                <span className="text-[9px] text-teal-400 font-bold uppercase tracking-wider leading-none">Umbrella Corp</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-teal-500 text-navy-900 shadow-lg shadow-teal-500/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-navy-800/60'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* User Card & Logout */}
        <div className="p-4 border-t border-navy-800 bg-navy-950/30">
          {user && (
            <div className="flex items-center gap-3 mb-4 p-2.5 rounded-xl bg-navy-800/40 border border-navy-700/40">
              <div className="w-9 h-9 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center font-bold text-teal-400">
                {user.avatar || 'RK'}
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs font-bold text-slate-200 truncate">{user.name}</h4>
                <p className="text-[10px] text-navy-300 truncate">{user.role}</p>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border border-navy-700 hover:border-critical-500/50 hover:bg-critical-900/10 text-slate-400 hover:text-critical-400 text-xs font-bold transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col overflow-hidden bg-navy-900">
        {/* Top Navbar */}
        <header className="h-16 border-b border-navy-800 bg-navy-900/60 backdrop-blur-md flex items-center justify-between px-6 z-10">
          <div>
            <h2 className="font-bold text-slate-200 text-sm md:text-base">
              {getPageTitle()}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {/* Live Indicator */}
            <div className="flex items-center gap-2 bg-navy-950/60 px-3 py-1.5 rounded-full border border-navy-700/40 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[9px] text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-teal-400" />
                Live Kafka Stream
              </span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
