import { ImageResponse } from 'next/og'

export const alt = 'Kazel Tuazon — Portfolio Quest'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', background: '#1e1033', color: '#ede9fe', padding: 65 }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', border: '4px solid #a78bfa', boxShadow: '13px 13px 0 #7c3aed', padding: 55 }}>
        <div style={{ color: '#c4b5fd', fontSize: 28 }}>PORTFOLIO QUEST</div>
        <div style={{ fontSize: 90, fontWeight: 700 }}>Kazel Tuazon</div>
        <div style={{ fontSize: 34, color: '#c4b5fd' }}>UI/UX Designer &amp; Front-end Developer</div>
      </div>
    </div>,
    size,
  )
}
