'use client'

import { useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Journey() {
  useGSAP(() => {
    const section = document.querySelector<HTMLElement>('[data-quests]')
    const pin = section?.querySelector<HTMLElement>('[data-quest-pin]')
    const viewport = section?.querySelector<HTMLElement>('[data-quest-viewport]')
    const track = section?.querySelector<HTMLElement>('[data-quest-track]')
    const media = gsap.matchMedia()

    media.add('(min-width: 1024px) and (min-height: 600px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      if (!section || !pin || !viewport || !track) return
      const header = document.querySelector<HTMLElement>('.site-header')
      const topOffset = () => (header?.offsetHeight ?? 0) + 16
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)
      const runway = () => Math.max(720, distance() * 1.5)
      const landscape = pin.querySelector<HTMLElement>('.quest-landscape')
      const counter = pin.querySelector('[data-quest-number]')
      const questCount = track.children.length
      const rail = gsap.context(() => {}, section)
      let trigger: ScrollTrigger | undefined
      let frame = 0
      let focusFrame = 0
      let mounted = true
      let previousProgress = 0
      let walkingTimer: ReturnType<typeof setTimeout> | undefined

      function syncScene(progress: number, walking: boolean) {
        section?.style.setProperty('--quest-progress', String(progress))
        if (counter) {
          const active = String(Math.min(questCount, 1 + Math.floor(progress * questCount))).padStart(2, '0')
          if (counter.textContent !== active) counter.textContent = active
        }
        if (landscape && walking && Math.abs(progress - previousProgress) > 0.0001) {
          landscape.dataset.walking = 'true'
          landscape.dataset.reverse = String(progress < previousProgress)
          clearTimeout(walkingTimer)
          walkingTimer = setTimeout(() => delete landscape.dataset.walking, 180)
        }
        previousProgress = progress
      }

      function stackQuests() {
        rail.revert()
        trigger = undefined
        section?.removeAttribute('data-horizontal')
        section?.style.removeProperty('--quest-progress')
        clearTimeout(walkingTimer)
        if (landscape) {
          delete landscape.dataset.walking
          delete landscape.dataset.reverse
        }
        previousProgress = 0
      }

      function measure() {
        if (!section || !pin || !track || !viewport) return
        section.dataset.horizontal = ''
        const pinTop = pin.getBoundingClientRect().top
        const contentBottom = viewport.getBoundingClientRect().bottom + parseFloat(getComputedStyle(pin).paddingBottom)
        const fits = distance() > 0 && contentBottom - pinTop + topOffset() + 12 <= window.innerHeight
        if (!fits) {
          stackQuests()
          return
        }

        if (!trigger) {
          try {
            rail.add(() => {
              const tween = gsap.to(track, {
                x: () => -distance(),
                ease: 'none',
                scrollTrigger: {
                  trigger: pin,
                  start: () => 'top top+=' + topOffset(),
                  end: () => '+=' + runway(),
                  pin: true,
                  pinSpacing: true,
                  scrub: true,
                  invalidateOnRefresh: true,
                  onUpdate: self => syncScene(self.progress, true),
                  onRefresh: self => syncScene(self.progress, false),
                },
              })
              trigger = tween.scrollTrigger
            })
          } catch {
            stackQuests()
            return
          }
        }

        if (trigger) ScrollTrigger.refresh()
        else stackQuests()
      }

      function scheduleMeasure() {
        if (!mounted || frame) return
        frame = requestAnimationFrame(() => {
          frame = 0
          measure()
        })
      }

      function showFocusedQuest(event: FocusEvent) {
        if (!trigger || !(event.target instanceof HTMLElement) || !viewport || !track) return
        const target = event.target
        const card = target.closest<HTMLElement>('.quest-card')
        if (!card) return
        const bounds = viewport.getBoundingClientRect()
        const focused = card.getBoundingClientRect()
        if (trigger.isActive && focused.left >= bounds.left + 4 && focused.right <= bounds.right - 4) return

        cancelAnimationFrame(focusFrame)
        focusFrame = requestAnimationFrame(() => {
          if (!trigger || document.activeElement !== target) return
          const left = card.getBoundingClientRect().left - track.getBoundingClientRect().left
          const progress = gsap.utils.clamp(0, 1, (left - 10) / distance())
          const scroll = gsap.utils.clamp(trigger.start + 1, trigger.end - 1, trigger.start + (trigger.end - trigger.start) * progress)
          window.scrollTo({ top: scroll, behavior: 'instant' })
          ScrollTrigger.update()
        })
      }

      window.addEventListener('resize', scheduleMeasure)
      track.addEventListener('focusin', showFocusedQuest)
      track.addEventListener('load', scheduleMeasure, true)
      track.addEventListener('error', scheduleMeasure, true)
      document.fonts.addEventListener('loadingdone', scheduleMeasure)
      void document.fonts.ready.then(scheduleMeasure)
      const observer = new ResizeObserver(scheduleMeasure)
      if (header) observer.observe(header)
      observer.observe(viewport)
      measure()

      return () => {
        mounted = false
        cancelAnimationFrame(focusFrame)
        cancelAnimationFrame(frame)
        observer.disconnect()
        window.removeEventListener('resize', scheduleMeasure)
        track.removeEventListener('focusin', showFocusedQuest)
        track.removeEventListener('load', scheduleMeasure, true)
        track.removeEventListener('error', scheduleMeasure, true)
        document.fonts.removeEventListener('loadingdone', scheduleMeasure)
        stackQuests()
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
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const paths = Array.from(document.querySelectorAll<HTMLElement>('[data-path]'))
    const header = document.querySelector<HTMLElement>('.site-header')
    let lastY = window.scrollY
    let frame = 0
    let stop: ReturnType<typeof setTimeout> | undefined

    function idle() {
      for (const path of paths) {
        if (!path.closest('[data-horizontal]')) delete path.dataset.walking
      }
    }

    function update() {
      frame = 0
      if (!preference.matches) return
      const y = window.scrollY
      const moving = y !== lastY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const headerHeight = header?.offsetHeight ?? 0
      for (const path of paths) {
        if (path.closest('[data-horizontal]')) continue
        const rect = path.getBoundingClientRect()
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          delete path.dataset.walking
          continue
        }
        const start = Math.max(0, y + rect.bottom - window.innerHeight)
        const end = Math.min(maxScroll, y + rect.top - headerHeight)
        const progress = gsap.utils.clamp(0, 1, (y - start) / Math.max(1, end - start))
        path.style.setProperty('--journey-progress', String(progress))
        if (path.querySelector('.dialogue')) path.dataset.departed = String(progress > 0.1)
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
        delete path.dataset.departed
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
    window.addEventListener('resize', onScroll)
    onScroll()
    preference.addEventListener('change', reset)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(stop)
      greetings.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      preference.removeEventListener('change', reset)
      idle()
    }
  }, [])

  return null
}
