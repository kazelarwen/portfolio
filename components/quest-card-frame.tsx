'use client'

import { useEffect, useRef, type FocusEvent, type PointerEvent, type ReactNode } from 'react'
import { PixelSparkle } from '@/components/pixel-sparkle'

const motionQuery = '(prefers-reduced-motion: no-preference)'
const edges = ['top', 'right', 'bottom', 'left'] as const

function nextEdge(edge: number) {
  return (edge + 1 + Math.floor(Math.random() * (edges.length - 1))) % edges.length
}

function playSparkle(sparkle: HTMLElement, edge: number, delay = 0) {
  for (const animation of sparkle.getAnimations()) animation.cancel()

  sparkle.dataset.questEdge = edges[edge]
  sparkle.style.setProperty('--quest-sparkle-along', (14 + Math.random() * 72) + '%')

  const timing = { duration: 320, delay }
  sparkle.animate(
    { backgroundPositionX: ['0px', 'calc(-4 * var(--quest-sparkle-size))'] },
    { ...timing, easing: 'steps(4, end)' },
  )
  sparkle.animate([{ opacity: 0.9 }, { opacity: 0.9, offset: 0.65 }, { opacity: 0 }], timing)
}

function focusCard(event: FocusEvent<HTMLLIElement>) {
  if (!(event.target instanceof HTMLElement) || !event.target.matches(':focus-visible')) return
  const card = event.currentTarget
  if (event.relatedTarget instanceof Node && card.contains(event.relatedTarget)) return
  if (card.hasAttribute('data-quest-hover') || !window.matchMedia(motionQuery).matches) return

  let edge = Math.floor(Math.random() * edges.length)
  card.querySelectorAll<HTMLElement>('.quest-sparkle').forEach((sparkle, index) => {
    playSparkle(sparkle, edge, index * 120)
    edge = nextEdge(edge)
  })
}

export function QuestCardFrame({ children }: { children: ReactNode }) {
  const timer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  function enterCard(event: PointerEvent<HTMLLIElement>) {
    if (event.pointerType === 'touch' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    event.currentTarget.dataset.questHover = ''

    const sparkles = event.currentTarget.querySelectorAll<HTMLElement>('.quest-sparkle')
    const motion = window.matchMedia(motionQuery)
    let edge = Math.floor(Math.random() * edges.length)
    let index = 0

    function sparkleNext() {
      if (!motion.matches) return
      playSparkle(sparkles[index], edge)
      index = (index + 1) % sparkles.length
      edge = nextEdge(edge)
      timer.current = window.setTimeout(sparkleNext, 180 + Math.random() * 100)
    }

    window.clearTimeout(timer.current)
    if (sparkles.length) sparkleNext()
  }

  function leaveCard(event: PointerEvent<HTMLLIElement>) {
    delete event.currentTarget.dataset.questHover
    window.clearTimeout(timer.current)
  }

  return <li className="quest-card" onPointerEnter={enterCard} onPointerLeave={leaveCard}
    onPointerCancel={leaveCard} onFocus={focusCard}>
    <article className="quest-card-inner">
      {children}
      <PixelSparkle className="quest-sparkle quest-sparkle-large" />
      <PixelSparkle className="quest-sparkle quest-sparkle-small" />
    </article>
  </li>
}
