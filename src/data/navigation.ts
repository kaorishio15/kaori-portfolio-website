export interface NavLink {
  label: string
  href: string
  /** true if this should open in a new tab rather than scroll to a section */
  external?: boolean
}

export const navLinks: NavLink[] = [
  { label: 'Blog', href: 'https://technical-blog-nu.vercel.app/', external: true },
  { label: 'About Me', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Qualifications', href: '#qualifications' },
]
