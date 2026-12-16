import { PixelPortrait } from '@/components/PixelPortrait'
import { ArrowDown, ArrowDownToLine, ArrowUpRight, Send } from 'lucide-react'
import { experience, levels, socials } from '@/data/portfolio'
import { Navigation } from '@/components/navigation'
import { Journey } from '@/components/journey'
import { HeroClouds, JourneyPath } from '@/components/candy-landscape'
import { QuestLog } from '@/components/quest-log'
import { ContactForm } from '@/components/contact-form'
import { LevelPreview } from '@/components/level-preview'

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
      <section className="hero" id="start" aria-labelledby="hero-title" tabIndex={-1}>
        <HeroClouds />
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
            <PixelPortrait className="portrait" src="/images/profile.png" pixelSrc="/images/profile-pixel.png" alt="Kazel Tuazon" preload />
          </div>
          <JourneyPath variant="hero" openingDialogue="Ready? I'll walk with you." dialogue="hover over my photo." />
        </div>
      </section>

      <section id="about" className="section about" aria-labelledby="about-title" tabIndex={-1}>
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

      <section id="levels" className="section levels" aria-labelledby="levels-title" tabIndex={-1}>
        <div className="shell">
          <p className="pixel eyebrow">Skills &amp; tools</p>
          <h2 id="levels-title" className="stage-title">Three levels</h2>
          <ol className="level-list">
            {levels.map(({ title, description, groups }, index) => {
              return <li className={`level level-${title.toLowerCase()}-card`} key={title} data-reveal>
                <div className="level-heading">
                  <p className="pixel level-number">LEVEL 0{index + 1}</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <LevelPreview title={title} />
                </div>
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

      <section id="experience" className="section experience" aria-labelledby="experience-title" tabIndex={-1}>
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

      <QuestLog />

      <section id="contact" className="section contact" aria-labelledby="contact-title" tabIndex={-1}>
        <div className="shell contact-layout">
          <div>
            <p className="pixel eyebrow"><Send size={17} aria-hidden /> Final stage</p>
            <h2 id="contact-title">Let’s work<br /> together.</h2>
            <SocialLinks />
            <JourneyPath greeting dialogue="hire me!" />
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
    <footer><div className="shell">© {new Date().getFullYear()} Kazel Tuazon. All rights reserved.</div></footer>
    <Journey />
  </>
}
