import { PixelSparkle } from '@/components/pixel-sparkle'

const scenes = {
  Build: <span className="level-terminal pixel">
    <span className="terminal-bar" />
    <span className="terminal-code">{'>_'}<i /></span>
    <span className="terminal-symbol">{'{ }'}</span>
  </span>,
  Design: <span className="level-design">
    <span className="selection-outline"><i /><i /><i /><i /></span>
    <span className="design-swatches"><i /><i /><i /></span>
  </span>,
  Organize: <span className="level-organize">
    <span className="organize-stack"><i /><i /></span>
    <span className="organize-list"><i /><i /><i /></span>
  </span>,
}

export function LevelPreview({ title }: { title: keyof typeof scenes }) {
  return <div className="level-preview" aria-hidden="true">
    <div className="level-scene">
      {scenes[title]}
      <PixelSparkle className="level-sparkle" />
      <PixelSparkle className="level-sparkle level-sparkle-small" />
    </div>
  </div>
}
