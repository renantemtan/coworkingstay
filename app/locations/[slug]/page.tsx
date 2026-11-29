import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { getLocation, getAllLocations } from '@/lib/content-loader';
import { LocalBusinessSchema } from '@/components/seo/structured-data';

// Modular Location Components
import { LocationHero } from '@/components/sections/location/location-hero';
import { LocationOverview } from '@/components/sections/location/location-overview';
import { LocationCoworking } from '@/components/sections/location/location-coworking';
import { LocationAccommodation } from '@/components/sections/location/location-accommodation';
import { LocationWorkPlay } from '@/components/sections/location/location-work-play';
import { LocationTargetMarket } from '@/components/sections/location/location-target-market';
import { LocationLoyalty } from '@/components/sections/location/location-loyalty';
import { LocationGallery } from '@/components/sections/location/location-gallery';
import { LocationGettingHere } from '@/components/sections/location/location-getting-here';
import { LocationPoliciesSection } from '@/components/sections/location/location-policies';
import { LocationContactSection } from '@/components/sections/location/location-contact';
import { getBrandConfig } from '@/lib/content-loader';
import { isLocationComingSoon } from '@/lib/location-status';

interface LocationPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function getDestinationLabel(address?: string, fallbackName?: string): string {
  if (!address) return (fallbackName || '').replace(/^Work 'n\s+/i, '');
  const parts = address
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part.toLowerCase() !== 'philippines');
  if (parts.length >= 2 && parts[0].toLowerCase().includes('white beach')) {
    return parts.slice(1).join(', ');
  }
  return parts.join(', ');
}

function buildLocationMetaDescription(tagline: string, description?: string): string {
  const firstSentence = (description || '').split(/(?<=[.!?])\s+/)[0]?.trim() || '';
  const combined = [tagline.trim(), firstSentence].filter(Boolean).join(' ');
  return `${combined} Coworking hotel with focus zones, high-speed Wi-Fi, and power backup.`.slice(0, 160).trim();
}

export async function generateMetadata(props: LocationPageProps): Promise<Metadata> {
  const params = await props.params;
  const location = await getLocation(params.slug);

  if (!location) {
    return {
      title: 'Location not found',
    };
  }

  const destination = getDestinationLabel(location.address, location.name);
  const metaDescription = buildLocationMetaDescription(location.tagline, location.description);

  const ogImageUrl = `/locations/${location.slug}/opengraph-image`;

  return {
    title: `${location.name} — Coworking Hotel in ${destination}`,
    description: metaDescription,
    openGraph: {
      title: `${location.name} (${destination}) | CoWorkingStay`,
      description: metaDescription,
      url: `/locations/${location.slug}`,
      type: 'website',
      images: [ogImageUrl],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${location.name} (${destination}) | CoWorkingStay`,
      description: metaDescription,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: `/locations/${location.slug}`,
    },
  };
}

export async function generateStaticParams() {
  const locations = await getAllLocations();
  return locations.map((location) => ({
    slug: location.slug,
  }));
}

export default async function LocationPage(props: LocationPageProps) {
  const params = await props.params;
  const location = await getLocation(params.slug);
  const allLocations = await getAllLocations();
  const brand = await getBrandConfig();

  if (!location) {
    notFound();
  }

  const isComingSoon = isLocationComingSoon(location.status);

  return (
    <div className="min-h-screen bg-white">
      <LocalBusinessSchema
        name={location.name}
        description={location.description || ''}
        slug={location.slug}
        status={location.status}
        address={location.address}
        image={location.image}
        email={location.contact?.email}
        telephone={location.contact?.number}
      />
      <Header locations={allLocations} activeLocation={location} />
      <main>
        <LocationHero
          name={location.name}
          tagline={location.tagline}
          image={location.image}
          logoUrl={location.logoUrl}
          status={location.status}
          hideStatus={location.hideStatus}
          statusColor={isComingSoon ? '#333F50' : '#03B1F7'}
          cta={location.cta}
        />

        {/* Only show Overview if there's an actual description or highlights set in the CMS */}
        {(location.description || (location.overviewHighlights && location.overviewHighlights.length > 0)) && (
          <LocationOverview
            title={isComingSoon ? "The Vision" : undefined}
            hideBadge={isComingSoon}
            description={location.description}
            highlights={location.overviewHighlights}
            amenities={location.amenities}
            address={location.address}
            coworkingDescription={location.coworking?.description}
            coworkingZones={location.coworking?.zones}
            accommodationDescription={location.accommodation?.description}
            accommodationBeds={location.accommodation?.beds}
            activitiesDescription={location.activitiesDescription}
            pillars={brand.pillars}
            photo={location.overviewPhoto}
          />
        )}

        {!isComingSoon && <LocationCoworking coworking={location.coworking} targetActivities={location.targetActivities} />}
        {!isComingSoon && (
          <LocationAccommodation
            accommodation={location.accommodation}
            locationName={location.name}
            locationSlug={location.slug}
          />
        )}
        <LocationWorkPlay
          activitiesDescription={location.activitiesDescription}
          activitiesDisclaimer={location.activitiesDisclaimer}
          activities={location.activities}
          photos={location.activityPhotos}
          locationName={location.name}
        />
        {!isComingSoon && (
          <LocationTargetMarket
            personas={brand.personas}
          />
        )}
        {!isComingSoon && <LocationLoyalty />}
        <LocationGallery gallery={location.gallery} note={location.galleryNote} />
        {!isComingSoon && <LocationGettingHere gettingHere={location.gettingHere} />}
        {!isComingSoon && <LocationPoliciesSection locationPolicies={location.locationPolicies} />}
        <LocationContactSection contact={location.contact} locationName={location.name} isComingSoon={isComingSoon} />

      </main>
      <Footer locations={allLocations} />
    </div>
  );
}
