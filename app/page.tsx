import Image from 'next/image'
import { ArrowDown, ArrowDownToLine, ArrowUpRight, Code2, Layers3, PencilRuler, Send, Trophy } from 'lucide-react'
import { experience, levels, quests, socials } from '@/data/portfolio'
import { Navigation } from '@/components/navigation'
import { Journey, JourneyPath } from '@/components/journey'
import { ContactForm } from '@/components/contact-form'

const levelIcons = [Code2, PencilRuler, Layers3]

function SocialLinks() {
  return <ul className="socials" aria-label="Social profiles">
    {socials.map(({ label, href }) => <li key={label}>
      <a href={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={14} aria-hidden /></a>
    </li>)}
  </ul>
}

export default function Home() {
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Navigation />
    <main id="main" tabIndex={-1}>
      <section className="hero" id="start" aria-labelledby="hero-title">
        <div className="shell">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="pixel eyebrow"><span className="checkpoint" aria-hidden /> PLAYER 1 · READY</p>
              <h1 id="hero-title">Kazel <span>Tuazon</span></h1>
              <p className="hero-role">UI/UX Designer &amp; Front-end Developer</p>
              <p className="tagline">Designing with purpose. Developing with precision.</p>
              <div className="actions">
                <a className="button button-primary" href="#quests">Explore Projects <ArrowDown size={17} aria-hidden /></a>
                <a className="button button-outline" href="/file/Tuazon%20Curriculum%20Vitae.pdf" download>Download CV <ArrowDownToLine size={17} aria-hidden /></a>
              </div>
              <SocialLinks />
            </div>
            <figure className="portrait">
              <Image src="/images/profile.png" alt="Kazel Tuazon" fill preload sizes="(max-width: 650px) 80vw, (max-width: 1000px) 36vw, 380px" />
            </figure>
          </div>
          <JourneyPath greeting dialogue="Ready? I'll walk with you." />
        </div>
      </section>

      <section id="about" className="section about" aria-labelledby="about-title">
        <div className="shell editorial">
          <div data-reveal>
            <p className="pixel eyebrow">Introduction</p>
            <h2 id="about-title" className="stage-title">About Me</h2>
          </div>
          <div className="about-copy" data-reveal>
            <p>I&apos;m a Computer Science student, UI/UX designer, and front-end developer who enjoys turning ideas into meaningful digital experiences. My experience in design, development, and leadership allows me to approach problems with both creativity and technical understanding.</p>
            <p>I believe good design goes beyond aesthetics. It should be intentional, accessible, and genuinely useful to the people who interact with it.</p>
            <p className="education"><span className="checkpoint" aria-hidden /> BS Computer Science · Cavite State University</p>
          </div>
        </div>
      </section>

      <section id="levels" className="section levels" aria-labelledby="levels-title">
        <div className="shell">
          <p className="pixel eyebrow">Skills &amp; tools</p>
          <h2 id="levels-title" className="stage-title">Three levels</h2>
          <ol className="level-list">
            {levels.map(({ title, description, groups }, index) => {
              const Icon = levelIcons[index]
              return <li className="level" key={title} data-reveal>
                <div className="level-heading">
                  <p className="pixel">LEVEL 0{index + 1}</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <Icon className="level-icon" size={31} strokeWidth={1.5} aria-hidden />
                <div className="skill-groups">
                  {groups.map(({ label, items }) => <div key={label}>
                    <p className="skill-label">{label}</p>
                    <ul className="skill-list">{items.map(item => <li key={item}>{item}</li>)}</ul>
                  </div>)}
                </div>
              </li>
            })}
          </ol>
          <JourneyPath />
        </div>
      </section>

      <section id="experience" className="section experience" aria-labelledby="experience-title">
        <div className="shell editorial">
          <div data-reveal>
            <h2 id="experience-title" className="stage-title">Experience</h2>
          </div>
          <ol className="timeline">
            {experience.map(item => <li key={item.organization} data-reveal>
              <div className="experience-heading"><h3>{item.organization}</h3><p className="dates">{item.dates}</p></div>
              <p className="experience-role">{item.role}</p>
              <p>{item.description}</p>
            </li>)}
          </ol>
        </div>
      </section>

      <section id="quests" className="section quests" aria-labelledby="quests-title" data-quests>
        <div className="shell quest-pin" data-quest-pin>
          <div className="quest-heading">
            <div><p className="pixel eyebrow">Selected projects</p><h2 id="quests-title" className="stage-title">Quest Log</h2></div>
            <span className="pixel quest-scroll" aria-hidden>Scroll to explore <ArrowDown size={17} /></span>
          </div>
          <div className="quest-viewport" data-quest-viewport>
            <ol className="quest-track" data-quest-track>
              {quests.map((quest, index) => <li className="quest-card" key={quest.name}>
                <article>
                  {quest.image && <div className="quest-image">
                    <Image src={quest.image} alt={quest.alt} fill sizes="(max-width: 1023px) 90vw, 600px" />
                  </div>}
                  <div className="quest-copy">
                    <p className="pixel eyebrow">Quest {'ABCD'[index]}</p>
                    <h3>{quest.name}</h3>
                    <p className="quest-role">{quest.role}</p>
                    <dl>
                      <div><dt>Problem</dt><dd>{quest.problem}</dd></div>
                      <div><dt>My contribution</dt><dd>{quest.contribution}</dd></div>
                      <div><dt>Result</dt><dd>{quest.result}</dd></div>
                      <div><dt>Tools I used</dt><dd>{quest.tools.join(' · ')}</dd></div>
                      {quest.technology && <div><dt>Project technology</dt><dd>{quest.technology}</dd></div>}
                    </dl>
                    {quest.event && <p className="quest-event">{quest.event}</p>}
                    {quest.award && <p className="award"><Trophy size={16} aria-hidden />{quest.award}</p>}
                    <div className="actions">
                      {quest.links.map(link => <a className="button button-outline quest-link" key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={quest.name + ' — ' + link.label}>{link.label}<ArrowUpRight size={15} aria-hidden /></a>)}
                    </div>
                  </div>
                </article>
              </li>)}
            </ol>
          </div>
          <JourneyPath />
        </div>
      </section>

      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <div className="shell contact-layout">
          <div>
            <p className="pixel eyebrow"><Send size={17} aria-hidden /> Final stage</p>
            <h2 id="contact-title">Let’s work<br /> together.</h2>
            <SocialLinks />
            <JourneyPath greeting />
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
    <footer><div className="shell">© {new Date().getFullYear()} Kazel Tuazon. All rights reserved.</div></footer>
    <Journey />
  </>
}
