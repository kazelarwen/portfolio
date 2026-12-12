import Image from 'next/image'

const candySprites = {
  'candy-tree': [48, 64],
  'candy-cane': [32, 48],
  lollipop: [32, 48],
  gumdrops: [32, 24],
  cupcake: [32, 32],
  'wrapped-candy': [32, 20],
  'candy-crystal': [32, 32],
  'checkpoint-flag': [32, 48],
  'lavender-cloud': [48, 20],
} as const

type CandySprite = [name: keyof typeof candySprites, x: number, variant: string]

const clouds: CandySprite[] = [
  ['lavender-cloud', 19, 'cloud-near'],
  ['lavender-cloud', 50, 'cloud-high'],
  ['lavender-cloud', 76, 'cloud-far'],
]

const candyGrove: CandySprite[] = [
  ['candy-tree', 10, 'tree-west'],
  ['candy-cane', 19, 'grove-extra'],
  ['lollipop', 28, 'lollipop-west'],
  ['candy-tree', 42, 'grove-extra'],
  ['candy-cane', 54, 'cane-east'],
  ['lollipop', 66, 'grove-extra'],
  ['candy-tree', 79, 'tree-east'],
  ['lollipop', 91, 'grove-extra'],
  ['checkpoint-flag', 97, 'flag-east'],
]

const smallCandy: CandySprite[] = [
  ['gumdrops', 2.5, 'drops-west'],
  ['wrapped-candy', 17, 'detail-extra'],
  ['candy-crystal', 24, 'crystal-west'],
  ['cupcake', 34, 'detail-extra'],
  ['gumdrops', 46, 'drops-middle'],
  ['cupcake', 57, 'cupcake-east'],
  ['wrapped-candy', 68, 'candy-east'],
  ['candy-crystal', 74, 'crystal-east'],
  ['gumdrops', 87, 'detail-extra'],
  ['wrapped-candy', 94, 'detail-extra'],
]

function CandySprites({ sprites }: { sprites: CandySprite[] }) {
  return sprites.map(([name, x, variant]) => {
    const [width, height] = candySprites[name]
    return <Image
      key={x}
      className={'candy-prop candy-prop--' + name + ' ' + variant}
      src={'/sprites/candy/' + name + '.png'}
      alt=""
      width={width}
      height={height}
      style={{ '--candy-x': x + '%', '--candy-width': width + 'px' } as React.CSSProperties}
      unoptimized
    />
  })
}

export function JourneyPath({ greeting, dialogue, variant }: { greeting?: boolean; dialogue?: string; variant?: 'quest' }) {
  return <div className={variant === 'quest' ? 'journey-path quest-landscape' : 'journey-path'} aria-hidden="true" data-path data-greeting={greeting || undefined}>
    <div className="candy-scenery">
      <div className="candy-hills" />
      <div className="candy-clouds"><CandySprites sprites={clouds} /></div>
      <div className="candy-grove"><CandySprites sprites={candyGrove} /></div>
      <div className="candy-ground"><span /><span /><span /></div>
      <div className="sprite-position">
        <div className="sprite" />
        {dialogue && <span className="dialogue pixel">{dialogue}</span>}
      </div>
      <div className="candy-foreground"><CandySprites sprites={smallCandy} /></div>
      <span className="candy-sparkle sparkle-west" />
      <span className="candy-sparkle sparkle-middle" />
      <span className="candy-sparkle sparkle-east" />
    </div>
  </div>
}
