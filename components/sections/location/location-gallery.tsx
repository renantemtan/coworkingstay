"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { LocationPhoto } from "@/types/content";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Images, X } from "lucide-react";

interface LocationGalleryProps {
    gallery?: LocationPhoto[];
    note?: string;
}

const DESKTOP_PREVIEW_COUNT = 6;
const CARD_SIZES = "(max-width: 639px) 82vw, (max-width: 1023px) 50vw, 33vw";
const LIGHTBOX_SIZES = "100vw";

export function LocationGallery({ gallery, note }: LocationGalleryProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [mobileSlide, setMobileSlide] = useState(0);
    const touchStartX = useRef<number | null>(null);
    const touchStartY = useRef<number | null>(null);

    const total = gallery?.length ?? 0;

    const openLightbox = useCallback((index: number) => {
        setActiveIndex(index);
    }, []);

    const closeLightbox = useCallback(() => {
        setActiveIndex(null);
    }, []);

    const showPrev = useCallback(() => {
        setActiveIndex((prev) => {
            if (prev === null || total === 0) return prev;
            return (prev - 1 + total) % total;
        });
    }, [total]);

    const showNext = useCallback(() => {
        setActiveIndex((prev) => {
            if (prev === null || total === 0) return prev;
            return (prev + 1) % total;
        });
    }, [total]);

    // Lock body scroll & enable keyboard navigation while lightbox is open
    useEffect(() => {
        if (activeIndex === null) return;

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") showPrev();
            if (e.key === "ArrowRight") showNext();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = originalOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [activeIndex, closeLightbox, showPrev, showNext]);

    if (!gallery || total === 0) return null;

    const desktopPreview = gallery.slice(0, DESKTOP_PREVIEW_COUNT);
    const hiddenDesktopCount = Math.max(0, total - DESKTOP_PREVIEW_COUNT);
    const activePhoto = activeIndex !== null ? gallery[activeIndex] : null;

    const handleMobileStripScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const el = e.currentTarget;
        const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 1;
        const gap = 12; // gap-3
        const idx = Math.round(el.scrollLeft / (cardWidth + gap));
        setMobileSlide(Math.max(0, Math.min(total - 1, idx)));
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
        touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null || touchStartY.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        const dy = e.changedTouches[0].clientY - touchStartY.current;
        touchStartX.current = null;
        touchStartY.current = null;

        // Only trigger swipe if horizontal movement dominates vertical movement
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) showNext();
            else showPrev();
        }
    };

    return (
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-16" id="gallery">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8 sm:mb-12"
                >
                    <h2 className="font-sora text-3xl sm:text-4xl font-bold mb-3" style={{ color: "#333F50" }}>
                        Gallery
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "#333F50", opacity: 0.65 }}>
                        A glimpse into your next sanctuary.
                    </p>
                </motion.div>

                {note && (
                    <p className="mb-5 text-left text-xs italic md:mb-6" style={{ color: "#333F50", opacity: 0.6 }}>
                        {note}
                    </p>
                )}

                {/* MOBILE: Compact horizontal swipeable strip (easy to scroll past vertically) */}
                <div className="sm:hidden">
                    <div
                        onScroll={handleMobileStripScroll}
                        className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                        {gallery.map((photo, index) => (
                            <button
                                key={photo.src}
                                type="button"
                                onClick={() => openLightbox(index)}
                                aria-label={`Open photo ${index + 1} of ${total}: ${photo.alt}`}
                                className="group relative w-[82vw] max-w-[360px] shrink-0 snap-center aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#03B1F7]"
                            >
                                <Image
                                    src={photo.src}
                                    alt={photo.alt}
                                    fill
                                    sizes={CARD_SIZES}
                                    className="object-cover transition-transform duration-500 group-active:scale-105"
                                />
                                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/55 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
                                    <Expand className="h-3 w-3" />
                                    {index + 1} / {total}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                        <span>Swipe photos · Tap any photo to view full screen</span>
                        <span className="font-medium text-[#333F50]">
                            {mobileSlide + 1} / {total}
                        </span>
                    </div>

                    <div className="mt-5 flex justify-center">
                        <button
                            type="button"
                            onClick={() => openLightbox(mobileSlide)}
                            className="inline-flex items-center gap-2 rounded-full border border-[#0C4A96]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#0C4A96] shadow-sm transition-colors hover:bg-[#EEF4FF]"
                        >
                            <Images className="h-4 w-4" />
                            View all {total} photos
                        </button>
                    </div>
                </div>

                {/* DESKTOP: Curated 6-photo preview grid + "View all X photos" lightbox */}
                <div className="hidden sm:block">
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                        {desktopPreview.map((photo, index) => {
                            const isLastWithMore = index === DESKTOP_PREVIEW_COUNT - 1 && hiddenDesktopCount > 0;
                            return (
                                <motion.button
                                    key={photo.src}
                                    type="button"
                                    onClick={() => openLightbox(index)}
                                    aria-label={`Open photo ${index + 1} of ${total}: ${photo.alt}`}
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                                    transition={{ delay: (index % 3) * 0.06, duration: 0.4 }}
                                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#03B1F7]"
                                >
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        fill
                                        sizes={CARD_SIZES}
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15" />

                                    {isLastWithMore ? (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/45 transition-colors duration-300 group-hover:bg-black/55">
                                            <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-[#0C4A96] shadow-md">
                                                <Images className="h-4 w-4" />
                                                +{hiddenDesktopCount} more photos
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/50 backdrop-blur-sm px-2.5 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                            <Expand className="h-3.5 w-3.5" />
                                            View
                                        </span>
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>

                    {total > 1 && (
                        <div className="mt-8 flex justify-center">
                            <button
                                type="button"
                                onClick={() => openLightbox(0)}
                                className="inline-flex items-center gap-2 rounded-full border border-[#0C4A96]/25 bg-white px-6 py-3 text-sm font-semibold text-[#0C4A96] shadow-sm transition-all hover:bg-[#EEF4FF] hover:border-[#0C4A96]/40"
                            >
                                <Images className="h-4 w-4" />
                                View all {total} photos
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* FULL-SCREEN SWIPEABLE LIGHTBOX */}
            {activePhoto && activeIndex !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Photo ${activeIndex + 1} of ${total}`}
                    className="fixed inset-0 z-[100] flex flex-col bg-black/95 text-white select-none"
                    onClick={closeLightbox}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    {/* Top bar */}
                    <div
                        className="flex items-center justify-between px-4 py-4 sm:px-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <span className="rounded-full bg-white/10 px-3.5 py-1 text-sm font-medium">
                            {activeIndex + 1} / {total}
                        </span>
                        <button
                            type="button"
                            onClick={closeLightbox}
                            aria-label="Close photo viewer"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Main photo viewport */}
                    <div className="relative flex flex-1 items-center justify-center px-4 sm:px-16 min-h-0">
                        {total > 1 && (
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    showPrev();
                                }}
                                aria-label="Previous photo"
                                className="absolute left-2 sm:left-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white border border-white/15 backdrop-blur-sm transition-colors hover:bg-white/20"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </button>
                        )}

                        <div
                            className="relative h-full w-full max-w-5xl max-h-[82vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                key={activePhoto.src}
                                src={activePhoto.src}
                                alt={activePhoto.alt}
                                fill
                                sizes={LIGHTBOX_SIZES}
                                priority
                                className="object-contain"
                            />
                        </div>

                        {total > 1 && (
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    showNext();
                                }}
                                aria-label="Next photo"
                                className="absolute right-2 sm:right-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white border border-white/15 backdrop-blur-sm transition-colors hover:bg-white/20"
                            >
                                <ChevronRight className="h-6 w-6" />
                            </button>
                        )}
                    </div>

                    {/* Fixed-height caption slot so Prev/Next arrows never shift vertically */}
                    <div
                        className="flex h-12 items-center justify-center px-4 sm:px-6 text-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {activePhoto.caption && (
                            <p className="text-xs sm:text-sm italic text-white/80">
                                {activePhoto.caption}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}
