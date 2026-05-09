import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Share2,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react'
import {
  ApiError,
  clearToken,
  fetchContent,
  resetContent,
  saveContent,
  verifyToken,
} from '../api'
import { DEFAULT_CONTENT } from '../lib/defaultContent'
import type {
  Content,
  Project,
  Service,
  Skill,
  Social,
  Stat,
} from '../types'
import {
  ColorPicker,
  IconPicker,
  SelectField,
  TagsField,
  TextAreaField,
  TextField,
  ToggleField,
} from './fields'

type SectionId =
  | 'profile'
  | 'stats'
  | 'about'
  | 'services'
  | 'skills'
  | 'projects'
  | 'contact'
  | 'social'

const SECTION_TABS: { id: SectionId; label: string; icon: typeof User }[] = [
  { id: 'profile', label: 'Profil', icon: User },
  { id: 'stats', label: 'Statistik', icon: LayoutDashboard },
  { id: 'about', label: 'Tentang', icon: Sparkles },
  { id: 'services', label: 'Layanan', icon: Layers },
  { id: 'skills', label: 'Keahlian', icon: Sparkles },
  { id: 'projects', label: 'Proyek', icon: LayoutDashboard },
  { id: 'contact', label: 'Kontak', icon: Share2 },
  { id: 'social', label: 'Sosial Media', icon: Share2 },
]

const SOCIAL_PLATFORMS = [
  { value: 'github', label: 'GitHub' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'twitter', label: 'Twitter / X' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'mail', label: 'Email' },
  { value: 'globe', label: 'Website' },
] as const

type Toast = { kind: 'success' | 'error'; message: string }

export default function Dashboard() {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState<SectionId>('profile')
  const [content, setContent] = useState<Content | null>(null)
  const [pristine, setPristine] = useState<Content | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [resetting, setResetting] = useState(false)
  const [updatedAt, setUpdatedAt] = useState<string | null>(null)
  const [toast, setToast] = useState<Toast | null>(null)
  const toastTimer = useRef<number | null>(null)

  const showToast = useCallback((next: Toast) => {
    setToast(next)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3500)
  }, [])

  useEffect(() => {
    let cancelled = false
    verifyToken().then(ok => {
      if (cancelled) return
      if (!ok) {
        navigate('/admin/login', { replace: true })
        return
      }
      fetchContent()
        .then(res => {
          if (cancelled) return
          setContent(res.data)
          setPristine(res.data)
          setUpdatedAt(res.updated_at)
        })
        .catch(err => {
          if (cancelled) return
          if (err instanceof ApiError && err.status === 401) {
            navigate('/admin/login', { replace: true })
          } else {
            setContent(DEFAULT_CONTENT)
            setPristine(DEFAULT_CONTENT)
            showToast({
              kind: 'error',
              message: 'Tidak bisa memuat konten dari server',
            })
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false)
        })
    })
    return () => {
      cancelled = true
    }
  }, [navigate, showToast])

  const dirty = useMemo(() => {
    if (!content || !pristine) return false
    return JSON.stringify(content) !== JSON.stringify(pristine)
  }, [content, pristine])

  const onSave = async () => {
    if (!content || saving) return
    setSaving(true)
    try {
      const res = await saveContent(content)
      setPristine(res.data)
      setContent(res.data)
      setUpdatedAt(res.updated_at)
      showToast({ kind: 'success', message: 'Tersimpan' })
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        navigate('/admin/login', { replace: true })
        return
      }
      const message =
        err instanceof ApiError ? err.message : 'Gagal menyimpan perubahan'
      showToast({ kind: 'error', message })
    } finally {
      setSaving(false)
    }
  }

  const onReset = async () => {
    if (resetting) return
    if (!window.confirm('Reset semua konten ke default? Perubahan tidak bisa dibatalkan.'))
      return
    setResetting(true)
    try {
      const res = await resetContent()
      setContent(res.data)
      setPristine(res.data)
      setUpdatedAt(res.updated_at)
      showToast({ kind: 'success', message: 'Konten direset ke default' })
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : 'Gagal reset konten'
      showToast({ kind: 'error', message })
    } finally {
      setResetting(false)
    }
  }

  const onLogout = () => {
    clearToken()
    navigate('/admin/login', { replace: true })
  }

  if (loading || !content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b1220] text-slate-400">
        <Loader2 className="h-5 w-5 animate-spin text-cyan-300" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0b1220] text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0b1220]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 ring-1 ring-slate-800">
              <Sparkles className="h-4 w-4 text-cyan-300" />
            </span>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-white">Dashboard Admin</p>
              <p className="text-xs text-slate-500">
                {updatedAt
                  ? `Terakhir disimpan ${formatDate(updatedAt)}`
                  : 'Belum pernah disimpan'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200 sm:inline-flex"
            >
              <Eye className="h-3.5 w-3.5" />
              Lihat Situs
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <button
              type="button"
              onClick={onReset}
              disabled={resetting}
              className="hidden items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-rose-400/40 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-60 sm:inline-flex"
            >
              {resetting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" />
              )}
              Reset
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-rose-400/40 hover:text-rose-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
            <button
              type="button"
              onClick={onSave}
              disabled={!dirty || saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              {dirty ? 'Simpan' : 'Tersimpan'}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <nav className="flex gap-1 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/40 p-1 lg:flex-col lg:overflow-visible">
            {SECTION_TABS.map(tab => {
              const Icon = tab.icon
              const active = tab.id === activeSection
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSection(tab.id)}
                  className={`flex flex-shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                    active
                      ? 'bg-cyan-500/10 text-cyan-200 ring-1 ring-cyan-500/30'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </aside>

        <main className="min-w-0 space-y-6">
          {activeSection === 'profile' && (
            <ProfileSection content={content} setContent={setContent} />
          )}
          {activeSection === 'stats' && (
            <StatsSection content={content} setContent={setContent} />
          )}
          {activeSection === 'about' && (
            <AboutSection content={content} setContent={setContent} />
          )}
          {activeSection === 'services' && (
            <ServicesSection content={content} setContent={setContent} />
          )}
          {activeSection === 'skills' && (
            <SkillsSection content={content} setContent={setContent} />
          )}
          {activeSection === 'projects' && (
            <ProjectsSection content={content} setContent={setContent} />
          )}
          {activeSection === 'contact' && (
            <ContactSection content={content} setContent={setContent} />
          )}
          {activeSection === 'social' && (
            <SocialSection content={content} setContent={setContent} />
          )}
        </main>
      </div>

      {toast && (
        <div
          className={`fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg border px-4 py-2 text-sm shadow-lg backdrop-blur ${
            toast.kind === 'success'
              ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-100'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-100'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {toast.message}
        </div>
      )}
    </div>
  )
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  } catch {
    return iso
  }
}

type SectionProps = {
  content: Content
  setContent: React.Dispatch<React.SetStateAction<Content | null>>
}

function Panel({
  title,
  description,
  action,
  children,
}: {
  title: string
  description?: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/40">
      <header className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-white">{title}</h2>
          {description ? (
            <p className="mt-0.5 text-xs text-slate-500">{description}</p>
          ) : null}
        </div>
        {action}
      </header>
      <div className="space-y-4 p-5">{children}</div>
    </section>
  )
}

function ListItemHeader({
  index,
  total,
  title,
  onMove,
  onRemove,
}: {
  index: number
  total: number
  title: string
  onMove: (delta: -1 | 1) => void
  onRemove: () => void
}) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/40 px-3 py-2">
      <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
        {title}
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onMove(-1)}
          disabled={index === 0}
          aria-label="Naikkan"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronUp className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onMove(1)}
          disabled={index === total - 1}
          aria-label="Turunkan"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onRemove}
          aria-label="Hapus"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-300"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

function move<T>(arr: T[], index: number, delta: -1 | 1): T[] {
  const target = index + delta
  if (target < 0 || target >= arr.length) return arr
  const next = [...arr]
  ;[next[index], next[target]] = [next[target], next[index]]
  return next
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
    >
      <Plus className="h-3.5 w-3.5" />
      {label}
    </button>
  )
}

/* ------------------------------ Profile ------------------------------ */

function ProfileSection({ content, setContent }: SectionProps) {
  const profile = content.profile
  const update = <K extends keyof typeof profile>(key: K, value: (typeof profile)[K]) =>
    setContent(prev => (prev ? { ...prev, profile: { ...prev.profile, [key]: value } } : prev))

  return (
    <Panel
      title="Profil"
      description="Informasi utama yang muncul di hero, tentang, dan kontak."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <TextField
          label="Nama"
          value={profile.name}
          onChange={v => update('name', v)}
        />
        <TextField
          label="Inisial Avatar"
          value={profile.initials}
          onChange={v => update('initials', v)}
          description="Maksimal 2 huruf, contoh: AL"
        />
        <TextField
          label="Judul / Role"
          value={profile.title}
          onChange={v => update('title', v)}
        />
        <TextField
          label="Lokasi"
          value={profile.location}
          onChange={v => update('location', v)}
        />
        <TextField
          label="Email"
          type="email"
          value={profile.email}
          onChange={v => update('email', v)}
        />
        <TextField
          label="Website"
          value={profile.website}
          onChange={v => update('website', v)}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <TextField
          label="Tagline (awal)"
          value={profile.tagline_prefix}
          onChange={v => update('tagline_prefix', v)}
        />
        <TextField
          label="Tagline (sorot)"
          value={profile.tagline_highlight}
          onChange={v => update('tagline_highlight', v)}
        />
      </div>

      <TextAreaField
        label="Intro / Bio singkat"
        value={profile.intro}
        onChange={v => update('intro', v)}
        rows={4}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <TextField
          label="Label Tombol Utama"
          value={profile.cta_primary_label}
          onChange={v => update('cta_primary_label', v)}
        />
        <TextField
          label="Label Tombol Sekunder"
          value={profile.cta_secondary_label}
          onChange={v => update('cta_secondary_label', v)}
        />
        <TextField
          label="URL CV"
          type="url"
          value={profile.cta_secondary_url}
          onChange={v => update('cta_secondary_url', v)}
          placeholder="https://…"
        />
      </div>

      <ToggleField
        label="Tampilkan badge ‘Tersedia’"
        description="Badge cyan yang muncul di hero saat aktif."
        value={profile.available}
        onChange={v => update('available', v)}
      />
      <TextField
        label="Teks Badge"
        value={profile.available_label}
        onChange={v => update('available_label', v)}
      />
    </Panel>
  )
}

/* ------------------------------ Stats ------------------------------ */

function StatsSection({ content, setContent }: SectionProps) {
  const stats = content.stats
  const update = (next: Stat[]) =>
    setContent(prev => (prev ? { ...prev, stats: next } : prev))

  return (
    <Panel
      title="Statistik"
      description="Angka-angka yang muncul di bawah hero."
      action={
        <AddButton
          label="Tambah"
          onClick={() => update([...stats, { value: '0+', label: 'Label baru' }])}
        />
      }
    >
      {stats.length === 0 && (
        <p className="rounded-lg border border-dashed border-slate-800 px-4 py-6 text-center text-sm text-slate-500">
          Belum ada statistik. Klik “Tambah” untuk membuat satu.
        </p>
      )}
      <div className="space-y-3">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-lg border border-slate-800"
          >
            <ListItemHeader
              index={idx}
              total={stats.length}
              title={`Statistik ${idx + 1}`}
              onMove={delta => update(move(stats, idx, delta))}
              onRemove={() => update(stats.filter((_, i) => i !== idx))}
            />
            <div className="grid gap-3 bg-slate-950/30 p-3 md:grid-cols-2">
              <TextField
                label="Nilai"
                value={stat.value}
                onChange={v =>
                  update(stats.map((s, i) => (i === idx ? { ...s, value: v } : s)))
                }
              />
              <TextField
                label="Label"
                value={stat.label}
                onChange={v =>
                  update(stats.map((s, i) => (i === idx ? { ...s, label: v } : s)))
                }
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ------------------------------ About ------------------------------ */

function AboutSection({ content, setContent }: SectionProps) {
  const about = content.about
  const update = <K extends keyof typeof about>(key: K, value: (typeof about)[K]) =>
    setContent(prev => (prev ? { ...prev, about: { ...prev.about, [key]: value } } : prev))

  const updateParagraph = (idx: number, value: string) =>
    update(
      'paragraphs',
      about.paragraphs.map((p, i) => (i === idx ? value : p)),
    )

  return (
    <Panel title="Tentang" description="Bagian narasi tentang dirimu.">
      <div className="grid gap-4 md:grid-cols-2">
        <TextField
          label="Eyebrow (label kecil)"
          value={about.eyebrow}
          onChange={v => update('eyebrow', v)}
        />
        <TextField
          label="Heading"
          value={about.heading}
          onChange={v => update('heading', v)}
        />
      </div>

      <div className="space-y-3">
        <p className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
          Paragraf
        </p>
        {about.paragraphs.map((p, idx) => (
          <div key={idx} className="space-y-2 rounded-lg border border-slate-800 bg-slate-950/30 p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Paragraf {idx + 1}</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    update('paragraphs', move(about.paragraphs, idx, -1))
                  }
                  disabled={idx === 0}
                  className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-30"
                  aria-label="Naikkan"
                >
                  <ChevronUp className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    update('paragraphs', move(about.paragraphs, idx, 1))
                  }
                  disabled={idx === about.paragraphs.length - 1}
                  className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-30"
                  aria-label="Turunkan"
                >
                  <ChevronDown className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    update(
                      'paragraphs',
                      about.paragraphs.filter((_, i) => i !== idx),
                    )
                  }
                  className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:bg-rose-500/10 hover:text-rose-300"
                  aria-label="Hapus"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
            <textarea
              value={p}
              onChange={e => updateParagraph(idx, e.target.value)}
              rows={4}
              className="w-full resize-y rounded-md border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm leading-relaxed text-white focus:border-cyan-500/60 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
            />
          </div>
        ))}
        <AddButton
          label="Tambah paragraf"
          onClick={() => update('paragraphs', [...about.paragraphs, ''])}
        />
      </div>
    </Panel>
  )
}

/* ------------------------------ Services ------------------------------ */

function ServicesSection({ content, setContent }: SectionProps) {
  const services = content.services
  const update = (next: Service[]) =>
    setContent(prev => (prev ? { ...prev, services: next } : prev))

  return (
    <Panel
      title="Layanan"
      description="Kartu layanan yang muncul di section Tentang."
      action={
        <AddButton
          label="Tambah"
          onClick={() =>
            update([
              ...services,
              { title: 'Layanan baru', description: '', icon: 'Sparkles' },
            ])
          }
        />
      }
    >
      <div className="space-y-3">
        {services.map((service, idx) => (
          <div key={idx} className="overflow-hidden rounded-lg border border-slate-800">
            <ListItemHeader
              index={idx}
              total={services.length}
              title={service.title || `Layanan ${idx + 1}`}
              onMove={delta => update(move(services, idx, delta))}
              onRemove={() => update(services.filter((_, i) => i !== idx))}
            />
            <div className="space-y-3 bg-slate-950/30 p-3">
              <div className="grid gap-3 md:grid-cols-2">
                <TextField
                  label="Judul"
                  value={service.title}
                  onChange={v =>
                    update(services.map((s, i) => (i === idx ? { ...s, title: v } : s)))
                  }
                />
                <IconPicker
                  label="Ikon"
                  value={service.icon}
                  onChange={v =>
                    update(services.map((s, i) => (i === idx ? { ...s, icon: v } : s)))
                  }
                />
              </div>
              <TextAreaField
                label="Deskripsi"
                rows={3}
                value={service.description}
                onChange={v =>
                  update(
                    services.map((s, i) => (i === idx ? { ...s, description: v } : s)),
                  )
                }
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ------------------------------ Skills ------------------------------ */

function SkillsSection({ content, setContent }: SectionProps) {
  const skills = content.skills
  const update = (next: Skill[]) =>
    setContent(prev => (prev ? { ...prev, skills: next } : prev))

  return (
    <Panel
      title="Keahlian"
      description="Tools & teknologi yang kamu kuasai."
      action={
        <AddButton
          label="Tambah"
          onClick={() =>
            update([
              ...skills,
              {
                name: 'Skill baru',
                description: '',
                icon: 'Atom',
                color: 'from-cyan-400 to-blue-500',
              },
            ])
          }
        />
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <TextField
          label="Eyebrow"
          value={content.skills_eyebrow}
          onChange={v =>
            setContent(prev => (prev ? { ...prev, skills_eyebrow: v } : prev))
          }
        />
        <TextField
          label="Heading"
          value={content.skills_heading}
          onChange={v =>
            setContent(prev => (prev ? { ...prev, skills_heading: v } : prev))
          }
        />
      </div>

      <div className="space-y-3">
        {skills.map((skill, idx) => (
          <div key={idx} className="overflow-hidden rounded-lg border border-slate-800">
            <ListItemHeader
              index={idx}
              total={skills.length}
              title={skill.name || `Skill ${idx + 1}`}
              onMove={delta => update(move(skills, idx, delta))}
              onRemove={() => update(skills.filter((_, i) => i !== idx))}
            />
            <div className="space-y-3 bg-slate-950/30 p-3">
              <div className="grid gap-3 md:grid-cols-2">
                <TextField
                  label="Nama"
                  value={skill.name}
                  onChange={v =>
                    update(skills.map((s, i) => (i === idx ? { ...s, name: v } : s)))
                  }
                />
                <IconPicker
                  label="Ikon"
                  value={skill.icon}
                  onChange={v =>
                    update(skills.map((s, i) => (i === idx ? { ...s, icon: v } : s)))
                  }
                />
              </div>
              <TextAreaField
                label="Deskripsi"
                rows={2}
                value={skill.description}
                onChange={v =>
                  update(skills.map((s, i) => (i === idx ? { ...s, description: v } : s)))
                }
              />
              <ColorPicker
                label="Warna gradien"
                value={skill.color}
                onChange={v =>
                  update(skills.map((s, i) => (i === idx ? { ...s, color: v } : s)))
                }
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ------------------------------ Projects ------------------------------ */

function ProjectsSection({ content, setContent }: SectionProps) {
  const projects = content.projects
  const update = (next: Project[]) =>
    setContent(prev => (prev ? { ...prev, projects: next } : prev))

  return (
    <Panel
      title="Proyek"
      description="Proyek pilihan yang ditampilkan di portofolio."
      action={
        <AddButton
          label="Tambah"
          onClick={() =>
            update([
              ...projects,
              {
                title: 'Proyek baru',
                description: '',
                image: '',
                tags: [],
                link: '#',
              },
            ])
          }
        />
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <TextField
          label="Eyebrow"
          value={content.projects_eyebrow}
          onChange={v =>
            setContent(prev => (prev ? { ...prev, projects_eyebrow: v } : prev))
          }
        />
        <TextField
          label="Heading"
          value={content.projects_heading}
          onChange={v =>
            setContent(prev => (prev ? { ...prev, projects_heading: v } : prev))
          }
        />
      </div>

      <div className="space-y-3">
        {projects.map((project, idx) => (
          <div key={idx} className="overflow-hidden rounded-lg border border-slate-800">
            <ListItemHeader
              index={idx}
              total={projects.length}
              title={project.title || `Proyek ${idx + 1}`}
              onMove={delta => update(move(projects, idx, delta))}
              onRemove={() => update(projects.filter((_, i) => i !== idx))}
            />
            <div className="space-y-3 bg-slate-950/30 p-3">
              <div className="grid gap-3 md:grid-cols-2">
                <TextField
                  label="Judul"
                  value={project.title}
                  onChange={v =>
                    update(projects.map((p, i) => (i === idx ? { ...p, title: v } : p)))
                  }
                />
                <TextField
                  label="Link"
                  type="url"
                  value={project.link}
                  onChange={v =>
                    update(projects.map((p, i) => (i === idx ? { ...p, link: v } : p)))
                  }
                />
              </div>
              <TextAreaField
                label="Deskripsi"
                rows={3}
                value={project.description}
                onChange={v =>
                  update(
                    projects.map((p, i) => (i === idx ? { ...p, description: v } : p)),
                  )
                }
              />
              <TextField
                label="URL Gambar"
                type="url"
                value={project.image}
                onChange={v =>
                  update(projects.map((p, i) => (i === idx ? { ...p, image: v } : p)))
                }
                placeholder="https://images.unsplash.com/..."
              />
              <TagsField
                label="Tag"
                value={project.tags}
                onChange={v =>
                  update(projects.map((p, i) => (i === idx ? { ...p, tags: v } : p)))
                }
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ------------------------------ Contact ------------------------------ */

function ContactSection({ content, setContent }: SectionProps) {
  const contact = content.contact
  const update = <K extends keyof typeof contact>(key: K, value: (typeof contact)[K]) =>
    setContent(prev =>
      prev ? { ...prev, contact: { ...prev.contact, [key]: value } } : prev,
    )

  return (
    <Panel title="Kontak" description="CTA kontak di akhir halaman.">
      <div className="grid gap-4 md:grid-cols-2">
        <TextField
          label="Eyebrow"
          value={contact.eyebrow}
          onChange={v => update('eyebrow', v)}
        />
        <TextField
          label="Heading"
          value={contact.heading}
          onChange={v => update('heading', v)}
        />
      </div>
      <TextAreaField
        label="Body"
        rows={3}
        value={contact.body}
        onChange={v => update('body', v)}
      />
      <div className="grid gap-4 md:grid-cols-2">
        <TextField
          label="Label Tombol Utama"
          value={contact.primary_label}
          onChange={v => update('primary_label', v)}
        />
        <TextField
          label="Label Tombol Sekunder"
          value={contact.secondary_label}
          onChange={v => update('secondary_label', v)}
        />
      </div>
      <TextField
        label="URL WhatsApp"
        type="url"
        value={contact.whatsapp_url}
        onChange={v => update('whatsapp_url', v)}
        placeholder="https://wa.me/628xxxxxxxxxx"
      />
      <TextField
        label="Footer note"
        value={content.footer_note}
        onChange={v =>
          setContent(prev => (prev ? { ...prev, footer_note: v } : prev))
        }
      />
    </Panel>
  )
}

/* ------------------------------ Social ------------------------------ */

function SocialSection({ content, setContent }: SectionProps) {
  const social = content.social
  const update = (next: Social[]) =>
    setContent(prev => (prev ? { ...prev, social: next } : prev))

  return (
    <Panel
      title="Sosial Media"
      description="Tautan sosial yang muncul di hero & footer."
      action={
        <AddButton
          label="Tambah"
          onClick={() => update([...social, { platform: 'github', url: '' }])}
        />
      }
    >
      <div className="space-y-3">
        {social.map((item, idx) => (
          <div key={idx} className="overflow-hidden rounded-lg border border-slate-800">
            <ListItemHeader
              index={idx}
              total={social.length}
              title={item.platform}
              onMove={delta => update(move(social, idx, delta))}
              onRemove={() => update(social.filter((_, i) => i !== idx))}
            />
            <div className="grid gap-3 bg-slate-950/30 p-3 md:grid-cols-2">
              <SelectField
                label="Platform"
                value={item.platform}
                onChange={v =>
                  update(
                    social.map((s, i) =>
                      i === idx
                        ? { ...s, platform: v as Social['platform'] }
                        : s,
                    ),
                  )
                }
                options={SOCIAL_PLATFORMS}
              />
              <TextField
                label="URL"
                type="url"
                value={item.url}
                onChange={v =>
                  update(social.map((s, i) => (i === idx ? { ...s, url: v } : s)))
                }
                placeholder="https://"
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}
