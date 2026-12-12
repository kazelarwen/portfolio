'use client'

import { useEffect, useRef } from 'react'

const links = [
  ['about', 'About'],
  ['levels', 'Levels'],
  ['experience', 'Experience'],
  ['quests', 'Quests'],
  ['contact', 'Contact'],
]

export function Navigation() {
  const details = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const menu = details.current
    if (!menu) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || !menu?.open) return
      menu.open = false
      menu.querySelector('summary')?.focus()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [])

  return <header className="site-header">
    <nav className="shell nav-inner" aria-label="Main navigation">
      <a className="wordmark pixel" href="#start">KAZEL<span aria-hidden>.</span></a>
      <ul className="desktop-menu">{links.map(([id, label]) => <li key={id}><a href={'#' + id}>{label}</a></li>)}</ul>
      <details className="mobile-menu" ref={details}>
        <summary>Menu</summary>
        <ul>{links.map(([id, label]) => <li key={id}><a href={'#' + id} onClick={() => { if (details.current) details.current.open = false }}>{label}</a></li>)}</ul>
      </details>
    </nav>
  </header>
}
