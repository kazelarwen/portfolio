export function PixelSparkle({ className, ambient = false }: { className: string; ambient?: boolean }) {
  return <span className={'pixel-sparkle ' + className} data-ambient={ambient || undefined} aria-hidden="true" />
}
