import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getLocation } from '@/lib/content-loader';

export const runtime = 'nodejs';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

function resolveLocationKey(slug: string): string {
  if (slug.includes('lake')) return 'work-n-lake';
  if (slug.includes('surf')) return 'work-n-surf';
  if (slug.includes('wave')) return 'work-n-wave';
  return 'home';
}

function loadOgAsset(filename: string, mime: 'image/jpeg' | 'image/png'): string | null {
  try {
    const filePath = path.join(process.cwd(), 'public', 'og', filename);
    const buf = fs.readFileSync(filePath);
    return `data:${mime};base64,${buf.toString('base64')}`;
  } catch {
    return null;
  }
}

export default async function LocationOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = await getLocation(slug);

  const name = location?.name || 'CoWorkingStay';
  const tagline = location?.tagline || 'Your best workday starts here.';
  const address = location?.address || 'Philippines';
  const badgeLabel = location?.hideStatus
    ? 'Coworking Hotel'
    : location?.status || 'Coming Soon';

  const isLake = slug.includes('lake');
  const isSurf = slug.includes('surf');
  const accentColor = isLake ? '#03D2D8' : isSurf ? '#E8704F' : '#03B1F7';
  const assetKey = resolveLocationKey(slug);
  const bgDataUri = loadOgAsset(`${assetKey}.jpg`, 'image/jpeg');
  const logoDataUri = loadOgAsset(`logo-${assetKey}.png`, 'image/png');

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
          background: 'linear-gradient(135deg, #092E5E 0%, #0C4A96 55%, #0158F5 100%)',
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

        {/* Directional dark-navy scrim keeps text legible while showcasing the destination */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '1200px',
            height: '630px',
            background:
              'linear-gradient(105deg, rgba(8, 28, 60, 0.85) 0%, rgba(8, 28, 60, 0.58) 52%, rgba(8, 28, 60, 0.22) 100%)',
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
                alt={`${name} logo`}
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
                fontSize: '30px',
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.4)',
              }}
            >
              CoWorkingStay
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              padding: '10px 24px',
              borderRadius: '999px',
              backgroundColor: accentColor,
              color: '#FFFFFF',
              fontSize: '18px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
            }}
          >
            {badgeLabel}
          </div>
        </div>

        {/* Center copy */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '840px',
          }}
        >
          <div
            style={{
              fontSize: '76px',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              textShadow: '0 4px 18px rgba(0, 0, 0, 0.45)',
            }}
          >
            {name}
          </div>
          <div
            style={{
              fontSize: '36px',
              fontWeight: 600,
              color: accentColor,
              lineHeight: 1.3,
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.55)',
            }}
          >
            {tagline}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.30)',
            paddingTop: '22px',
            fontSize: '22px',
            color: 'rgba(255, 255, 255, 0.95)',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
          }}
        >
          <span>{address}</span>
          <span style={{ fontWeight: 700, color: '#FFFFFF' }}>coworkingstay.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
