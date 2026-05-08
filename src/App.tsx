import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  Boxes,
  Braces,
  Code2,
  Cpu,
  Download,
  Figma,
  Github,
  Globe,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  Send,
  Sparkles,
  Twitter,
  Wand2,
  X,
  Zap,
} from 'lucide-react'
import './App.css'

const sections = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'kontak', label: 'Kontak' },
]

const skills = [
  {
    name: 'React & Next.js',
    description: 'Membangun antarmuka modern dengan komponen reusable dan SSR.',
    icon: Atom,
    color: 'from-cyan-400 to-blue-500',
  },
  {
    name: 'TypeScript',
    description: 'Kode yang aman, terprediksi, dan mudah dirawat dalam skala besar.',
    icon: Braces,
    color: 'from-blue-400 to-indigo-500',
  },
  {
    name: 'Tailwind CSS',
    description: 'Styling cepat dengan utility-first dan sistem desain konsisten.',
    icon: Palette,
    color: 'from-fuchsia-400 to-pink-500',
  },
  {
    name: 'UI/UX Design',
    description: 'Mendesain interaksi yang intuitif menggunakan Figma dan prinsip UX.',
    icon: Figma,
    color: 'from-purple-400 to-fuchsia-500',
  },
  {
    name: 'Animation & Motion',
    description: 'Animasi halus dengan Framer Motion dan CSS untuk pengalaman hidup.',
    icon: Wand2,
    color: 'from-emerald-400 to-cyan-500',
  },
  {
    name: 'Performance',
    description: 'Optimasi Core Web Vitals, lazy loading, dan code splitting.',
    icon: Zap,
    color: 'from-amber-400 to-orange-500',
  },
  {
    name: 'Component Architecture',
    description: 'Design system modular dengan pattern yang scalable.',
    icon: Boxes,
    color: 'from-rose-400 to-red-500',
  },
  {
    name: 'Responsive Design',
    description: 'Tampilan sempurna di semua perangkat dari mobile hingga desktop.',
    icon: MonitorSmartphone,
    color: 'from-teal-400 to-emerald-500',
  },
]

const projects = [
  {
    title: 'NebulaCommerce',
    description:
      'Platform e-commerce modern dengan animasi smooth, dark mode, dan checkout flow yang dioptimalkan untuk konversi tinggi.',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Stripe'],
    accent: 'from-cyan-500/40 via-blue-500/30 to-purple-500/40',
    link: '#',
  },
  {
    title: 'Aurora Dashboard',
    description:
      'Admin dashboard dengan visualisasi data real-time, drag & drop widget, dan tema neon yang elegan.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tags: ['React', 'Recharts', 'Zustand', 'Vite'],
    accent: 'from-fuchsia-500/40 via-purple-500/30 to-cyan-500/40',
    link: '#',
  },
  {
    title: 'Lumiere Landing',
    description:
      'Landing page SaaS dengan parallax scroll, motion design, dan skor Lighthouse 100 di seluruh metrik.',
    image:
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80',
    tags: ['Astro', 'Framer Motion', 'GSAP'],
    accent: 'from-emerald-500/40 via-cyan-500/30 to-blue-500/40',
    link: '#',
  },
  {
    title: 'Pulse Music App',
    description:
      'Aplikasi streaming musik dengan player custom, visualizer audio, dan playlist kolaboratif.',
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    tags: ['React Native', 'Expo', 'TanStack Query'],
    accent: 'from-amber-500/40 via-rose-500/30 to-fuchsia-500/40',
    link: '#',
  },
]

const stats = [
  { value: '3+', label: 'Tahun Pengalaman' },
  { value: '40+', label: 'Proyek Selesai' },
  { value: '25+', label: 'Klien Puas' },
  { value: '15+', label: 'Sertifikasi' },
]

const services = [
  {
    title: 'Pengembangan Web',
    description:
      'Membangun website modern, cepat, dan SEO-friendly dengan teknologi terkini.',
    icon: Globe,
  },
  {
    title: 'Single Page Apps',
    description:
      'Aplikasi web interaktif dengan React, Next.js, dan state management yang rapi.',
    icon: Layers,
  },
  {
    title: 'UI Engineering',
    description:
      'Menerjemahkan desain Figma menjadi kode yang pixel-perfect dan accessible.',
    icon: Code2,
  },
  {
    title: 'Performance Tuning',
    description:
      'Mengoptimalkan website agar memuat instan dan ramah Core Web Vitals.',
    icon: Cpu,
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('beranda')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
      const offsets = sections.map(section => {
        const el = document.getElementById(section.id)
        if (!el) return { id: section.id, top: Number.POSITIVE_INFINITY }
        const rect = el.getBoundingClientRect()
        return { id: section.id, top: Math.abs(rect.top - 120) }
      })
      offsets.sort((a, b) => a.top - b.top)
      if (offsets[0]) setActiveSection(offsets[0].id)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Decorative background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-500 opacity-20 blur-3xl animate-blob" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-fuchsia-500 opacity-20 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-purple-500 opacity-20 blur-3xl animate-blob animation-delay-4000" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/0 via-slate-950/50 to-slate-950" />
      </div>

      {/* Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-cyan-500/10 bg-slate-950/80 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#beranda"
            className="group flex items-center gap-2 text-lg font-semibold tracking-tight"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 text-slate-950 shadow-lg shadow-cyan-500/20">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-purple-300 bg-clip-text text-transparent">
              Aldia.dev
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {sections.map(section => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeSection === section.id
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {activeSection === section.id && (
                  <span className="absolute inset-0 rounded-full bg-cyan-500/10 ring-1 ring-cyan-400/30" />
                )}
                <span className="relative">{section.label}</span>
              </a>
            ))}
          </div>

          <a
            href="#kontak"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition-transform hover:scale-105 md:inline-flex"
          >
            Hubungi Saya
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(prev => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-500/20 bg-slate-900/60 text-slate-200 backdrop-blur md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-cyan-500/10 bg-slate-950/95 backdrop-blur-xl md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
              {sections.map(section => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={closeMenu}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? 'bg-cyan-500/10 text-cyan-200 ring-1 ring-cyan-400/30'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  {section.label}
                </a>
              ))}
              <a
                href="#kontak"
                onClick={closeMenu}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-slate-950"
              >
                Hubungi Saya
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-6 pt-32 md:pt-40">
        {/* Hero */}
        <section id="beranda" className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-cyan-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                </span>
                Tersedia untuk proyek baru
              </span>

              <div className="space-y-4">
                <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
                  Halo, saya
                  <span className="ml-3 inline-block bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-purple-300 bg-clip-text text-transparent animate-gradient">
                    Aldia
                  </span>
                </h1>
                <p className="text-2xl font-semibold text-slate-200 md:text-3xl">
                  Frontend Developer yang membuat
                  <span className="ml-2 bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">
                    pengalaman web modern.
                  </span>
                </p>
                <p className="max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
                  Saya menggabungkan desain yang rapi dengan kode yang efisien
                  untuk membangun website cepat, indah, dan ramah pengguna.
                  Fokus saya pada detail, performa, dan pengalaman.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#proyek"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition-transform hover:scale-105"
                >
                  Lihat Proyek
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#kontak"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/40 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  <Download className="h-4 w-4" />
                  Unduh CV
                </a>
              </div>

              <div className="flex items-center gap-4 text-slate-400">
                <span className="text-xs uppercase tracking-widest">
                  Ikuti saya
                </span>
                <span className="h-px flex-1 max-w-[60px] bg-slate-700" />
                <div className="flex items-center gap-2">
                  {[
                    { Icon: Github, href: '#', label: 'GitHub' },
                    { Icon: Linkedin, href: '#', label: 'LinkedIn' },
                    { Icon: Twitter, href: '#', label: 'Twitter' },
                    { Icon: Instagram, href: '#', label: 'Instagram' },
                  ].map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/40 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 via-fuchsia-500/10 to-purple-500/20 blur-3xl" />
              <div className="relative h-full w-full rounded-full border border-cyan-500/20 bg-slate-900/40 p-6 backdrop-blur animate-float">
                <div className="relative h-full w-full overflow-hidden rounded-full border border-fuchsia-400/20 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
                  <div className="absolute inset-4 rounded-full border border-cyan-400/20" />
                  <div className="absolute inset-10 rounded-full border border-fuchsia-400/20" />
                  <div className="absolute inset-16 rounded-full border border-purple-400/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-fuchsia-500 text-5xl font-bold text-slate-950 shadow-2xl shadow-cyan-500/40">
                      AL
                    </div>
                  </div>
                  {/* Floating chips */}
                  <div className="absolute left-2 top-10 flex items-center gap-2 rounded-full border border-cyan-400/30 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur">
                    <Atom className="h-3.5 w-3.5" />
                    React
                  </div>
                  <div className="absolute right-4 top-24 flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-fuchsia-200 backdrop-blur">
                    <Braces className="h-3.5 w-3.5" />
                    TypeScript
                  </div>
                  <div className="absolute bottom-12 left-4 flex items-center gap-2 rounded-full border border-purple-400/30 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-purple-200 backdrop-blur">
                    <Palette className="h-3.5 w-3.5" />
                    Tailwind
                  </div>
                  <div className="absolute bottom-4 right-10 flex items-center gap-2 rounded-full border border-emerald-400/30 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-emerald-200 backdrop-blur">
                    <Zap className="h-3.5 w-3.5" />
                    Performant
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-cyan-500/10 bg-slate-900/40 p-6 backdrop-blur md:grid-cols-4">
            {stats.map(stat => (
              <div key={stat.label} className="text-center">
                <p className="bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest text-slate-400 md:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="tentang" className="mt-32 scroll-mt-32">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionHeading
                eyebrow="Tentang Saya"
                title="Membuat ide menjadi nyata di layar."
              />
              <p className="mt-6 text-base leading-relaxed text-slate-400">
                Saya adalah seorang Frontend Developer berbasis di Indonesia
                dengan passion pada antarmuka yang bersih dan interaksi yang
                bermakna. Saya percaya website yang hebat lahir dari kombinasi
                desain yang cermat, kode yang rapi, dan empati terhadap
                pengguna.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Selama 3 tahun terakhir saya membantu tim dan klien membangun
                produk digital, dari landing page sederhana hingga aplikasi web
                kompleks. Saya selalu antusias mengikuti perkembangan teknologi
                terbaru dan berbagi pengetahuan.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/5 px-4 py-2 text-sm text-cyan-100">
                  <MapPin className="h-4 w-4" /> Indonesia
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/5 px-4 py-2 text-sm text-fuchsia-100">
                  <Mail className="h-4 w-4" /> aldia@digibeast.my
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {services.map(service => (
                <div
                  key={service.title}
                  className="group relative overflow-hidden rounded-2xl border border-cyan-500/10 bg-slate-900/50 p-6 transition-all hover:border-cyan-400/30 hover:bg-slate-900/80"
                >
                  <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 text-cyan-200 ring-1 ring-cyan-400/20">
                      <service.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="keahlian" className="mt-32 scroll-mt-32">
          <SectionHeading
            eyebrow="Keahlian"
            title="Tools & teknologi yang saya gunakan."
            description="Saya bekerja dengan ekosistem JavaScript modern untuk membangun pengalaman yang cepat, aksesibel, dan estetis."
            align="center"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(skill => (
              <div
                key={skill.name}
                className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-all hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-900/80 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${skill.color} opacity-60`}
                />
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${skill.color} text-slate-950 shadow-lg`}
                >
                  <skill.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="proyek" className="mt-32 scroll-mt-32">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Proyek Pilihan"
              title="Karya terbaru yang saya banggakan."
              description="Beberapa proyek yang menggambarkan pendekatan dan kualitas pekerjaan saya."
            />
            <a
              href="#kontak"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/5 px-5 py-2 text-sm font-medium text-cyan-200 transition-colors hover:bg-cyan-500/10"
            >
              Diskusikan proyek
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map(project => (
              <article
                key={project.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 transition-all hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                <div className="relative h-56 overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.accent} mix-blend-overlay`}
                  />
                  <img
                    src={project.image}
                    alt={`Mockup ${project.title}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    onError={e => {
                      const target = e.currentTarget
                      target.src = 'https://placehold.co/1200x675/0f172a/22d3ee/png?text=Project'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                </div>
                <div className="relative space-y-4 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <a
                      href={project.link}
                      aria-label={`Buka ${project.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-slate-950/60 text-cyan-200 transition-transform group-hover:rotate-45"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="kontak" className="mt-32 scroll-mt-32">
          <div className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-10 md:p-16">
            <div className="absolute -top-20 -left-10 h-60 w-60 rounded-full bg-cyan-500/30 blur-3xl" />
            <div className="absolute -bottom-20 -right-10 h-60 w-60 rounded-full bg-fuchsia-500/30 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <SectionHeading
                  eyebrow="Mari Berkolaborasi"
                  title="Punya proyek menarik? Ayo bicara."
                  description="Saya terbuka untuk peluang freelance, kerja sama jangka panjang, atau sekadar ngobrol soal frontend."
                />
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="mailto:aldia@digibeast.my"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition-transform hover:scale-105"
                  >
                    <Send className="h-4 w-4" />
                    Kirim Email
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat di WhatsApp
                  </a>
                </div>
              </div>
              <div className="space-y-4">
                <ContactItem
                  icon={Mail}
                  label="Email"
                  value="aldia@digibeast.my"
                />
                <ContactItem
                  icon={MapPin}
                  label="Lokasi"
                  value="Indonesia (Remote-friendly)"
                />
                <ContactItem
                  icon={Globe}
                  label="Website"
                  value="aldia.dev"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-slate-900/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Aldia. Dibuat dengan{' '}
            <span className="text-cyan-300">React</span>,{' '}
            <span className="text-fuchsia-300">TypeScript</span>, dan{' '}
            <span className="text-purple-300">Tailwind</span>.
          </p>
          <div className="flex items-center gap-3">
            {[
              { Icon: Github, href: '#', label: 'GitHub' },
              { Icon: Linkedin, href: '#', label: 'LinkedIn' },
              { Icon: Twitter, href: '#', label: 'Twitter' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-slate-900/60 text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : ''}>
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/5 px-4 py-1 text-xs font-medium uppercase tracking-widest text-cyan-200">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  )
}

type ContactItemProps = {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}

function ContactItem({ icon: Icon, label, value }: ContactItemProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/40 p-4 backdrop-blur">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 text-cyan-200 ring-1 ring-cyan-400/20">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-slate-400">
          {label}
        </p>
        <p className="text-sm font-medium text-white">{value}</p>
      </div>
    </div>
  )
}

export default App
