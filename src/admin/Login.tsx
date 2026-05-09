import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, Lock, Sparkles } from 'lucide-react'
import { ApiError, login, verifyToken } from '../api'

export default function Login() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    let cancelled = false
    verifyToken().then(ok => {
      if (cancelled) return
      if (ok) navigate('/admin', { replace: true })
      else setChecking(false)
    })
    return () => {
      cancelled = true
    }
  }, [navigate])

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (loading) return
    setError(null)
    setLoading(true)
    try {
      await login(password)
      navigate('/admin', { replace: true })
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
      } else {
        setError('Tidak bisa terhubung ke server')
      }
    } finally {
      setLoading(false)
    }
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b1220] text-slate-400">
        <Loader2 className="h-5 w-5 animate-spin text-cyan-300" />
      </div>
    )
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#0b1220] px-6 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex items-center justify-center gap-2 text-sm text-slate-400">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 ring-1 ring-slate-800">
            <Sparkles className="h-4 w-4 text-cyan-300" />
          </span>
          <span className="font-medium tracking-tight text-slate-200">Dashboard Admin</span>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur"
        >
          <div className="space-y-1">
            <h1 className="text-lg font-semibold text-white">Masuk</h1>
            <p className="text-sm text-slate-400">
              Masukkan password admin untuk mengelola konten.
            </p>
          </div>

          <label className="block">
            <span className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
              Password
            </span>
            <div className="mt-2 flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 focus-within:border-cyan-500/60 focus-within:ring-1 focus-within:ring-cyan-500/30">
              <Lock className="h-4 w-4 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                autoFocus
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
                required
              />
            </div>
          </label>

          {error && (
            <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Masuk
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          <a href="/" className="hover:text-cyan-300">
            ← Kembali ke situs
          </a>
        </p>
      </div>
    </div>
  )
}
