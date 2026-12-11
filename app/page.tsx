import { Download } from 'lucide-react'
import Image from 'next/image'
import { Contact } from '../components/contact'
import { Navbar } from '../components/navbar'
import { Projects } from '../components/projects'
import { Skills } from '../components/skills'

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only z-[60] focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:rounded focus:bg-page focus:p-3">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section id="about" tabIndex={-1} className="hero-backdrop flex min-h-svh flex-col items-center justify-center px-6 pt-40 pb-[120px] text-center">
          <div className="relative mb-8 size-[150px] overflow-hidden rounded-full shadow-[0_0_0_1px_rgb(168_85_247_/_0.4),0_0_60px_rgb(168_85_247_/_0.45)]">
            <Image src="/images/profile.png" alt="Kazel Tuazon" fill sizes="150px" preload className="object-cover" />
          </div>
          <h1 className="gradient-text mb-3.5 text-[34px] font-bold tracking-[-0.5px] min-[561px]:text-5xl min-[561px]:leading-[1.6]">Kazel Tuazon</h1>
          <p className="mb-8 text-[15px] text-secondary">Designing with purpose. Developing with precision.</p>
          <a href="/file/Tuazon%20Curriculum%20Vitae.pdf" download className="accent-button px-[26px] py-[13px] text-sm shadow-[0_8px_24px_rgb(168_85_247_/_0.35)]">
            Download CV <Download size={16} aria-hidden="true" />
          </a>
        </section>
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="px-6 pb-10 text-center">
        <div className="mx-auto mb-7 h-px max-w-[1100px] bg-(image:--accent-gradient) opacity-60" />
        <p className="text-[13px] text-muted">© {new Date().getFullYear()} Kazel Tuazon. All rights reserved.</p>
      </footer>
    </>
  )
}