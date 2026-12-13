'use client'

import { useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function addHeroIntro(media: gsap.MatchMedia) {
  media.add('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const hero = document.querySelector<HTMLElement>('#start')
    const content = hero?.querySelector<HTMLElement>('.shell')
    const path = hero?.querySelector<HTMLElement>('[data-hero-path]')
    if (!hero || !content || !path) return

    const scope = gsap.context(() => {}, hero)
    const walkDistance = 210
    const fadeStart = walkDistance + 140
    const fadeDistance = 35
    const minimumHold = 1000
    const bufferedDistance = () => fadeStart + fadeDistance + window.innerHeight * 2

    let timeline: gsap.core.Timeline | undefined
    let trigger: ScrollTrigger | undefined
    let walkingTimer: ReturnType<typeof setTimeout> | undefined
    let holdTimer: ReturnType<typeof setTimeout> | undefined
    let holdComplete = false
    let pinDistance = bufferedDistance()
    let previousDistance = 0
    let frame = 0
    let refreshFrame = 0

    function idle() {
      clearTimeout(walkingTimer)
      if (path) delete path.dataset.walking
    }

    function cancelHold() {
      clearTimeout(holdTimer)
      holdTimer = undefined
    }

    function scheduleRefresh() {
      if (refreshFrame) return
      refreshFrame = requestAnimationFrame(() => {
        refreshFrame = 0
        ScrollTrigger.refresh()
      })
    }

    function finishHold() {
      holdTimer = undefined
      if (!trigger?.isActive) return
      holdComplete = true
      const distance = trigger.scroll() - trigger.start
      // Keep the scroll the visitor already used, and remove the unused buffer.
      pinDistance = Math.max(fadeStart, distance) + fadeDistance
      ScrollTrigger.refresh()
    }

    function syncStage(self: ScrollTrigger, animate: boolean) {
      if (!hero || !path || !timeline) return
      const distance = Math.max(0, self.scroll() - self.start)
      if (distance < pinDistance) path.style.removeProperty('--hero-exit-progress')

      if (distance < walkDistance) {
        if (holdTimer !== undefined || holdComplete) {
          cancelHold()
          holdComplete = false
          pinDistance = bufferedDistance()
          scheduleRefresh()
        }
        const atStart = distance < 1
        hero.dataset.heroStage = atStart ? 'ready' : 'walk'
        timeline.progress(distance / walkDistance / 2)
        if (animate && !atStart && distance !== previousDistance) {
          path.dataset.walking = 'true'
          path.dataset.reverse = String(distance < previousDistance)
          clearTimeout(walkingTimer)
          walkingTimer = setTimeout(idle, 140)
        } else if (atStart) {
          idle()
          delete path.dataset.reverse
        }
      } else if (distance >= pinDistance) {
        cancelHold()
        if (hero.dataset.heroStage !== 'released') idle()
        hero.dataset.heroStage = 'released'
        timeline.progress(1)
      } else if (document.documentElement.hasAttribute('data-section-jump')) {
        idle()
        cancelHold()
        hero.dataset.heroStage = 'bypassing'
        timeline.progress(1)
      } else {
        idle()
        if (!holdComplete && holdTimer === undefined) holdTimer = setTimeout(finishHold, minimumHold)
        const fadeProgress = holdComplete
          ? gsap.utils.clamp(0, 1, (distance - (pinDistance - fadeDistance)) / fadeDistance)
          : 0
        hero.dataset.heroStage = fadeProgress > 0 ? 'transition' : 'dialogue'
        timeline.progress(0.5 + fadeProgress / 2)
      }
      previousDistance = distance
    }

    function cushionFastScroll(event: WheelEvent) {
      if (!trigger || holdComplete || event.ctrlKey || event.deltaY <= 0) return
      const distance = trigger.scroll() - trigger.start
      if (distance >= pinDistance) return
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      const expectedDistance = distance + event.deltaY * unit
      if (expectedDistance > pinDistance - 100) {
        pinDistance = expectedDistance + window.innerHeight
        ScrollTrigger.refresh()
      }
    }

    function release() {
      cancelHold()
      cancelAnimationFrame(refreshFrame)
      refreshFrame = 0
      scope.revert()
      timeline = undefined
      trigger = undefined
      idle()
      holdComplete = false
      pinDistance = bufferedDistance()
      previousDistance = 0
      if (hero) {
        delete hero.dataset.heroIntro
        delete hero.dataset.heroStage
      }
      if (path) {
        delete path.dataset.reverse
        path.style.removeProperty('--hero-exit-progress')
      }
    }

    function measure() {
      if (!hero || !content || !path) return
      const styles = getComputedStyle(hero)
      const heroHeight = content.getBoundingClientRect().height + parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom)
      const fits = heroHeight <= window.innerHeight
      if (fits && !trigger) {
        hero.dataset.heroIntro = ''
        scope.add(() => {
          timeline = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
            .fromTo(path, { '--journey-progress': 0 }, { '--journey-progress': 0.5, duration: 0.5 })
            .fromTo(path, { '--hero-dialogue-opacity': 1 }, { '--hero-dialogue-opacity': 0, duration: 0.5 })
          trigger = ScrollTrigger.create({
            id: 'hero-intro',
            trigger: hero,
            start: 'top top',
            end: () => '+=' + pinDistance,
            pin: true,
            pinSpacing: true,
            refreshPriority: 1,
            onUpdate: self => syncStage(self, true),
            onRefresh: self => syncStage(self, false),
          })
        })
        ScrollTrigger.sort()
        ScrollTrigger.refresh()
      } else if (!fits && trigger) {
        release()
        ScrollTrigger.refresh()
      }
    }

    function scheduleMeasure() {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        measure()
      })
    }

    const observer = new ResizeObserver(scheduleMeasure)
    observer.observe(content)
    window.addEventListener('resize', scheduleMeasure)
    window.addEventListener('wheel', cushionFastScroll, { passive: true })
    measure()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', scheduleMeasure)
      window.removeEventListener('wheel', cushionFastScroll)
      if (trigger) {
        release()
        ScrollTrigger.refresh()
      }
    }
  })
}

export function Journey() {
  useGSAP(() => {
    const section = document.querySelector<HTMLElement>('[data-quests]')
    const pin = section?.querySelector<HTMLElement>('[data-quest-pin]')
    const viewport = section?.querySelector<HTMLElement>('[data-quest-viewport]')
    const track = section?.querySelector<HTMLElement>('[data-quest-track]')
    const media = gsap.matchMedia()
    addHeroIntro(media)

    media.add('(min-width: 1024px) and (min-height: 600px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      if (!section || !pin || !viewport || !track) return
      const topInset = 16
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
        const fits = distance() > 0 && contentBottom - pinTop + topInset + 12 <= window.innerHeight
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
                  start: 'top top+=' + topInset,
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
    const heroPath = document.querySelector('[data-hero-path]')
    const hero = heroPath?.closest<HTMLElement>('#start')
    let lastY = window.scrollY
    let frame = 0
    let stop: ReturnType<typeof setTimeout> | undefined

    function idle() {
      for (const path of paths) {
        if (path === heroPath && hero?.dataset.heroStage !== 'released') continue
        if (!path.closest('[data-horizontal]')) delete path.dataset.walking
      }
    }

    function update() {
      frame = 0
      if (!preference.matches) return
      const y = window.scrollY
      const moving = y !== lastY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      for (const path of paths) {
        if (path === heroPath && hero?.dataset.heroStage !== 'released') continue
        if (path.closest('[data-horizontal]')) continue
        const rect = path.getBoundingClientRect()
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          delete path.dataset.walking
          continue
        }
        const start = Math.max(0, y + rect.bottom - window.innerHeight)
        const end = Math.min(maxScroll, y + rect.top)
        const property = path === heroPath ? '--hero-exit-progress' : '--journey-progress'
        const progress = path === heroPath && hero
          ? gsap.utils.clamp(0, 0.5, -hero.getBoundingClientRect().top / 560)
          : gsap.utils.clamp(0, 1, (y - start) / Math.max(1, end - start))
        const previous = Number(path.style.getPropertyValue(property))
        path.style.setProperty(property, String(progress))
        if (moving && (path !== heroPath || progress !== previous)) {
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
        path.style.removeProperty(path === heroPath ? '--hero-exit-progress' : '--journey-progress')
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
