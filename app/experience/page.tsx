import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { getBrandConfig, getAllLocations } from '@/lib/content-loader';
import { Button } from '@/components/ui/button';
import { PillarsSection } from '@/components/sections/pillars';
import { TargetAudience } from '@/components/sections/target-audience';

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrandConfig();
  const title = `The ${brand.identity.name} Experience — ${brand.pillars.map(p => p.title).join(', ')}`;
  const description = brand.identity.mission;
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${brand.identity.name}`,
      description,
      url: '/experience',
      type: 'website',
      images: ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${brand.identity.name}`,
      description,
      images: ['/opengraph-image'],
    },
    alternates: {
      canonical: '/experience',
    },
  };
}



export default async function ExperiencePage() {
  const brand = await getBrandConfig();
  const locations = await getAllLocations();

  const orderedIds = ['work-n-wave', 'work-n-lake', 'work-n-surf'];
  const showcaseLocations = orderedIds
    .map((id) => locations.find((loc) => loc.id === id))
    .filter(
      (loc): loc is NonNullable<typeof loc> =>
        Boolean(loc && loc.image && loc.overviewPhoto?.src)
    );

  return (
    <div className="min-h-screen bg-white">
      <Header locations={locations} />
      <main>
        {/* Hero */}
        <section className="border-b border-border/40 px-4 pt-20 pb-12 sm:px-6 sm:pt-28 sm:pb-16 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="font-sora text-4xl font-bold text-foreground sm:text-5xl">
              Our Mission
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              {brand.identity.mission}
            </p>
          </div>
        </section>

        {/* The Experience Section (Pillars & UVP) */}
        <PillarsSection
          pillars={brand.pillars}
          uvp={brand.identity.uniqueValueProposition}
          mission=""
        />

        {/* Destination Photo Sections (Work 'n Wave, Work 'n Lake, Work 'n Surf) */}
        <section
          aria-label="Destination Showcase"
          className="bg-white px-6 py-16 sm:py-20 lg:px-8 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:gap-14 lg:grid-cols-3 lg:gap-10 xl:gap-12">
            {showcaseLocations.map((loc) => {
              const heroAlt =
                loc.gallery?.find((photo) => photo.src === loc.image)?.alt ||
                `${loc.name} destination view`;
              const overviewPhoto = loc.overviewPhoto!;

              return (
                <div
                  key={loc.id}
                  className="mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none"
                >
                  <div className="relative pr-[12%] pb-[14%]">
                    {/* Bigger Picture: Location Hero Image */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-black/5">
                      <Image
                        src={loc.image}
                        alt={heroAlt}
                        fill
                        sizes="(max-width: 1023px) 88vw, 28vw"
                        className="object-cover"
                      />
                    </div>

                    {/* Smaller Overlapping Picture: Location "At a Glance" Image */}
                    <div className="absolute right-0 bottom-0 z-10 aspect-[4/3] w-[54%] overflow-hidden rounded-xl shadow-2xl ring-4 ring-white sm:rounded-2xl sm:ring-[6px]">
                      <Image
                        src={overviewPhoto.src}
                        alt={overviewPhoto.alt}
                        fill
                        sizes="(max-width: 1023px) 52vw, 18vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Built For People Like You Section */}
        <TargetAudience personas={brand.personas} />

        {/* CTA */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-sora text-2xl font-bold text-foreground sm:text-3xl">
              Ready to Experience It Yourself?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Choose a location and start your journey with CoWorkingStay.
            </p>
            <Button asChild size="lg" className="mt-8 bg-primary hover:bg-blue-600">
              <Link href="/#locations">Explore Locations</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer locations={locations} />
    </div>
  );
}
