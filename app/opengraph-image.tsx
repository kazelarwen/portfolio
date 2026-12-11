import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Kazel Tuazon — Portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), 'public', 'images', 'profile.png'))

  return new ImageResponse(
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', width: '100%', height: '100%', background: 'radial-gradient(ellipse at top, #352052, #0a0510 72%)', color: '#f3eef8' }}>
      {/* The image renderer consumes an embedded source. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={'data:image/png;base64,' + photo.toString('base64')} alt="" width={150} height={150} style={{ objectFit: 'cover', borderRadius: '50%', border: '2px solid #a855f7' }} />
      <div style={{ marginTop: 24, fontSize: 64, fontWeight: 700, color: '#e879f9' }}>Kazel Tuazon</div>
      <div style={{ marginTop: 12, fontSize: 27, color: '#c5b6d4' }}>Designing with purpose. Developing with precision.</div>
    </div>,
    size,
  )
}