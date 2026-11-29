'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Location } from '@/types/content';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { isLocationComingSoon, isLocationOperational } from '@/lib/location-status';

interface HeaderProps {
  locations: Location[];
  activeLocation?: Location;
}

const logoMap: Record<string, string> = {
  'work-n-wave': '/logos/worknwave_logo.svg',
  'work-n-lake': '/logos/worknlake_logo.svg',
  'work-n-surf': '/logos/worknsurf_logo.svg',
};

export function Header({ locations, activeLocation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const [isHoveredTop, setIsHoveredTop] = useState(false);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pathname = usePathname();

  const scrollToLocations = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('locations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToLocationsMobile = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById('locations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isHomeOrLocation = pathname === '/' || pathname.startsWith('/locations/');
  const showFromHover = !isHomeOrLocation || isVisible || isHoveredTop;

  // Hide "Book Now" on Contact page or locations whose status is coming soon
  const hideBookNow =
    pathname.startsWith('/contact') ||
    (activeLocation ? isLocationComingSoon(activeLocation.status) : false);

  const logoSrc = activeLocation ? (logoMap[activeLocation.id] || '/logos/coworkingstay_logo.svg') : '/logos/coworkingstay_logo.svg';
  const brandName = activeLocation ? activeLocation.name : 'CoWorkingStay';
  const brandTagline = activeLocation ? activeLocation.tagline : 'Your best workday starts here.';
  const logoLink = '/';

  const bookingSubject = activeLocation 
    ? `Booking Inquiry for ${activeLocation.name}`
    : 'Booking Inquiry';

  return (
    <>
      {/* Invisible hover zone at top of viewport */}
      <div
        className="fixed top-0 left-0 w-full h-5 z-[60]"
        onMouseEnter={() => {
          if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
          setIsHoveredTop(true);
        }}
      />
      <header
        className={`fixed top-0 z-50 w-full border-b border-border/40 bg-white shadow-sm transition-all duration-500 ease-in-out ${showFromHover
          ? 'translate-y-0 opacity-100'
          : '-translate-y-full opacity-0 pointer-events-none'
          }`}
        onMouseEnter={() => {
          if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
        }}
        onMouseLeave={() => {
          hideTimeoutRef.current = setTimeout(() => {
            setIsHoveredTop(false);
          }, 800);
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between gap-4 md:h-16">
            {/* Logo */}
            <Link href={logoLink} className="flex shrink-0 items-center gap-2">
              <img
                src={logoSrc}
                alt={brandName}
                width={273}
                height={191}
                decoding="async"
                className="h-10 w-auto"
              />
              <div className="hidden flex-col sm:flex">
                <span className="font-sora text-sm font-bold text-foreground">{brandName}</span>
                <span className="text-xs text-muted-foreground md:hidden lg:block">{brandTagline}</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-5 md:flex lg:gap-8">
              <Link href="/" className="text-sm font-medium transition-colors hover:text-primary">
                Home
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger id="header-locations-trigger" asChild>
                  <button
                    type="button"
                    className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary"
                  >
                    Locations
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  id="header-locations-menu"
                  aria-labelledby="header-locations-trigger"
                  align="end"
                  className="w-72 p-1.5"
                >
                  {locations.map((location) => {
                    const isComingSoon = isLocationComingSoon(location.status);
                    return (
                      <DropdownMenuItem key={location.id} asChild className="focus:bg-blue-50 focus:text-foreground">
                        <Link
                          href={`/locations/${location.slug}`}
                          className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2"
                        >
                          <span className="font-sora text-sm font-medium">{location.name}</span>
                          <span
                            className={`ml-3 shrink-0 inline-flex items-center justify-center rounded-full w-24 py-0.5 text-[10px] font-semibold tracking-wide ${isComingSoon
                              ? 'bg-gray-100 text-gray-400'
                              : 'bg-[#03B1F7] text-white'
                              }`}
                          >
                            {location.status}
                          </span>
                        </Link>
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/experience" className="text-sm font-medium transition-colors hover:text-primary">
                Experience
              </Link>
              <Link href="/faq" className="text-sm font-medium transition-colors hover:text-primary">
                FAQ
              </Link>
            </nav>

            {/* CTA & Mobile Menu */}
            <div className="flex items-center gap-4">
              {pathname === '/' ? (
                <Button
                  onClick={scrollToLocations}
                  className="hidden bg-primary hover:bg-blue-600 sm:inline-flex"
                >
                  Locations
                </Button>
              ) : !hideBookNow ? (
                <Button
                  asChild
                  className="hidden bg-primary hover:bg-blue-600 sm:inline-flex"
                >
                  <Link
                    href={`/contact?subject=${encodeURIComponent(bookingSubject)}`}
                    onClick={() => trackEvent('book_now_click', { location: activeLocation?.name || 'Global', source: 'header_desktop' })}
                  >
                    Book Now
                  </Link>
                </Button>
              ) : null}

              {/* Mobile Menu Button */}
              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center rounded-md p-2 text-foreground transition-colors hover:bg-muted md:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="border-t border-border/40 px-0 py-4 md:hidden">
              <div className="space-y-2">
                <Link
                  href="/"
                  className="block rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <div className="px-4 py-2">
                  <p className="mb-2 text-xs font-semibold text-muted-foreground">LOCATIONS</p>
                  <div className="space-y-1">
                    {locations.map((location) => (
                      <Link
                        key={location.id}
                        href={`/locations/${location.slug}`}
                        className="flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors hover:bg-blue-50"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <span>{location.name}</span>
                        <span
                          className={`ml-3 shrink-0 inline-flex items-center justify-center rounded-full w-24 py-0.5 text-[10px] font-semibold tracking-wide ${isLocationOperational(location.status)
                            ? 'bg-[#03B1F7] text-white'
                            : 'bg-gray-100 text-gray-400'
                            }`}
                        >
                          {location.status}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
                <Link
                  href="/experience"
                  className="block rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Experience
                </Link>
                <Link
                  href="/faq"
                  className="block rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  FAQ
                </Link>
                <div className="border-t border-border/40 px-4 pt-4">
                  {pathname === '/' ? (
                    <Button className="w-full bg-primary hover:bg-blue-600" onClick={scrollToLocationsMobile}>
                      Locations
                    </Button>
                  ) : !hideBookNow ? (
                    <Button
                      asChild
                      className="w-full bg-primary hover:bg-blue-600"
                      onClick={() => {
                        trackEvent('book_now_click', { location: activeLocation?.name || 'Global', source: 'header_mobile' });
                        setMobileMenuOpen(false);
                      }}
                    >
                      <Link href={`/contact?subject=${encodeURIComponent(bookingSubject)}`}>Book Now</Link>
                    </Button>
                  ) : null}
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
