export type Profile = {
  name: string
  initials: string
  title: string
  tagline_prefix: string
  tagline_highlight: string
  intro: string
  available_label: string
  available: boolean
  location: string
  email: string
  website: string
  cta_primary_label: string
  cta_secondary_label: string
  cta_secondary_url: string
}

export type Stat = { value: string; label: string }

export type About = {
  eyebrow: string
  heading: string
  paragraphs: string[]
}

export type Service = {
  title: string
  description: string
  icon: string
}

export type Skill = {
  name: string
  description: string
  icon: string
  color: string
}

export type Project = {
  title: string
  description: string
  image: string
  tags: string[]
  link: string
}

export type Contact = {
  eyebrow: string
  heading: string
  body: string
  primary_label: string
  secondary_label: string
  whatsapp_url: string
}

export type Social = {
  platform: 'github' | 'linkedin' | 'twitter' | 'instagram' | 'mail' | 'globe'
  url: string
}

export type Content = {
  profile: Profile
  stats: Stat[]
  about: About
  services: Service[]
  skills_eyebrow: string
  skills_heading: string
  skills: Skill[]
  projects_eyebrow: string
  projects_heading: string
  projects: Project[]
  contact: Contact
  social: Social[]
  footer_note: string
}
