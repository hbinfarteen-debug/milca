import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { Starburst } from "@/components/art/decor";
import { MilcaLogo } from "@/components/brand/milca-logo";
import { ProductMedia } from "@/components/commerce/product-media";
import { Countdown } from "@/components/marketing/countdown";

/* ---------------------------------------------------------------------------
 * Edit these values to relaunch the page for a different drop.
 * ------------------------------------------------------------------------- */
const DROP_LABEL = "Drop 1";
const DROP_CITY = "Bulawayo";
const DROP_LAUNCH = "2026-12-11T18:00:00+02:00";
const INSTAGRAM_URL = "https://instagram.com/milca.zw";

/** VIP access is handled on WhatsApp, not email. */
const VIP_WHATSAPP_DISPLAY = "0775 939 688";
const VIP_WHATSAPP_URL = `https://wa.me/263775939688?text=${encodeURIComponent(
  `Hi MILCA! Please add me to the ${DROP_LABEL} VIP list so I get early access.`,
)}`;

/**
 * Looping sneak-peek clip. Drop the file at `public/coming-soon/sneak-peek.mp4`
 * and it replaces the placeholder box automatically — no code change needed.
 * Keep it around 10s, muted, H.264, under ~5 MB so the poster stays quick.
 */
const SNEAK_PEEK_VIDEO = "/coming-soon/sneak-peek.mp4";
const SNEAK_PEEK_POSTER = "/coming-soon/sneak-peek-poster.jpg";

function sneakPeekExists() {
  return existsSync(path.join(process.cwd(), "public", SNEAK_PEEK_VIDEO));
}

function sneakPeekPosterExists() {
  return existsSync(path.join(process.cwd(), "public", SNEAK_PEEK_POSTER));
}

export const metadata: Metadata = {
  title: "Coming Soon",
  description:
    "Something fresh is cooking at MILCA. New all-over vests, heavyweight hoodies and limited Zimbabwe prints — get first dibs before the public link goes live.",
  robots: { index: false, follow: false },
};

export default function ComingSoonPage() {
  const hasVideo = sneakPeekExists();
  const hasPoster = sneakPeekPosterExists();

  return (
    <div id="home" className="flex min-h-screen flex-col bg-cream">
      {/* Announcement strip */}
      <div className="border-b-2 border-outline bg-ink-black px-4 py-2 text-on-ink-black sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center font-label text-label-sm uppercase tracking-wider sm:justify-between">
          <span className="text-sunshine-yellow">★ {DROP_LABEL} loading</span>
          <span className="hidden sm:inline">Made in {DROP_CITY}, Zimbabwe</span>
          <span className="hidden text-coral md:inline">
            Made with Love — something fresh is cooking
          </span>
          <span className="text-sky-blue">milca.co.zw</span>
        </div>
      </div>

      {/* Minimal poster header */}
      <header className="border-b-2 border-outline bg-cream px-4 sm:px-6 lg:px-12">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 lg:h-20">
          <MilcaLogo className="shrink-0" />

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden rotate-[-2deg] rounded-full border-2 border-outline bg-sunshine-yellow px-4 py-1.5 font-label text-label-sm uppercase text-on-sunshine-yellow shadow-sticker-sm sm:inline-block">
              Made in Zim
            </span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-full border-2 border-outline bg-surface-card px-4 font-label text-label-lg text-on-surface-card shadow-sticker-sm transition-colors hover:bg-sky-blue sm:px-5"
            >
              @milca.zw
            </a>
          </div>
        </div>
      </header>

      {/* Poster body */}
      <section className="flex flex-1 items-center px-4 py-10 sm:px-6 sm:py-14 lg:px-12">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:gap-y-6">
          {/* Headline block */}
          <div className="order-1 flex flex-col gap-6 lg:order-none lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="inline-block rotate-[-6deg] font-script text-script-lg-mobile text-coral-deep sm:text-script-lg">
                Wait for it...
              </span>
              <span className="inline-block rotate-2 rounded-full border-2 border-outline bg-coral px-4 py-1 font-label text-label-sm uppercase text-on-coral shadow-sticker-sm">
                {DROP_LABEL} · {DROP_CITY}
              </span>
            </div>

            <h1 className="text-balance font-headline text-display-xl-mobile uppercase sm:text-display-lg xl:text-display-xl">
              Something fresh
              <br />
              <span className="relative inline-block">
                is cooking
                <svg
                  className="absolute -bottom-2 left-0 h-4 w-full text-sunshine-yellow"
                  viewBox="0 0 320 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 11C80 3 210 2 316 10"
                    stroke="currentColor"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="max-w-prose text-pretty text-body-lg text-on-surface-muted">
              Fresh all-over vests (anime graphics, Zimbabwe heritage prints) plus heavyweight
              Highveld hoodies and jackets are almost out of the studio. Message us for early
              access before the public link goes live.
            </p>
          </div>

          {/* Teaser card */}
          <div className="order-2 lg:order-none lg:col-span-5 lg:row-span-2">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[300px] sm:max-w-[360px] lg:aspect-[3/4] lg:max-w-[420px]">
              <svg
                className="absolute inset-0 h-full w-full text-sky-blue"
                viewBox="0 0 400 480"
                fill="currentColor"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M352 128C392 195 388 308 332 380C276 452 168 476 92 432C16 388 -24 276 16 176C56 76 176 -12 264 16C312 31 328 86 352 128Z"
                  stroke="#111111"
                  strokeWidth="4"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              <div className="relative z-10 flex h-full w-full items-center justify-center">
                {hasVideo ? (
                  <div className="relative h-[80%] w-[80%] overflow-hidden rounded-xl border-2 border-outline bg-ink-black shadow-sticker-lg">
                    <video
                      className="h-full w-full object-cover object-top"
                      src={SNEAK_PEEK_VIDEO}
                      poster={hasPoster ? SNEAK_PEEK_POSTER : undefined}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={`${DROP_LABEL} sneak peek`}
                    />
                  </div>
                ) : (
                  <ProductMedia
                    aspect="auto"
                    variant="yellow"
                    title={`${DROP_LABEL} sneak peek`}
                    caption={DROP_LABEL}
                    className="h-[80%] w-[80%] rounded-xl shadow-sticker-lg"
                  />
                )}
              </div>

              <span className="absolute -bottom-3 left-2 z-20 inline-block rotate-[-6deg] rounded-full border-2 border-outline bg-sunshine-yellow px-5 py-2 font-headline text-headline-md uppercase text-on-sunshine-yellow shadow-sticker-sm sm:left-0">
                Sneak Peek
              </span>

              <Starburst className="absolute -right-2 -top-4 z-20 h-14 w-14 text-coral sm:h-16 sm:w-16" />
            </div>
          </div>

          {/* Countdown + VIP list */}
          <div className="order-3 flex flex-col gap-6 lg:order-none lg:col-span-7">
            <Countdown target={DROP_LAUNCH} />

            <div className="flex max-w-xl flex-col gap-2">
              <a
                href={VIP_WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] w-full items-center justify-between gap-3 rounded-full border-2 border-outline bg-ink-black py-2 pl-6 pr-2 text-on-ink-black shadow-sticker-coral transition-transform hover:-translate-y-0.5 sm:w-auto sm:min-w-[280px]"
              >
                <span className="font-label text-label-lg">Message us for early access</span>
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-coral text-on-coral"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </span>
              </a>
              <p className="text-body-md text-on-surface-muted">
                WhatsApp {VIP_WHATSAPP_DISPLAY} — we&apos;ll send the secret password 2 hours
                before launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Poster footer */}
      <footer className="border-t-2 border-outline bg-ink-black px-4 py-5 text-on-ink-black sm:px-6 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-body-md">
          <span className="text-cream/75">© 2026 MILCA · {DROP_CITY}, Zimbabwe</span>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="font-script text-script-md text-coral">Made with Love</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
