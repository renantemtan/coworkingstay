"use client";

import type { LocationPhoto } from "@/types/content";
import Image from "next/image";
import { motion } from "framer-motion";

interface LocationGalleryProps {
    gallery?: LocationPhoto[];
    note?: string;
}

const GALLERY_SIZES = "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw";

export function LocationGallery({ gallery, note }: LocationGalleryProps) {
    if (!gallery || gallery.length === 0) return null;

    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white" id="gallery">
            <div className="max-w-7xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="font-sora text-3xl sm:text-4xl font-bold mb-4" style={{ color: "#333F50" }}>
                        Gallery
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "#333F50", opacity: 0.6 }}>
                        A glimpse into your next sanctuary.
                    </p>
                </motion.div>

                {note && (
                    <p className="mb-6 text-left text-xs italic md:mb-8" style={{ color: "#333F50", opacity: 0.6 }}>
                        {note}
                    </p>
                )}
                {/* Masonry: photos keep their natural proportions (portrait and landscape mix) */}
                <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 md:gap-6">
                    {gallery.map((photo, index) => {
                        const hasSize = Boolean(photo.width && photo.height);
                        return (
                            <motion.div
                                key={photo.src}
                                initial={{ opacity: 0, scale: 0.97 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                                transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
                                className={`group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl md:mb-6 ${hasSize ? "" : "aspect-[4/3]"}`}
                            >
                                {hasSize ? (
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        width={photo.width}
                                        height={photo.height}
                                        sizes={GALLERY_SIZES}
                                        className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
                                    />
                                ) : (
                                    <Image
                                        src={photo.src}
                                        alt={photo.alt}
                                        fill
                                        sizes={GALLERY_SIZES}
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
