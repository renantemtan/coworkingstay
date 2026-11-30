import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getBrandConfig } from '@/lib/content-loader';

export const runtime = 'nodejs';
export const alt = 'CoWorkingStay — Your best workday starts here.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

function loadOgAsset(filename: string, mime: 'image/jpeg' | 'image/png'): string | null {
  try {
    const filePath = path.join(process.cwd(), 'public', 'og', filename);
    const buf = fs.readFileSync(filePath);
    return `data:${mime};base64,${buf.toString('base64')}`;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const brand = await getBrandConfig();
  const bgDataUri = loadOgAsset('home.jpg', 'image/jpeg');
  const logoDataUri = loadOgAsset('logo-home.png', 'image/png');

  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 68px',
          background: 'linear-gradient(135deg, #0C4A96 0%, #0158F5 60%, #03B1F7 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
          overflow: 'hidden',
        }}
      >
        {bgDataUri && (
          <img
            src={bgDataUri}
            alt=""
            width={1200}
            height={630}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '1200px',
              height: '630px',
              objectFit: 'cover',
            }}
          />
        )}

        {/* Directional dark-navy scrim keeps text razor-sharp while letting sunrise & water shine */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '1200px',
            height: '630px',
            background:
              'linear-gradient(105deg, rgba(8, 28, 60, 0.84) 0%, rgba(8, 28, 60, 0.60) 52%, rgba(8, 28, 60, 0.24) 100%)',
          }}
        />

        {/* Top bar */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            {logoDataUri && (
              <img
                src={logoDataUri}
                alt="CoWorkingStay logo"
                width={86}
                height={60}
                style={{
                  width: '86px',
                  height: '60px',
                  objectFit: 'contain',
                }}
              />
            )}
            <span
              style={{
                fontSize: '32px',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.35)',
              }}
            >
              {brand.identity.name}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              padding: '10px 22px',
              borderRadius: '999px',
              backgroundColor: 'rgba(8, 28, 60, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            Philippines • Coworking Hotels
          </div>
        </div>

        {/* Center hero copy */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '820px',
          }}
        >
          <div
            style={{
              fontSize: '70px',
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              display: 'flex',
              flexDirection: 'column',
              textShadow: '0 4px 18px rgba(0, 0, 0, 0.4)',
            }}
          >
            <span>Your best workday</span>
            <span style={{ color: '#03D2D8' }}>starts here.</span>
          </div>
          <div
            style={{
              fontSize: '27px',
              lineHeight: 1.38,
              color: 'rgba(255, 255, 255, 0.94)',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.45)',
            }}
          >
            {brand.identity.subTag}
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.30)',
            paddingTop: '22px',
            fontSize: '20px',
            color: 'rgba(255, 255, 255, 0.95)',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div style={{ display: 'flex', gap: '28px', fontWeight: 600 }}>
            <span>Work &apos;n Wave • Puerto Galera</span>
            <span>Work &apos;n Lake • Cavinti</span>
            <span>Work &apos;n Surf • La Union</span>
          </div>
          <span style={{ fontWeight: 700, color: '#FFFFFF' }}>coworkingstay.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
