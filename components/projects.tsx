import Image from 'next/image'
import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="px-5 pt-[60px] pb-[120px] min-[561px]:px-6">
      <header className="mb-[70px] text-center">
        <h2 className="gradient-text mb-2 text-[34px] font-bold">Projects</h2>
        <p className="text-[14.5px] text-secondary">My top recent projects</p>
      </header>
      <div className="timeline relative mx-auto max-w-[820px] grid gap-[60px] min-[901px]:gap-[90px]">
        <div aria-hidden="true" className="timeline-track absolute inset-y-0 left-[380px] hidden w-0.5 min-[901px]:block">
          <div className="timeline-dot absolute top-0 left-1/2 size-[18px] -translate-x-1/2 rounded-full" />
        </div>
        {projects.map(project => (
          <article key={project.title} className="relative grid items-center gap-6 min-[901px]:grid-cols-[340px_1fr] min-[901px]:gap-20">
            <div className="relative aspect-[7/5] overflow-hidden rounded-[14px] border border-border bg-card">
              <Image src={project.image} alt={project.alt} fill sizes="(min-width: 901px) 340px, (min-width: 868px) 820px, (min-width: 561px) calc(100vw - 48px), calc(100vw - 40px)" className="object-cover" />
            </div>
            <div>
              <h3 className="mb-2.5 text-[22px] font-semibold">{project.title}</h3>
              <p className="mb-5 max-w-[420px] text-[14.5px] text-secondary">{project.description}</p>
              <div className="flex flex-wrap gap-3">
                {project.links.map(({ label, href }) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' ' + label.toLowerCase()} className="accent-button rounded-lg font-body text-[13.5px]">{label}</a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}