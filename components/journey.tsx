'use client'

import { useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function JourneyPath({ greeting, dialogue }: { greeting?: boolean; dialogue?: string }) {
  return <div className="journey-path" aria-hidden="true" data-path data-greeting={greeting || undefined}>
    <div className="sprite-position"><div className="sprite" /></div>
    {dialogue && <span className="dialogue pixel">{dialogue}</span>}
    <div className="path-ground"><i /><i /><i /><i /></div>
  </div>
}

export function Journey() {
  useGSAP(() => {
    const section = document.querySelector<HTMLElement>('[data-quests]')
    const pin = section?.querySelector<HTMLElement>('[data-quest-pin]')
    const viewport = section?.querySelector<HTMLElement>('[data-quest-viewport]')
    const track = section?.querySelector<HTMLElement>('[data-quest-track]')
    const media = gsap.matchMedia()

    media.add('(min-width: 1024px) and (min-height: 770px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      if (!section || !pin || !viewport || !track) return
      const header = document.querySelector<HTMLElement>('.site-header')
      const topOffset = () => (header?.offsetHeight ?? 0) + 16
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)
      const context = gsap.context(() => {}, section)
      let active = false
      let trigger: ScrollTrigger | undefined
      let frame = 0
      let focusFrame = 0

      function measure() {
        if (!section || !pin || !track) return
        section.dataset.horizontal = 'true'
        const fits = distance() > 0 && pin.offsetHeight + topOffset() + 12 <= window.innerHeight
        if (fits && !active) {
          active = true
          context.add(() => {
            const tween = gsap.to(track, {
              x: () => -distance(),
              ease: 'none',
              scrollTrigger: {
                trigger: pin,
                start: () => 'top top+=' + topOffset(),
                end: () => '+=' + distance(),
                pin: true,
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: ({ progress }) => section.style.setProperty('--journey-progress', String(progress)),
              },
            })
            trigger = tween.scrollTrigger
          })
        } else if (!fits && active) {
          context.revert()
          trigger = undefined
          active = false
        }
        if (!fits) {
          delete section.dataset.horizontal
          section.style.removeProperty('--journey-progress')
        }
        if (trigger) ScrollTrigger.refresh()
      }

      function scheduleMeasure() {
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(measure)
      }

      function showFocusedQuest(event: FocusEvent) {
        if (!trigger || !(event.target instanceof HTMLElement) || !viewport || !track) return
        const target = event.target
        const card = target.closest<HTMLElement>('.quest-card')
        if (!card) return
        const bounds = viewport.getBoundingClientRect()
        const focused = event.target.getBoundingClientRect()
        if (focused.left >= bounds.left && focused.right <= bounds.right && trigger.isActive) return
        cancelAnimationFrame(focusFrame)
        focusFrame = requestAnimationFrame(() => {
          if (!trigger || document.activeElement !== target) return
          const left = card.getBoundingClientRect().left - track.getBoundingClientRect().left
          const progress = gsap.utils.clamp(0, 1, left / distance())
          const scroll = gsap.utils.clamp(trigger.start + 1, trigger.end - 1, trigger.start + (trigger.end - trigger.start) * progress)
          window.scrollTo({ top: scroll, behavior: 'instant' })
          ScrollTrigger.update()
        })
      }

      window.addEventListener('resize', scheduleMeasure)
      track.addEventListener('focusin', showFocusedQuest)
      let mounted = true
      void document.fonts.ready.then(() => { if (mounted) scheduleMeasure() })
      const observer = new ResizeObserver(scheduleMeasure)
      for (const card of track.children) observer.observe(card)
      measure()

      return () => {
        mounted = false
        cancelAnimationFrame(focusFrame)
        cancelAnimationFrame(frame)
        observer.disconnect()
        window.removeEventListener('resize', scheduleMeasure)
        track.removeEventListener('focusin', showFocusedQuest)
        context.revert()
        delete section.dataset.horizontal
        section.style.removeProperty('--journey-progress')
      }
    })

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return
          gsap.fromTo(target, { y: 14, opacity: 0.85 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' })
          observer.unobserve(target)
        })
      }, { threshold: 0.15 })
      const elements = document.querySelectorAll('[data-reveal]')
      elements.forEach(element => observer.observe(element))
      return () => {
        observer.disconnect()
        gsap.killTweensOf(elements)
        gsap.set(elements, { clearProps: 'transform,opacity' })
      }
    })

    return () => media.revert()
  }, [])

  useEffect(() => {
    const preference = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)')
    const paths = Array.from(document.querySelectorAll<HTMLElement>('[data-path]'))
    let lastY = window.scrollY
    let frame = 0
    let stop: ReturnType<typeof setTimeout> | undefined

    function idle() {
      for (const path of paths) delete path.dataset.walking
    }

    function update() {
      frame = 0
      if (!preference.matches) return
      const y = window.scrollY
      const moving = y !== lastY
      for (const path of paths) {
        const rect = path.getBoundingClientRect()
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          delete path.dataset.walking
          continue
        }
        if (!path.closest('[data-horizontal]')) {
          const progress = path.closest('#start')
            ? gsap.utils.clamp(0, 1, y / window.innerHeight)
            : path.hasAttribute('data-greeting')
            ? gsap.utils.clamp(0, 1, (window.innerHeight * 0.8 - rect.top) / window.innerHeight)
            : gsap.utils.clamp(0, 1, (window.innerHeight - rect.top) / window.innerHeight)
          path.style.setProperty('--journey-progress', String(progress))
        } else {
          path.style.removeProperty('--journey-progress')
        }
        if (path.closest('#start')) path.dataset.departed = String(y > 35)
        if (moving) {
          path.dataset.walking = 'true'
          path.dataset.reverse = String(y < lastY)
        }
      }
      lastY = y
      if (moving) {
        clearTimeout(stop)
        stop = setTimeout(idle, 140)
      }
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    function reset() {
      idle()
      for (const path of paths) {
        path.style.removeProperty('--journey-progress')
        delete path.dataset.reverse
      }
      onScroll()
    }

    const greetings = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting && target instanceof HTMLElement) {
          target.dataset.arrived = 'true'
          greetings.unobserve(target)
        }
      }
    }, { threshold: 0.65 })
    paths.filter(path => path.hasAttribute('data-greeting')).forEach(path => greetings.observe(path))
    window.addEventListener('scroll', onScroll, { passive: true })
    preference.addEventListener('change', reset)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(stop)
      greetings.disconnect()
      window.removeEventListener('scroll', onScroll)
      preference.removeEventListener('change', reset)
      idle()
    }
  }, [])

  return null
}
