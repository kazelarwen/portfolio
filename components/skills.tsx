import { skills } from '../data/skills'

export function Skills() {
  return (
    <section className="px-5 pt-[60px] pb-[100px] min-[561px]:px-16">
      <div className="mx-auto max-w-[1020px]">
        <h2 className="gradient-text mb-[70px] text-center text-[34px] font-bold">What I do</h2>
        <div className="space-y-16">
          {skills.map(({ title, description, tools }) => (
            <div key={title}>
              <h3 className="mb-3 text-[22px] font-semibold">{title}</h3>
              <p className="mb-5 text-[14.5px] text-secondary">{description}</p>
              <p className="gradient-text mb-4 w-fit">Skill set &amp; Tools</p>
              <ul className="flex flex-wrap gap-3">
                {tools.map(tool => (
                  <li key={tool} className="rounded-full border border-border bg-card px-[18px] py-[9px] text-[13.5px] text-secondary transition-colors hover:border-purple hover:text-ink">{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}