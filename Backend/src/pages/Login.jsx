import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import { ShieldAlert, Lock, User, Terminal } from 'lucide-react'

export default function Login() {
  const [username, setUsername] = useState('ravi.kumar@umbrella.bank')
  const [password, setPassword] = useState('password123')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await login(username, password)
    setLoading(false)

    if (result.success) {
      navigate('/dashboard')
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="min-h-screen bg-navy-900 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background gradient decorative shapes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-critical-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-navy-800/80 border border-navy-700/60 backdrop-blur-md rounded-2xl p-8 shadow-2xl z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-tr from-teal-600 to-teal-400 text-navy-900 rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl shadow-teal-500/20 mb-4">
            FN
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-100">FraudNet</h1>
          <p className="text-xs text-teal-400 font-bold uppercase tracking-widest mt-1">Umbrella Corporation</p>
          <span className="text-[10px] text-slate-500 mt-2">Technoverse Hackathon 2026</span>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-critical-900/20 border border-critical-700/50 text-critical-400 text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Username / Email</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <User className="w-4 h-4 text-slate-500" />
              </span>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="analyst@umbrella.bank"
                className="w-full pl-10 pr-4 py-3 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-sm transition-all duration-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Security Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <Lock className="w-4 h-4 text-slate-500" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-navy-900 border border-navy-700 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-sm transition-all duration-200"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-teal-600 to-teal-400 hover:from-teal-500 hover:to-teal-300 text-navy-900 rounded-xl text-sm font-extrabold shadow-lg shadow-teal-500/10 hover:shadow-teal-500/25 active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-navy-900 border-t-transparent rounded-full animate-spin"></span>
            ) : (
              'Access Analyst Portal'
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-navy-700/60 text-center">
          <p className="text-[10px] text-slate-500 flex items-center justify-center gap-1.5 font-mono">
            <Terminal className="w-3.5 h-3.5 text-teal-500/60" />
            SECURED VIA IN-MEMORY SHIELD-JWT
          </p>
        </div>
      </div>
    </div>
  )
}
