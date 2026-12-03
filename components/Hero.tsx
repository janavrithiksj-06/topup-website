
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa6";

const STORE_LINKS = [
  {
    name: "App Store",
    eyebrow: "Download on the",
    href: "https://apps.apple.com/in/app/topup-charging/id6829631875?ct=website_hero",
    Icon: FaApple,
    label: "Download Topup on the App Store",
  },
  {
    name: "Google Play",
    eyebrow: "Get it on",
    href: "https://play.google.com/store/apps/details?id=com.topupcharging.ev&referrer=utm_source%3Dwebsite%26utm_medium%3Dhero",
    Icon: FaGooglePlay,
    label: "Get Topup on Google Play",
  },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay: number, y = 20) =>
    shouldReduceMotion
      ? {
          initial: { opacity: 1, y: 0 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.9,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="home"
      data-navbar-theme="dark"
      aria-label="Topup EV charging network"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#080808] text-white md:min-h-screen"
    >
      {/* BACKGROUND */}

      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#080808]" />

        {/* Mobile background */}
        <Image
          src="/images/mobile-hero.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:hidden"
        />

        {/* Desktop video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/mobile-hero.png"
          aria-hidden="true"
          className="absolute inset-0 hidden h-full w-full object-cover md:block"
        >
          <source
            src="/videos/hero-desktop.mp4"
            type="video/mp4"
          />
        </video>

        {/* Overall dark treatment */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Mobile readability gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-[#080808]/90 md:hidden"
        />

        {/* Desktop readability gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-gradient-to-r from-black/75 via-black/30 to-transparent md:block"
        />

        {/* Bottom transition */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080808]/80 to-transparent"
        />
      </div>

      {/* HERO CONTENT */}

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1600px] items-center px-5 pb-32 pt-28 sm:px-7 md:min-h-screen md:px-10 md:pb-24 md:pt-28 lg:px-14">

        <div className="w-full">

          {/* EYEBROW */}

          <motion.div
            {...reveal(0.1, 12)}
            className="mb-6 flex items-center gap-3 md:mb-7 md:gap-4"
          >
            <span className="h-px w-8 bg-[#FF8000] md:w-10" />

            <span className="text-[9px] font-medium uppercase tracking-[0.28em] text-white/70 md:text-[11px] md:tracking-[0.32em]">
              Built for the road ahead
            </span>
          </motion.div>

          {/* HEADLINE */}

          <motion.h1
            {...reveal(0.18, 30)}
            className="max-w-[980px] text-[clamp(3.5rem,13vw,5.5rem)] font-medium leading-[0.88] tracking-[-0.075em] text-white md:text-[clamp(4rem,9.5vw,9.5rem)] md:leading-[0.82]"
          >
            <span className="block">Charge fast.</span>
            <span className="block">Drive further.</span>

            <span className="sr-only">
              Topup EV charging network with chargers across India
            </span>
          </motion.h1>

          {/* DESCRIPTION */}

          <motion.p
            {...reveal(0.3, 18)}
            className="mt-6 max-w-[360px] text-[13px] leading-[1.8] text-white/70 sm:text-[14px] md:mt-9 md:max-w-[520px] md:text-[17px] md:leading-8"
          >
            A reliable electric vehicle charging network built for electric
            mobility across India.
          </motion.p>

          {/* ACTIONS */}

          <motion.div
            {...reveal(0.4, 16)}
            className="mt-8 flex flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:gap-8 md:mt-10"
          >
            {/* Primary CTA */}

            <Link
              href="/network"
              aria-label="Find Topup charging stations"
              className="group inline-flex w-full items-center justify-between bg-white px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-black transition-all duration-300 hover:bg-[#FF8000] sm:w-auto md:gap-7 md:px-7"
            >
              Find a Charger

              <ArrowRight
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            {/* Secondary CTA */}

            <Link
              href="/partner"
              aria-label="Partner with Topup"
              className="group inline-flex items-center justify-between border-b border-white/35 pb-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white/85 transition-all duration-300 hover:border-white hover:text-white sm:justify-start sm:gap-3 md:text-[11px]"
            >
              Partner With Us

              <ArrowRight
                size={14}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* APP DOWNLOADS */}

          <motion.div
            {...reveal(0.5, 12)}
            className="mt-9 flex flex-col gap-3 md:mt-8"
          >
            <p className="text-[9px] uppercase tracking-[0.25em] text-white/45 md:text-[10px] md:tracking-[0.28em]">
              Download the Topup app
            </p>

            <div className="grid max-w-[370px] grid-cols-2 gap-2.5 sm:flex sm:max-w-none sm:gap-3">

              {STORE_LINKS.map(
                ({ name, eyebrow, href, Icon, label }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="
                      group flex min-w-0 items-center gap-2
                      border border-white/20 bg-white/5
                      px-3 py-3 backdrop-blur-sm
                      transition-colors duration-300
                      hover:border-[#FF8000] hover:bg-white/10
                      focus-visible:outline focus-visible:outline-2
                      focus-visible:outline-offset-2 focus-visible:outline-[#FF8000]
                      sm:gap-3 sm:px-4 sm:py-2.5
                    "
                  >
                    <Icon
                      aria-hidden="true"
                      size={19}
                      className="shrink-0 text-white sm:size-5"
                    />

                    <span className="flex min-w-0 flex-col text-left leading-none">
                      <span className="truncate text-[7px] uppercase tracking-[0.12em] text-white/50 sm:text-[8px] sm:tracking-[0.2em]">
                        {eyebrow}
                      </span>

                      <span className="mt-1.5 truncate text-[11px] font-medium text-white sm:text-[13px]">
                        {name}
                      </span>
                    </span>
                  </a>
                )
              )}

            </div>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM INFORMATION BAR */}

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1,
          delay: shouldReduceMotion ? 0 : 0.8,
        }}
        className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10"
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 sm:px-7 md:px-10 md:py-5 lg:px-14">

          <div className="flex items-center gap-5 sm:gap-7">

            <div>
              <p className="text-[7px] uppercase tracking-[0.25em] text-white/35 md:text-[8px] md:tracking-[0.28em]">
                Launching
              </p>

              <p className="mt-1 text-[11px] text-white/70 md:text-xs">
                2026
              </p>
            </div>

            <span className="h-5 w-px bg-white/15 md:h-6" />

            <div>
              <p className="text-[7px] uppercase tracking-[0.25em] text-white/35 md:text-[8px] md:tracking-[0.28em]">
                Starting in
              </p>

              <p className="mt-1 text-[11px] text-white/70 md:text-xs">
                Tamil Nadu · Karnataka
              </p>
            </div>

          </div>
        </div>
      </motion.div>

      {/* DESKTOP SIDE INDICATOR */}

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.8,
          delay: shouldReduceMotion ? 0 : 1,
        }}
        aria-hidden="true"
        className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex xl:right-10"
      >
        <span className="text-[9px] tracking-[0.2em] text-white/45">
          01
        </span>

        <span className="h-14 w-px bg-white/20" />

        <span className="[writing-mode:vertical-rl] text-[8px] uppercase tracking-[0.3em] text-white/25">
          Explore
        </span>
      </motion.div>
    </section>
  );
}
