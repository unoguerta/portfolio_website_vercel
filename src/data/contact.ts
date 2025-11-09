export type SocialIcon = 'email' | 'linkedin' | 'github'

export interface SocialLink {
  name: string
  url: string
  icon: SocialIcon
}

export interface ContactInfo {
  email: string
  phone: string
  phoneDisplay?: string
}

export const socialLinks: SocialLink[] = [
  {
    name: 'Email',
    url: 'mailto:unoguerta@gmail.com',
    icon: 'email',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/uno-guerta-005097153',
    icon: 'linkedin',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/unoguerta',
    icon: 'github',
  },
]

export const contactInfo: ContactInfo = {
  email: 'unoguerta@gmail.com',
  phone: '+6596458877',
  phoneDisplay: '+65 96458877',
}

