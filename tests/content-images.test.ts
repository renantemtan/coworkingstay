import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { getAllLocations, getBrandConfig } from '@/lib/content-loader';

import { isLocationComingSoon } from '@/lib/location-status';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function assertPublicAssetExists(assetUrl: string, context: string) {
  expect(assetUrl.startsWith('/'), `${context}: expected leading slash in "${assetUrl}"`).toBe(true);
  const fullPath = path.join(PUBLIC_DIR, assetUrl);
  expect(fs.existsSync(fullPath), `${context}: missing file at ${fullPath}`).toBe(true);
  const stat = fs.statSync(fullPath);
  expect(stat.size, `${context}: empty file at ${fullPath}`).toBeGreaterThan(0);
}

describe('Site & Location Image Assets Integrity', () => {
  it('verifies hero and brand assets exist on disk', () => {
    assertPublicAssetExists('/photos/home/lake-blue-sky-and-islands-03-sunrise-v5.webp', 'Home hero background');
    assertPublicAssetExists('/logos/coworkingstay_logo.svg', 'Header/Footer brand logo');
    assertPublicAssetExists('/logos/cws_logo_black_lightborder.svg', 'Home hero logo');
    assertPublicAssetExists('/og/home.jpg', 'Home OpenGraph background');
    assertPublicAssetExists('/og/work-n-wave.jpg', 'Work n Wave OpenGraph background');
    assertPublicAssetExists('/og/work-n-lake.jpg', 'Work n Lake OpenGraph background');
    assertPublicAssetExists('/og/work-n-surf.jpg', 'Work n Surf OpenGraph background');
    assertPublicAssetExists('/og/logo-home.png', 'Home OpenGraph logo');
    assertPublicAssetExists('/og/logo-work-n-wave.png', 'Work n Wave OpenGraph logo');
    assertPublicAssetExists('/og/logo-work-n-lake.png', 'Work n Lake OpenGraph logo');
    assertPublicAssetExists('/og/logo-work-n-surf.png', 'Work n Surf OpenGraph logo');
  });

  it('verifies every location image, overview photo, lifestyle activity photo, room/coworking photo, and gallery photo exists', async () => {
    const locations = await getAllLocations();
    expect(locations.length).toBeGreaterThanOrEqual(3);

    for (const loc of locations) {
      assertPublicAssetExists(loc.image, `${loc.slug} hero image`);
      if (loc.logoUrl) {
        assertPublicAssetExists(loc.logoUrl, `${loc.slug} logoUrl`);
      }
      if (loc.overviewPhoto) {
        assertPublicAssetExists(loc.overviewPhoto.src, `${loc.slug} overviewPhoto`);
      }

      if (isLocationComingSoon(loc.status)) {
        expect(
          loc.activityPhotos ?? [],
          `${loc.slug} should not show lifestyle activityPhotos`
        ).toHaveLength(0);
        expect(loc.activitiesDisclaimer).toBeUndefined();
      } else {
        expect(
          (loc.activityPhotos ?? []).length,
          `${loc.slug} should have activityPhotos for The Lifestyle section`
        ).toBeGreaterThan(0);
      }

      for (const photo of loc.activityPhotos ?? []) {
        assertPublicAssetExists(photo.src, `${loc.slug} activityPhoto`);
        expect(photo.alt.trim().length).toBeGreaterThan(0);
      }

      for (const photo of loc.coworking?.photos ?? []) {
        assertPublicAssetExists(photo.src, `${loc.slug} coworking photo`);
      }

      for (const photo of loc.accommodation?.photos ?? []) {
        assertPublicAssetExists(photo.src, `${loc.slug} accommodation photo`);
      }

      for (const photo of loc.gallery ?? []) {
        assertPublicAssetExists(photo.src, `${loc.slug} gallery photo`);
      }
    }

    const wave = locations.find((l) => l.id === 'work-n-wave')!;
    expect(wave.image).toBe('/photos/work-n-wave/coast-clifftop-ocean-view-01.webp');
    expect(wave.overviewPhoto?.src).toBe('/photos/work-n-wave/property-entrance-01.webp');
    expect(fs.existsSync(path.join(PUBLIC_DIR, 'photos/work-n-wave/property-entrance.webp'))).toBe(false);
    expect(fs.readdirSync(path.join(PUBLIC_DIR, 'photos/work-n-wave'))).toHaveLength(47);

    const lake = locations.find((l) => l.id === 'work-n-lake')!;
    expect(lake.image).toBe('/photos/work-n-lake/lake-wooded-shoreline.webp');
    expect(lake.overviewPhoto?.src).toBe('/photos/work-n-lake/construction-cabin-among-trees.webp');
    expect(lake.overviewPhoto?.caption).toBe("Work 'n Lake site under development");
    expect(lake.gallery).toHaveLength(33);
    expect(fs.readdirSync(path.join(PUBLIC_DIR, 'photos/work-n-lake'))).toHaveLength(33);

    const surf = locations.find((l) => l.id === 'work-n-surf')!;
    expect(surf.image).toBe('/photos/work-n-surf/beach-sunset-over-sea.webp');
    expect(surf.overviewPhoto?.src).toBe('/photos/work-n-surf/garden-flower-at-coastal-sunset.webp');
    expect(surf.gallery).toHaveLength(10);
    expect(fs.readdirSync(path.join(PUBLIC_DIR, 'photos/work-n-surf'))).toHaveLength(10);
  });

  it('ensures LocationWorkPlay renders Lifestyle photos in a CSS grid instead of flex-1 aspect-square', () => {
    const componentSource = fs.readFileSync(
      path.resolve(process.cwd(), 'components/sections/location/location-work-play.tsx'),
      'utf8'
    );
    expect(componentSource).toContain('mx-auto grid gap-4');
    expect(componentSource).not.toContain('md:flex-1');
  });

  it('loads brand config pillars and personas without schema issues', async () => {
    const brand = await getBrandConfig();
    expect(brand.pillars.length).toBe(3);
    expect(brand.personas.length).toBeGreaterThan(0);
  });
});
