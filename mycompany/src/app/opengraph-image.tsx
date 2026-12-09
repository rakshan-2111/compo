import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Gravitax Innovations — Software built with quiet weight.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F5F3EE',
          color: '#111111',
          padding: '72px',
          fontFamily: 'serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '20px',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            fontFamily: 'sans-serif',
            color: '#55524C',
          }}
        >
          <span>Gravitax Innovations</span>
          <span style={{ color: '#B89B5E' }}>India</span>
        </div>

        <div style={{ fontSize: '84px', fontWeight: 300, lineHeight: 1.0 }}>
          Software built with quiet weight.
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid #DCD7CC',
            paddingTop: '24px',
            fontSize: '20px',
            fontFamily: 'sans-serif',
            color: '#55524C',
          }}
        >
          <span>Websites · Mobile Apps · Custom Software</span>
          <span>gravitaxinnovations.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
