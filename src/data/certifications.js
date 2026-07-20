// Certifications wall "with meaning, not just logos" (per brief). Icons reuse
// the same inline-stroke-SVG convention as CertMarquee.jsx so no asset
// pipeline is needed.
export const CERTIFICATIONS = [
  {
    name: 'FSSAI',
    meaning: "India's food safety compliance.",
    icon: 'seal',
    color: 'var(--color-olive)',
  },
  {
    name: 'HACCP & ISO 22000',
    meaning: 'International food safety management.',
    icon: 'shield',
    color: 'var(--color-moss)',
  },
  {
    name: 'BRCGS',
    meaning: 'Recognized by UK & EU modern trade.',
    icon: 'star',
    color: 'var(--color-terracotta)',
  },
  {
    name: 'Halal & Kosher',
    meaning: 'Accepted across the Middle East, Africa, and Jewish communities worldwide.',
    icon: 'crescent',
    color: 'var(--color-gold)',
  },
  {
    name: 'Organic & Vegan',
    meaning: 'Where applicable, meeting clean-label demand.',
    icon: 'leaf',
    color: 'var(--color-forest)',
  },
]

export const CERT_ICON_PATHS = {
  seal: 'M12 3 14.2 4.6 16.9 4.3 17.9 6.8 20.3 8.2 19.6 10.8 20.3 13.4 17.9 14.8 16.9 17.3 14.2 17 12 18.6 9.8 17 7.1 17.3 6.1 14.8 3.7 13.4 4.4 10.8 3.7 8.2 6.1 6.8 7.1 4.3 9.8 4.6 12 3Z',
  shield: 'M12 3 4 6.2v5.6c0 4.4 3.4 8.5 8 9.4 4.6-.9 8-5 8-9.4V6.2L12 3Z',
  star: 'm12 3.5 2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8L6.6 20l1-6L3.3 9.9l6-.9L12 3.5Z',
  crescent: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a6.6 6.6 0 0 0 10.5 10.5Z',
  leaf: 'M20 4C10 4 4 8.5 4 14.5A5.5 5.5 0 0 0 9.5 20C15.5 20 20 14 20 4Z',
}
