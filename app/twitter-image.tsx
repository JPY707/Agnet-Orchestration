import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'Go Light Run Deep'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 100,
            fontWeight: 600,
            letterSpacing: '-0.05em',
            color: 'black',
          }}
        >
          Go Light
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 60,
            fontWeight: 400,
            color: '#666',
            marginTop: 10,
            letterSpacing: '-0.02em',
          }}
        >
          Run Deep
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
