import { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const identity = [
  ['hometown', 'plano, tx'],
  ['school', 'texas a&m university'],
  ['year', 'junior · graduation may 2028'],
  ['focus', 'cybersecurity, software'],
] as const

const command = 'cat identity.json'
const revealDoneMs = 2000
const typeSpeedMs = 26

const segments = [
  { id: 'prompt', text: '$ ' },
  { id: 'command', text: command },
  { id: 'open', text: '{' },
  ...identity.flatMap(([key, value]) => [
    { id: `key:${key}`, text: key },
    { id: `value:${key}`, text: value },
  ]),
  { id: 'close', text: '}' },
  { id: 'end', text: '$' },
]

const timedSegments = segments.reduce<{ id: string; text: string; start: number }[]>(
  (items, segment) => {
    const start = items.length === 0 ? 0 : items[items.length - 1].start + items[items.length - 1].text.length
    items.push({ ...segment, start })
    return items
  },
  [],
)

const terminalLength = timedSegments.reduce((total, segment) => total + segment.text.length, 0)
const promptLength = timedSegments.find((segment) => segment.id === 'prompt')?.text.length ?? 0

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function shown(id: string, count: number) {
  const segment = timedSegments.find((item) => item.id === id)
  if (!segment) return ''
  const visible = count - segment.start
  if (visible <= 0) return ''
  return segment.text.slice(0, visible)
}

function isTyping(id: string, count: number) {
  const segment = timedSegments.find((item) => item.id === id)
  if (!segment || count >= terminalLength) return false
  return count >= segment.start && count < segment.start + segment.text.length
}

function Caret() {
  return (
    <span
      aria-hidden="true"
      className="hero-caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent/80 align-middle"
    />
  )
}

export default function Hero() {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? terminalLength : promptLength))

  useEffect(() => {
    if (prefersReducedMotion()) return

    let typed = promptLength
    let timer = 0
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        typed += 1
        setCount(typed)
        if (typed >= terminalLength) window.clearInterval(timer)
      }, typeSpeedMs)
    }, revealDoneMs)

    return () => {
      window.clearTimeout(start)
      window.clearInterval(timer)
    }
  }, [])

  const finished = count >= terminalLength

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden px-6 pt-28 pb-16 md:px-10 md:pt-32"
    >
      <div
        aria-hidden="true"
        className="hero-fade pointer-events-none absolute inset-0"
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
          <p
            className="hero-rise flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent"
            style={{ animationDelay: '40ms' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tertiary opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-tertiary" />
            </span>
            Computer science · Texas A&amp;M University
          </p>

          <h1
            className="hero-rise mt-5 font-display text-[clamp(3.4rem,8vw,7.25rem)] leading-[0.88] tracking-[-0.035em] text-text"
            style={{ animationDelay: '180ms', animationDuration: '1s' }}
          >
            Kaori
            <br />
            Shioyama
          </h1>

          <p
            className="hero-rise mt-6 font-mono text-sm text-secondary sm:text-base"
            style={{ animationDelay: '460ms' }}
          >
            &lt; cybersecurity · software · mathematics /&gt;
          </p>

          <p
            className="hero-rise mt-5 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg"
            style={{ animationDelay: '720ms' }}
          >
            I am passionate about cybersecurity, software engineering, and emerging
            technologies, with a particular interest in building secure, reliable systems
            and developing solutions to real-world problems.
          </p>

          <div
            className="hero-rise mt-8 inline-flex items-center gap-5 border border-border-strong bg-bg-raised px-5 py-3"
            style={{ animationDelay: '1080ms', animationDuration: '0.92s' }}
          >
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

        <div
          className="hero-rise border border-border-strong bg-bg-raised shadow-[0_24px_60px_-32px_color-mix(in_srgb,var(--color-text)_45%,transparent)]"
          style={{ animationDelay: '1100ms', animationDuration: '0.9s' }}
        >
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-tertiary" />
            <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="ml-2 truncate font-mono text-[11px] text-text-muted">
              kaori@portfolio:~/profile
            </span>
          </div>

          <div className="min-h-[14.75rem] px-5 py-5 font-mono text-[13px] leading-relaxed">
            <p>
              <span className="text-accent">{shown('prompt', count)}</span>
              <span className="text-text">{shown('command', count)}</span>
              {(isTyping('prompt', count) || isTyping('command', count)) && <Caret />}
            </p>

            {(shown('open', count) || isTyping('open', count)) && (
              <p className="mt-3 text-secondary">
                {shown('open', count)}
                {isTyping('open', count) && <Caret />}
              </p>
            )}

            <dl className="mt-1 space-y-1.5 pl-4">
              {identity.map(([key, value]) => {
                const keyText = shown(`key:${key}`, count)
                const valueText = shown(`value:${key}`, count)
                const typingKey = isTyping(`key:${key}`, count)
                const typingValue = isTyping(`value:${key}`, count)
                if (!keyText && !valueText && !typingKey) return null
                return (
                  <div key={key} className="flex gap-3">
                    <dt className="w-[4.5rem] shrink-0 text-tertiary">
                      {keyText}
                      {typingKey && <Caret />}
                    </dt>
                    <dd className="text-text-muted">
                      {valueText}
                      {typingValue && <Caret />}
                    </dd>
                  </div>
                )
              })}
            </dl>

            {(shown('close', count) || isTyping('close', count)) && (
              <p className="mt-1 text-secondary">
                {shown('close', count)}
                {isTyping('close', count) && <Caret />}
              </p>
            )}

            {(shown('end', count) || isTyping('end', count) || finished) && (
              <p className="mt-4 text-accent">
                {shown('end', count)}
                {(isTyping('end', count) || finished) && <Caret />}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
