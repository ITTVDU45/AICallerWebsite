import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0c0f14, #121722)'
        }}
      >
        <div
          style={{
            fontSize: 64,
            color: 'white',
            fontWeight: 700,
          }}
        >
          KI-Caller
        </div>
      </div>
    ),
    size
  );
}


