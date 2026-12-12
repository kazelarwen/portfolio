'use client'

import Image, { type ImageProps } from 'next/image'
import { useEffect, useRef } from 'react'

type PixelPortraitProps = Pick<ImageProps, 'src' | 'alt' | 'sizes' | 'preload'> & {
  pixelSrc: string
  className?: string
}

type Point = { x: number; y: number }

type PixelGrid = {
  columns: number
  rows: number
  cellWidth: number
  cellHeight: number
  opacity: Float32Array
}

const pixelSize = 10
const brushRadius = 88
const brushFeather = 22
const revealDuration = 135
const fadeDuration = 580
const portraitAlignment = { x: 0.5, y: 0.44 }

export function PixelPortrait({ src, pixelSrc, alt, sizes, preload, className }: PixelPortraitProps) {
  const portraitRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const portrait = portraitRef.current
    const canvas = canvasRef.current
    if (!portrait || !canvas) return

    const paint = canvas.getContext('2d')
    const pixelImage = new window.Image()
    const pixels = document.createElement('canvas')
    const sample = pixels.getContext('2d')
    if (!paint || !sample) return

    const preference = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    let grid: PixelGrid | undefined
    let pointer: Point | undefined
    let frame = 0
    let lastTime = 0

    function prepare(width: number, height: number): PixelGrid | undefined {
      if (!pixelImage.naturalWidth || !pixelImage.naturalHeight || !canvas || !paint || !sample || !width || !height) return

      const columns = Math.ceil(width / pixelSize)
      const rows = Math.ceil(height / pixelSize)
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      paint.imageSmoothingEnabled = false

      const cover = Math.max(width / pixelImage.naturalWidth, height / pixelImage.naturalHeight)
      const cropWidth = width / cover
      const cropHeight = height / cover
      const cropX = (pixelImage.naturalWidth - cropWidth) * portraitAlignment.x
      const cropY = (pixelImage.naturalHeight - cropHeight) * portraitAlignment.y

      pixels.width = canvas.width
      pixels.height = canvas.height
      sample.imageSmoothingEnabled = false
      sample.drawImage(pixelImage, cropX, cropY, cropWidth, cropHeight, 0, 0, pixels.width, pixels.height)

      return { columns, rows, cellWidth: width / columns, cellHeight: height / rows, opacity: new Float32Array(columns * rows) }
    }

    function render(time: number) {
      frame = 0
      if (!canvas || !paint) return

      const bounds = canvas.getBoundingClientRect()
      grid ??= prepare(bounds.width, bounds.height)
      if (!grid) return

      const { columns, rows, cellWidth, cellHeight, opacity } = grid
      const point = pointer && { x: pointer.x - bounds.left, y: pointer.y - bounds.top }
      const delta = Math.max(0, time - lastTime)
      lastTime = time
      let changing = false
      paint.clearRect(0, 0, canvas.width, canvas.height)

      for (let row = 0; row < rows; row++) {
        const y = Math.round(row * canvas.height / rows)
        const bottom = Math.round((row + 1) * canvas.height / rows)
        for (let column = 0; column < columns; column++) {
          let target = 0
          if (point) {
            const distance = Math.hypot((column + 0.5) * cellWidth - point.x, (row + 0.5) * cellHeight - point.y)
            const edge = ((column * 17 + row * 23 + column * row * 3) % 15) - 7
            target = Math.min(1, Math.max(0, (brushRadius + edge - distance) / brushFeather))
          }

          const index = row * columns + column
          const previous = opacity[index]
          const next = target > previous
            ? Math.min(target, previous + delta / revealDuration)
            : Math.max(target, previous - delta / fadeDuration)
          opacity[index] = next
          if (Math.abs(next - target) > 0.0001) changing = true
          if (next <= 0) continue

          const x = Math.round(column * canvas.width / columns)
          const right = Math.round((column + 1) * canvas.width / columns)
          paint.globalAlpha = next
          const width = right - x
          const height = bottom - y
          paint.drawImage(pixels, x, y, width, height, x, y, width, height)
        }
      }

      paint.globalAlpha = 1
      if (changing) frame = requestAnimationFrame(render)
    }

    function schedule() {
      if (frame) return
      lastTime = performance.now()
      frame = requestAnimationFrame(render)
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || !preference.matches) return
      if (!pixelImage.src) pixelImage.src = pixelSrc
      pointer = { x: event.clientX, y: event.clientY }
      schedule()
    }

    function leave() {
      if (!pointer) return
      pointer = undefined
      schedule()
    }

    function clear() {
      cancelAnimationFrame(frame)
      frame = 0
      grid = undefined
      if (canvas && paint) paint.clearRect(0, 0, canvas.width, canvas.height)
    }

    function refresh() {
      clear()
      if (pointer) schedule()
    }

    function resetPreference() {
      pointer = undefined
      clear()
    }

    function alignToScroll() {
      if (pointer) schedule()
    }

    const observer = new ResizeObserver(refresh)
    observer.observe(portrait)
    pixelImage.addEventListener('load', refresh)
    portrait.addEventListener('pointerenter', move)
    portrait.addEventListener('pointermove', move, { passive: true })
    portrait.addEventListener('pointerleave', leave)
    portrait.addEventListener('pointercancel', leave)
    window.addEventListener('scroll', alignToScroll, { passive: true })
    window.addEventListener('resize', refresh)
    preference.addEventListener('change', resetPreference)

    return () => {
      clear()
      observer.disconnect()
      pixelImage.removeEventListener('load', refresh)
      portrait.removeEventListener('pointerenter', move)
      portrait.removeEventListener('pointermove', move)
      portrait.removeEventListener('pointerleave', leave)
      portrait.removeEventListener('pointercancel', leave)
      window.removeEventListener('scroll', alignToScroll)
      window.removeEventListener('resize', refresh)
      preference.removeEventListener('change', resetPreference)
    }
  }, [pixelSrc])

  return (
    <figure ref={portraitRef} className={className}>
      <Image src={src} alt={alt} fill preload={preload} sizes={sizes}
        style={{ objectFit: 'cover', objectPosition: portraitAlignment.x * 100 + '% ' + portraitAlignment.y * 100 + '%' }} />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
    </figure>
  )
}
