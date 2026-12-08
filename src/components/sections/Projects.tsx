import SectionLabel from '../../components/ui/SectionLabel'
import ProjectCard from '../../components/ui/ProjectCard'
import { projects, type Project } from '../../data/projects'

const projectGroups: { title: string; items: Project[] }[] = [
  {
    title: 'Personal Projects',
    items: projects.filter((project) => project.group === 'personal'),
  },
  {
    title: 'Hackathons',
    items: projects.filter((project) => project.group === 'hackathon'),
  },
]

export default function Projects() {
  return (
    <section id="projects" className="border-t border-border px-6 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="03" label="Projects" />

        <div className="space-y-16">
          {projectGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-2xl text-text">{group.title}</h3>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
