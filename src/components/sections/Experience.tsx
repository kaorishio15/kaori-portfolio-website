import SectionLabel from '../../components/ui/SectionLabel'
import { activities, experiences } from '../../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="border-t border-border px-6 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="02" label="Experience" />

        <div className="mt-14 flex flex-col gap-16">
          <div className="flex flex-col gap-10">
            {experiences.map((role) => (
              <article
                key={role.id}
                className={
                  role.image
                    ? 'grid grid-cols-1 items-start gap-5 sm:grid-cols-[15rem_1fr] sm:gap-8'
                    : ''
                }
              >
                {role.image && (
                  <div className="aspect-[3/2] overflow-hidden border border-border bg-bg-raised">
                    <img
                      src={role.image}
                      alt={role.imageAlt ?? role.organization}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="border-l-2 border-border py-1 pl-6">
                  <p className="font-mono text-base uppercase tracking-wider text-secondary">
                    {role.organization}
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-lg text-text">{role.title}</h3>
                    <span className="font-mono text-xs text-text-muted">{role.dates}</span>
                  </div>
                  <p className="mt-1 text-sm text-text-muted">{role.location}</p>
                </div>
              </article>
            ))}
          </div>

          {activities.map((activity) => (
            <div key={activity.id}>
              <p className="font-mono text-base uppercase tracking-wider text-secondary">
                {activity.organization}
              </p>

              <div className="mt-8 flex flex-col gap-12">
                {activity.roles.map((role) => (
                  <article
                    key={role.id}
                    className={
                      role.image
                        ? 'grid grid-cols-1 items-start gap-5 sm:grid-cols-[15rem_1fr] sm:gap-8'
                        : ''
                    }
                  >
                    {role.image && (
                      <div className="aspect-[3/2] overflow-hidden border border-border bg-bg-raised">
                        <img
                          src={role.image}
                          alt={role.imageAlt ?? role.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="border-l-2 border-border py-1 pl-6 transition-colors duration-300 hover:border-accent">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="font-display text-lg text-text">{role.title}</h3>
                        <span className="font-mono text-xs text-text-muted">{role.dates}</span>
                      </div>

                      <ul className="mt-3 space-y-2.5">
                        {role.points.map((point) => (
                          <li
                            key={point}
                            className="max-w-[68ch] text-[0.95rem] leading-relaxed text-text-muted"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
