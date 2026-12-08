import SectionLabel from '../../components/ui/SectionLabel'
import { experiences } from '../../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="01" label="Experience" />

        <div className="mt-14 flex flex-col gap-10">
          {experiences.map((role) => (
            <article key={role.id} className="border-l-2 border-border py-1 pl-6">
              <p className="font-mono text-xs uppercase tracking-wider text-secondary">
                {role.organization}
              </p>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-lg text-text">{role.title}</h3>
                <span className="font-mono text-xs text-text-muted">{role.dates}</span>
              </div>
              <p className="mt-1 text-sm text-text-muted">{role.location}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
