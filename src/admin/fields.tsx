import { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { ICON_OPTIONS, SKILL_COLOR_OPTIONS, getIcon } from '../lib/icons'

type BaseProps = {
  label: string
  description?: string
}

type TextFieldProps = BaseProps & {
  value: string
  onChange: (next: string) => void
  placeholder?: string
  type?: 'text' | 'email' | 'url'
}

export function TextField({
  label,
  description,
  value,
  onChange,
  placeholder,
  type = 'text',
}: TextFieldProps) {
  const id = useId()
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="text-[11px] font-medium uppercase tracking-widest text-slate-400"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500/60 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
      />
      {description ? (
        <p className="text-xs text-slate-500">{description}</p>
      ) : null}
    </div>
  )
}

type TextAreaFieldProps = BaseProps & {
  value: string
  onChange: (next: string) => void
  rows?: number
  placeholder?: string
}

export function TextAreaField({
  label,
  description,
  value,
  onChange,
  rows = 4,
  placeholder,
}: TextAreaFieldProps) {
  const id = useId()
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="text-[11px] font-medium uppercase tracking-widest text-slate-400"
      >
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        className="w-full resize-y rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm leading-relaxed text-white placeholder:text-slate-600 focus:border-cyan-500/60 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
      />
      {description ? (
        <p className="text-xs text-slate-500">{description}</p>
      ) : null}
    </div>
  )
}

type ToggleFieldProps = BaseProps & {
  value: boolean
  onChange: (next: boolean) => void
}

export function ToggleField({ label, description, value, onChange }: ToggleFieldProps) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2.5">
      <div className="min-w-0">
        <p className="text-sm font-medium text-white">{label}</p>
        {description ? (
          <p className="mt-0.5 text-xs text-slate-500">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        aria-pressed={value}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors ${
          value ? 'bg-cyan-500' : 'bg-slate-700'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            value ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  )
}

type IconPickerProps = BaseProps & {
  value: string
  onChange: (next: string) => void
}

export function IconPicker({ label, value, onChange }: IconPickerProps) {
  const id = useId()
  const Preview = getIcon(value)
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="text-[11px] font-medium uppercase tracking-widest text-slate-400"
      >
        {label}
      </label>
      <div className="relative flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 pl-3 pr-2 focus-within:border-cyan-500/60 focus-within:ring-1 focus-within:ring-cyan-500/30">
        <Preview className="h-4 w-4 text-cyan-300" />
        <select
          id={id}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full appearance-none bg-transparent py-2 pr-8 text-sm text-white outline-none"
        >
          {Object.keys(ICON_OPTIONS).map(name => (
            <option key={name} value={name} className="bg-slate-900 text-white">
              {name}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-slate-500" />
      </div>
    </div>
  )
}

type ColorPickerProps = BaseProps & {
  value: string
  onChange: (next: string) => void
}

export function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  return (
    <div className="space-y-1.5">
      <p className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {SKILL_COLOR_OPTIONS.map(option => {
          const active = option === value
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-label={option}
              className={`h-7 w-7 rounded-md bg-gradient-to-br ${option} ring-2 transition ${
                active ? 'ring-cyan-300' : 'ring-transparent hover:ring-slate-600'
              }`}
            />
          )
        })}
      </div>
    </div>
  )
}

type SelectFieldProps = BaseProps & {
  value: string
  onChange: (next: string) => void
  options: readonly { value: string; label: string }[]
}

export function SelectField({ label, value, onChange, options }: SelectFieldProps) {
  const id = useId()
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="text-[11px] font-medium uppercase tracking-widest text-slate-400"
      >
        {label}
      </label>
      <div className="relative flex items-center rounded-lg border border-slate-800 bg-slate-950/60 focus-within:border-cyan-500/60 focus-within:ring-1 focus-within:ring-cyan-500/30">
        <select
          id={id}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full appearance-none bg-transparent px-3 py-2 pr-8 text-sm text-white outline-none"
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value} className="bg-slate-900 text-white">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-slate-500" />
      </div>
    </div>
  )
}

type TagsFieldProps = BaseProps & {
  value: string[]
  onChange: (next: string[]) => void
  placeholder?: string
}

export function TagsField({ label, value, onChange, placeholder }: TagsFieldProps) {
  return (
    <TextField
      label={label}
      value={value.join(', ')}
      onChange={next =>
        onChange(
          next
            .split(',')
            .map(s => s.trim())
            .filter(Boolean),
        )
      }
      placeholder={placeholder ?? 'Pisahkan dengan koma'}
      description="Pisahkan setiap tag dengan koma."
    />
  )
}
