import Image from "next/image";
import Link from "next/link";
import { FaApple, FaGooglePlay } from "react-icons/fa6";

const STORE_LINKS = [
  {
    name: "App Store",
    eyebrow: "Download on the",
    href: "https://apps.apple.com/in/app/topup-charging/id6829631875?ct=website_footer",
    Icon: FaApple,
    label: "Download Topup on the App Store (opens in a new tab)",
  },
  {
    name: "Google Play",
    eyebrow: "Get it on",
    href: "https://play.google.com/store/apps/details?id=com.topupcharging.ev&referrer=utm_source%3Dwebsite%26utm_medium%3Dfooter",
    Icon: FaGooglePlay,
    label: "Get Topup on Google Play (opens in a new tab)",
  },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-8 py-16">
        {/* Main Card */}
        <div className="rounded-[40px] bg-white p-8 md:p-12">
          <div className="flex flex-col gap-12">
            {/* Top */}
            <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <Image
                  src="/images/logo3.png"
                  alt="TopUp"
                  width={180}
                  height={60}
                  priority
                  className="h-16 w-auto"
                />

                <h2 className="mt-8 text-4xl font-semibold leading-tight text-[#111111] md:text-5xl">
                  Powering the Future of Mobility.
                </h2>
              </div>

              <nav className="flex flex-wrap gap-x-8 gap-y-4 text-[15px] font-medium text-[#6B7280]">
                <Link href="/network" className="transition hover:text-[#111111]">
                  Network
                </Link>
                <Link href="/partner" className="transition hover:text-[#111111]">
                  Partner
                </Link>
                <Link href="/about" className="transition hover:text-[#111111]">
                  About
                </Link>
                <Link href="/contact" className="transition hover:text-[#111111]">
                  Contact
                </Link>
              </nav>
            </div>

            {/* Support */}
            <div className="border-t border-[#E5E7EB] pt-8">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {/* Email */}
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#9CA3AF]">
                    Support Email
                  </p>

                  <a
                    href="mailto:hello@topupchargers.com"
                    className="mt-3 block text-[15px] font-medium text-[#111111] transition hover:text-[#FF8000]"
                  >
                    hello@topupchargers.com
                  </a>
                </div>

                {/* Phone */}
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#9CA3AF]">
                    Support Phone
                  </p>

                  <a
                    href="tel:+919080299599"
                    className="mt-3 block text-[15px] font-medium text-[#111111] transition hover:text-[#FF8000]"
                  >
                    +91 90802 99599
                  </a>
                </div>

                {/* Availability */}
                <div>
                  <p className="mt-3 text-[15px] font-medium text-[#111111]">
                    We&apos;re here to help.
                  </p>
                </div>

                {/* App download */}
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#9CA3AF]">
                    Get the app
                  </p>

                  <div className="mt-3 flex flex-wrap gap-3 lg:flex-col lg:items-start">
                    {STORE_LINKS.map(({ name, eyebrow, href, Icon, label }) => (
                      <a
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                       className="
  group inline-flex items-center gap-3
  rounded-md border border-[#222222]
  bg-[#111111] px-4 py-3
  transition-all duration-300
  hover:-translate-y-0.5
  hover:border-[#F4511E]
  hover:bg-[#F4511E]
  focus-visible:outline
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-[#F4511E]
"
                      >
                        <Icon aria-hidden="true" size={20} className="text-white" />
                        <span className="flex flex-col text-left leading-none">
                          <span className="text-[8px] uppercase tracking-[0.2em] text-white/60">
                            {eyebrow}
                          </span>
                          <span className="mt-1 text-[13px] font-medium text-white">
                            {name}
                          </span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-white/50">
              © 2026 TopUp. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/50">
              <Link
                href="/privacy-policy"
                className="transition hover:text-[#FF8000]"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms-and-conditions"
                className="transition hover:text-[#FF8000]"
              >
                Terms &amp; Conditions
              </Link>

              <Link href="/faq" className="transition hover:text-[#FF8000]">
                FAQ
              </Link>
            </div>

            <p className="text-sm uppercase tracking-[0.25em] text-white/40">
              Designed and engineered in India 🇮🇳
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}