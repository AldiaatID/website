import { useEffect, useState } from 'react'
import { AlertCircle, Loader2 } from 'lucide-react'
import Portfolio from './Portfolio'
import type { Content } from './types'
import { fetchContent } from './api'
import { DEFAULT_CONTENT } from './lib/defaultContent'

export default function PortfolioPage() {
  const [content, setContent] = useState<Content | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    fetchContent()
      .then(res => {
        if (!cancelled) setContent(res.data)
      })
      .catch(() => {
        if (!cancelled) {
          setContent(DEFAULT_CONTENT)
          setError('Tidak bisa terhubung ke server, menampilkan konten default.')
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  if (!content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-400">
        <div className="flex items-center gap-3 text-sm">
          <Loader2 className="h-4 w-4 animate-spin text-cyan-300" />
          Memuat portofolio…
        </div>
      </div>
    )
  }

  return (
    <>
      {error && (
        <div className="fixed left-1/2 top-4 z-[100] -translate-x-1/2 rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-xs text-amber-200 backdrop-blur">
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-3.5 w-3.5" />
            {error}
          </span>
        </div>
      )}
      <Portfolio content={content} />
    </>
  )
}
