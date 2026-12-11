'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('about')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).filter(element => element !== null)
    const update = () => {
      const threshold = Math.min(window.innerHeight * 0.35, 240)
      const current = targets.findLast(target => target.getBoundingClientRect().top <= threshold)
      setActive(current?.id ?? 'about')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 561px)')
    const closeAtDesktop = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', closeAtDesktop)
    return () => desktop.removeEventListener('change', closeAtDesktop)
  }, [])

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-purple/12 bg-page/65 px-5 py-3 backdrop-blur-[14px] min-[561px]:px-6 min-[561px]:py-[18px] min-[901px]:px-12 min-[901px]:py-5"
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <a href="#about" onClick={() => setOpen(false)} className="font-heading text-lg font-bold tracking-[0.5px] text-purple">Kazel</a>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="site-navigation"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen(!open)}
        className="grid size-11 place-items-center text-ink min-[561px]:hidden"
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav
        id="site-navigation"
        aria-label="Main navigation"
        className={(open ? 'flex ' : 'hidden ') + 'absolute inset-x-0 top-full flex-col gap-1 border-b border-border bg-page px-5 py-2 min-[561px]:static min-[561px]:flex min-[561px]:flex-row min-[561px]:gap-5 min-[561px]:border-0 min-[561px]:bg-transparent min-[561px]:p-0 min-[901px]:gap-9'}
      >
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={active === id ? 'location' : undefined}
            onClick={() => {
              setOpen(false)
              document.getElementById(id)?.focus({ preventScroll: true })
            }}
            className="relative flex min-h-11 items-center text-sm font-medium text-secondary hover:text-ink aria-[current=location]:after:absolute aria-[current=location]:after:inset-x-0 aria-[current=location]:after:-bottom-0.5 aria-[current=location]:after:h-0.5 aria-[current=location]:after:rounded-full aria-[current=location]:after:bg-(image:--accent-gradient) aria-[current=location]:font-semibold aria-[current=location]:text-ink min-[561px]:min-h-0 min-[561px]:pb-1.5"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}