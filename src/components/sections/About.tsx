import SectionLabel from '../../components/ui/SectionLabel'

export default function About() {
  return (
    <section id="about" className="px-6 py-18 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-[320px_1fr]">
          <div>
            <SectionLabel index="01" label="About Me" />
            <div className="aspect-[4/5] w-full max-w-xs overflow-hidden border border-border bg-bg-raised">
              <img
                src="/images/headshots/kaori-sec-headshot.jpg"
                alt="Headshot picture"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="max-w-3xl">
            <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-text-muted md:mt-20">
              <p>
                I am a Computer Science student at Texas A&amp;M University pursuing minors
                in Cybersecurity and Mathematics. I am passionate about cybersecurity,
                software engineering, and emerging technologies, and the ways these fields
                intersect to create technology that is both innovative and secure.
              </p>
              <p>
                I enjoy taking ideas from concept to implementation, whether that is
                developing full-stack applications, building tools to analyze potential
                security threats, or creating data-driven platforms. Through my projects,
                I have explored secure software development, static malware analysis,
                cloud security, and application development.
              </p>
              <p>
                I value continuous learning, collaboration, and approaching problems from
                different perspectives. I am especially interested in how artificial
                intelligence is changing the way software is developed and secured, and I
                am always looking for opportunities to challenge myself and contribute to
                projects that have a meaningful impact.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
          <div className="border-l-2 border-accent pl-5">
            <p className="font-mono text-xs text-secondary">Looking for</p>
            <p className="mt-3 text-text-muted">
              Junior Computer Science student seeking Summer 2027 internship opportunities
              in Software Engineering, Cybersecurity, or related technology fields. Eager to
              apply my experience in software development, security analysis, and
              problem-solving to build reliable, secure, and impactful solutions while
              learning from experienced professionals.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs text-secondary">Interests</p>
            <ul className="mt-3 space-y-1.5 text-text-muted">
              <li>Cybersecurity &amp; Information Security</li>
              <li>Secure Software Engineering</li>
              <li>Full-Stack Development</li>
              <li>Artificial Intelligence</li>
              <li>Data Analytics</li>
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <p className="font-mono text-xs text-secondary">Currently exploring</p>
            <ul className="mt-3 space-y-1.5 text-text-muted">
              <li>Application Security &amp; Secure Software Development</li>
              <li>Offensive Security &amp; Vulnerability Analysis</li>
              <li>AI Security</li>
              <li>Cloud Security &amp; Infrastructure</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
