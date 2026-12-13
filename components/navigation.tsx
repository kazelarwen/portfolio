'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger)

const links = [
  ['start', 'Home'],
  ['about', 'About Me'],
  ['levels', 'Levels'],
  ['experience', 'Experience'],
  ['quests', 'Quest Log'],
  ['contact', 'Contact'],
] as const

type SectionId = typeof links[number][0]

export function Navigation() {
  const [active, setActive] = useState<SectionId>('start')
  const rail = useRef<HTMLUListElement>(null)
  const details = useRef<HTMLDetailsElement>(null)
  const jump = useRef<gsap.core.Tween | null>(null)

  useEffect(() => {
    const menu = details.current
    const indicators = rail.current?.querySelectorAll<HTMLAnchorElement>('a')
    const lightSection = document.getElementById('levels')
    const sections = links.map(([id]) => [id, document.getElementById(id)] as const)
    let frame = 0

    function trackSection() {
      frame = 0
      const midpoint = window.innerHeight / 2
      let current: SectionId = 'start'

      for (const [id, section] of sections) {
        if (!section) continue
        // The hero's spacer still follows the document while the hero is pinned.
        const parent = section.parentElement
        const bounds = id === 'start' && parent?.classList.contains('pin-spacer') ? parent : section
        if (bounds.getBoundingClientRect().top <= midpoint) current = id
      }
      const lightBounds = lightSection?.getBoundingClientRect()
      indicators?.forEach(indicator => {
        const { top, height } = indicator.getBoundingClientRect()
        const center = top + height / 2
        indicator.toggleAttribute('data-on-light', Boolean(lightBounds && center >= lightBounds.top && center < lightBounds.bottom))
      })
      setActive(current)
    }

    function scheduleTracking() {
      if (!frame) frame = requestAnimationFrame(trackSection)
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || !menu?.open) return
      menu.open = false
      menu.querySelector('summary')?.focus()
    }

    function closeOnOutsidePress(event: PointerEvent) {
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false
    }

    window.addEventListener('scroll', scheduleTracking, { passive: true })
    window.addEventListener('resize', scheduleTracking)
    ScrollTrigger.addEventListener('refresh', scheduleTracking)
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsidePress)
    scheduleTracking()

    return () => {
      cancelAnimationFrame(frame)
      jump.current?.kill()
      window.removeEventListener('scroll', scheduleTracking)
      window.removeEventListener('resize', scheduleTracking)
      ScrollTrigger.removeEventListener('refresh', scheduleTracking)
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsidePress)
    }
  }, [])

  function navigate(event: MouseEvent<HTMLAnchorElement>, id: SectionId) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const section = document.getElementById(id)
    if (!section) return

    event.preventDefault()
    if (details.current) details.current.open = false
    jump.current?.kill()

    const hash = '#' + id
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)

    const root = document.documentElement
    const inset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
    const destination = id === 'start' ? 0 : window.scrollY + section.getBoundingClientRect().top - inset

    function clearJump() {
      delete root.dataset.sectionJump
      jump.current = null
    }

    function arrive() {
      clearJump()
      section?.focus({ preventScroll: true })
    }

    root.dataset.sectionJump = ''
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(window.scrollY - destination) < 1) {
      window.scrollTo({ top: destination, behavior: 'instant' })
      ScrollTrigger.update()
      arrive()
      return
    }

    jump.current = gsap.to(window, {
      scrollTo: { y: destination, autoKill: true },
      duration: 0.65,
      ease: 'power2.inOut',
      onComplete: arrive,
      onInterrupt: clearJump,
    })
  }

  return <nav className="checkpoint-nav" aria-label="Portfolio sections">
    <ul className="checkpoint-rail" ref={rail}>
      {links.map(([id, label]) => <li key={id}>
        <a className="checkpoint-link" href={'#' + id} aria-label={label} aria-current={active === id ? 'location' : undefined} onClick={event => navigate(event, id)}>
          <span className="checkpoint-line" aria-hidden="true" />
          <span className="checkpoint-label" aria-hidden="true">{label}</span>
        </a>
      </li>)}
    </ul>
    <details className="checkpoint-menu" ref={details}>
      <summary aria-label="Section navigation"><span aria-hidden="true" /></summary>
      <ul>
        {links.map(([id, label]) => <li key={id}>
          <a href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={event => navigate(event, id)}>{label}</a>
        </li>)}
      </ul>
    </details>
  </nav>
}
