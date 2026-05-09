import {
  Atom,
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  Figma,
  Flame,
  Github,
  Globe,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MonitorSmartphone,
  Palette,
  Rocket,
  Smartphone,
  Sparkles,
  Star,
  Target,
  Trophy,
  Twitter,
  Wand2,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/**
 * Icons selectable from the dashboard. Keep these names stable — the backend
 * stores icon choices as plain strings and resolves them through this map.
 */
export const ICON_OPTIONS = {
  Atom,
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  Figma,
  Flame,
  Globe,
  Layers,
  MonitorSmartphone,
  Palette,
  Rocket,
  Smartphone,
  Sparkles,
  Star,
  Target,
  Trophy,
  Wand2,
  Zap,
} as const

export type IconName = keyof typeof ICON_OPTIONS

export function getIcon(name: string, fallback: LucideIcon = Sparkles): LucideIcon {
  return (ICON_OPTIONS as Record<string, LucideIcon>)[name] ?? fallback
}

export const SOCIAL_ICONS: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  mail: Mail,
  globe: Globe,
}

export const SKILL_COLOR_OPTIONS = [
  'from-cyan-400 to-blue-500',
  'from-blue-400 to-indigo-500',
  'from-fuchsia-400 to-pink-500',
  'from-purple-400 to-fuchsia-500',
  'from-emerald-400 to-cyan-500',
  'from-amber-400 to-orange-500',
  'from-rose-400 to-red-500',
  'from-teal-400 to-emerald-500',
] as const
