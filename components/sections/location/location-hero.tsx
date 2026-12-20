"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, ChevronDown, Handshake } from "lucide-react";
import Link from "next/link";
import { WaitlistModal } from "@/components/ui/waitlist-modal";
import { trackEvent } from "@/lib/analytics";

interface LocationHeroProps {
    name: string;
    tagline: string;
    image: string;
    logoUrl?: string;
    status: string;
    hideStatus?: boolean;
    statusColor?: string;
    cta: string;
}

export function LocationHero({ name, tagline, image, logoUrl, status, hideStatus, cta }: LocationHeroProps) {
    const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
    const isWaitlist = cta.toLowerCase().includes("waitlist");

    const scrollToOverview = () => {
        trackEvent("explore_location_click", { location: name, source: "location_hero" });
        const el = document.getElementById("overview");
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    const handleWaitlistClick = () => {
        trackEvent("waitlist_modal_open", { location: name, source: "location_hero" });
        setIsWaitlistOpen(true);
    };

    return (
        <section className="relative flex min-h-[88vh] supports-[min-height:88svh]:min-h-[88svh] items-center justify-center overflow-hidden py-16 pb-24 sm:py-20">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={image}
                    alt={`${name} — CoWorkingStay`}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />
            </div>
            {/* Navy-tinted gradient overlay — matches Home page */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0C4A96]/50 via-[#0C4A96]/35 to-[#0C4A96]/55" />

            {/* Content box — mirrors Home Hero glass card */}
            <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative rounded-3xl border border-white/50 bg-black/30 backdrop-blur-sm px-8 py-12 sm:px-12 sm:py-16 text-center overflow-hidden"
                >
                    {/* Status Badge — top-right corner, matching home page style */}
                    {status && (
                        <div className="absolute top-4 right-4 z-10">
                            {status.toLowerCase() === "soft open" || status.toLowerCase() === "open" ? (
                                <span className="inline-flex items-center rounded-full bg-[#03B1F7] px-4 py-1.5 text-xs font-semibold tracking-wide text-white lowercase">
                                    {status}
                                </span>
                            ) : (
                                <span className="inline-flex items-center rounded-full bg-black/40 backdrop-blur-md px-4 py-1.5 text-xs font-semibold tracking-wide text-white border border-white/20 lowercase">
                                    {status}
                                </span>
                            )}
                        </div>
                    )}

                    {/* Logo + Name */}
                    <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-8">
                        {logoUrl && (
                            <img
                                src={logoUrl}
                                alt={`${name} Logo`}
                                width={275}
                                height={193}
                                decoding="async"
                                className="h-20 w-auto sm:h-28 lg:h-32"
                            />
                        )}
                        <h1 className="font-sora text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl sm:text-left">
                            {name}
                        </h1>
                    </div>

                    {/* Tagline */}
                    <p
                        className="mx-auto mt-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-caveat leading-tight"
                        style={{ color: "#03B1F7", textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}
                    >
                        {tagline}
                    </p>

                    {/* Primary Explore CTA — guides visitors to scroll through location details */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button
                            type="button"
                            size="lg"
                            onClick={scrollToOverview}
                            className={`gap-2 font-semibold text-base text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 h-14 ${
                                isWaitlist
                                    ? "w-full sm:w-auto sm:min-w-[220px] px-8"
                                    : "w-auto min-w-[176px] px-10"
                            }`}
                            style={{ backgroundColor: isWaitlist ? "#03B1F7" : "#E53652" }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLButtonElement).style.backgroundColor = isWaitlist ? "#0296D1" : "#C82D45";
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLButtonElement).style.backgroundColor = isWaitlist ? "#03B1F7" : "#E53652";
                            }}
                        >
                            {isWaitlist ? "Explore the Vision" : "Explore"}
                            <ArrowDown className="h-5 w-5" />
                        </Button>

                        {isWaitlist && (
                            <Button
                                type="button"
                                size="lg"
                                onClick={handleWaitlistClick}
                                className="gap-2 font-semibold text-base rounded-full bg-white text-[#333F50] border border-white/60 hover:bg-gray-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 w-full sm:w-auto sm:min-w-[210px] px-7 h-14"
                            >
                                {cta}
                            </Button>
                        )}
                    </div>

                    {/* Subtle Investor Inquiry link for upcoming locations */}
                    {!hideStatus && (
                        <div className="mt-5">
                            <Link
                                href="/contact?subject=Investor+Inquiry"
                                onClick={() => trackEvent("investor_inquiry_click", { location: name, source: "location_hero" })}
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-white/85 hover:text-white underline underline-offset-4 transition-colors"
                            >
                                <Handshake className="h-4 w-4" />
                                Investor Inquiry
                            </Link>
                        </div>
                    )}

                    <WaitlistModal
                        isOpen={isWaitlistOpen}
                        onClose={() => setIsWaitlistOpen(false)}
                        locationName={name}
                    />
                </motion.div>
            </div>

            {/* Clickable scroll cue */}
            <motion.button
                type="button"
                onClick={scrollToOverview}
                aria-label={`Scroll down to explore ${name}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center p-2 text-white/85 hover:text-white transition-colors cursor-pointer"
            >
                <motion.span
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ChevronDown className="h-9 w-9 drop-shadow" strokeWidth={2.25} />
                </motion.span>
            </motion.button>
        </section>
    );
}
