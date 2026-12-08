import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const identity = [
  ['hometown', 'plano, tx'],
  ['school', 'texas a&m university'],
  ['year', 'junior · graduation may 2028'],
  ['focus', 'cybersecurity, software'],
] as const

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden px-6 pt-28 pb-16 md:px-10 md:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, color-mix(in srgb, var(--color-accent) 16%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in srgb, var(--color-accent) 16%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at 70% 40%, black 10%, transparent 68%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, black 10%, transparent 68%)',
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tertiary opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-tertiary" />
            </span>
            Computer science · Texas A&amp;M University
          </p>

          <h1 className="mt-5 font-display text-[clamp(3.4rem,8vw,7.25rem)] leading-[0.88] tracking-[-0.035em] text-text">
            Kaori
            <br />
            Shioyama
          </h1>

          <p className="mt-6 font-mono text-sm text-secondary sm:text-base">
            &lt; cybersecurity · software · mathematics /&gt;
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
            I am passionate about cybersecurity, software engineering, and emerging
            technologies, with a particular interest in building secure, reliable systems
            and developing solutions to real-world problems.
          </p>

          <div className="mt-8 inline-flex items-center gap-5 border border-border-strong bg-bg-raised px-5 py-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-secondary">
              Connect
            </span>
            <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
            <a
              href="https://github.com/kaorishio15"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-text-muted transition-colors hover:text-text"
            >
              <FaGithub size={26} />
            </a>
            <a
              href="https://linkedin.com/in/kaorishioyama"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-text-muted transition-colors hover:text-text"
            >
              <FaLinkedin size={26} />
            </a>
            <a
              href="mailto:kaori@example.com"
              aria-label="Email"
              className="text-text-muted transition-colors hover:text-text"
            >
              <Mail size={26} />
            </a>
          </div>
        </div>

        <div className="border border-border-strong bg-bg-raised shadow-[0_24px_60px_-32px_color-mix(in_srgb,var(--color-text)_45%,transparent)]">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-tertiary" />
            <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="ml-2 truncate font-mono text-[11px] text-text-muted">
              kaori@portfolio:~/profile
            </span>
          </div>

          <div className="px-5 py-5 font-mono text-[13px] leading-relaxed">
              <p>
                <span className="text-accent">$</span>{' '}
                <span className="text-text">cat identity.json</span>
              </p>
              <p className="mt-3 text-secondary">{'{'}</p>
              <dl className="mt-1 space-y-1.5 pl-4">
                {identity.map(([key, value]) => (
                  <div key={key} className="flex gap-3">
                    <dt className="w-14 shrink-0 text-tertiary">{key}</dt>
                    <dd className="text-text-muted">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-1 text-secondary">{'}'}</p>
              <p className="mt-4 text-accent">
                $<span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent/80 align-middle" />
              </p>
          </div>
        </div>
      </div>
    </section>
  )
}
