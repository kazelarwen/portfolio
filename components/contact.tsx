import { socials } from '../data/socials'
import { ContactForm } from './contact-form'

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="px-5 pt-[60px] pb-[100px] min-[561px]:px-6">
      <div className="mx-auto grid max-w-[1100px] items-start gap-[60px] min-[901px]:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="mb-6 text-[34px] leading-tight font-bold">Let’s work<br />together</h2>
          <div className="flex gap-3.5">
            {socials.map(({ href, label, path }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full border border-border bg-card text-purple hover:bg-purple-dark hover:text-white motion-safe:transition-[background-color,transform] motion-safe:hover:-translate-y-0.5">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current"><path d={path} /></svg>
              </a>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}