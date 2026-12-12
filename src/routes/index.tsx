import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import logo from "@/assets/aquatown_logo.png";
import { Chapter03Countdown } from "@/components/chapter-03-countdown";
import { ContactModal } from "@/components/contact-modal";
import { JourneyTimeline } from "@/components/journey-timeline";
import { ScrollJourney } from "@/components/scroll-journey";
import { SectionBadge } from "@/components/section-badge";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import {
  OG_IMAGE_URL,
  PARK_LOCATION,
  SEO_JSON_LD,
  SEO_META,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SEO_META.title },
      { name: "description", content: SEO_META.description },
      { name: "keywords", content: SEO_META.keywords },
      {
        name: "robots",
        content:
          "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        name: "googlebot",
        content:
          "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        name: "bingbot",
        content:
          "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "language", content: "English" },
      { name: "revisit-after", content: "7 days" },
      { name: "distribution", content: "global" },
      { name: "rating", content: "general" },
      { name: "coverage", content: "Gujarat, India" },
      {
        name: "category",
        content: "Entertainment, Water Park, Family Adventure, Tourism",
      },
      { name: "classification", content: "Inflatable Water Adventure Park" },
      { name: "geo.region", content: "IN-GJ" },
      { name: "geo.placename", content: "Karan Nagar, Kadi–Kalol, Gujarat" },
      {
        name: "geo.position",
        content: `${PARK_LOCATION.latitude};${PARK_LOCATION.longitude}`,
      },
      {
        name: "ICBM",
        content: `${PARK_LOCATION.latitude}, ${PARK_LOCATION.longitude}`,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_IN" },
      { property: "og:title", content: SEO_META.title },
      { property: "og:description", content: SEO_META.description },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:secure_url", content: OG_IMAGE_URL },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: SEO_META.ogImageAlt },
      {
        property: "place:location:latitude",
        content: String(PARK_LOCATION.latitude),
      },
      {
        property: "place:location:longitude",
        content: String(PARK_LOCATION.longitude),
      },
      {
        property: "business:contact_data:street_address",
        content: PARK_LOCATION.streetAddress,
      },
      {
        property: "business:contact_data:locality",
        content: PARK_LOCATION.locality,
      },
      {
        property: "business:contact_data:region",
        content: PARK_LOCATION.region,
      },
      {
        property: "business:contact_data:postal_code",
        content: PARK_LOCATION.postalCode,
      },
      { property: "business:contact_data:country_name", content: "India" },
      { property: "business:contact_data:email", content: PARK_LOCATION.email },
      {
        property: "business:contact_data:phone_number",
        content: PARK_LOCATION.telephone,
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: SEO_META.twitterHandle },
      { name: "twitter:creator", content: SEO_META.twitterHandle },
      { name: "twitter:title", content: SEO_META.title },
      { name: "twitter:description", content: SEO_META.description },
      { name: "twitter:image", content: OG_IMAGE_URL },
      { name: "twitter:image:alt", content: SEO_META.ogImageAlt },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "en-in", href: `${SITE_URL}/` },
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
      { rel: "image_src", href: OG_IMAGE_URL },
    ],
    headScripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(SEO_JSON_LD),
      },
    ],
  }),
  component: Index,
});

function HomePage() {
  const lenis = useLenis();
  const [modalOpen, setModalOpen] = useState(false);

  const handleEarlyAccessClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    if (lenis) {
      event.preventDefault();
      lenis.scrollTo("#notify", { offset: -40 });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-border/60 bg-white/95 shadow-xs backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <a
            href="#"
            aria-label="Aqua Town home"
            className="inline-flex items-center"
          >
            <img
              src={logo}
              alt="Aqua Town — India's First Inflatable Water Park"
              width={125}
              height={40}
              decoding="async"
              className="h-9 w-auto md:h-10"
            />
          </a>
          <a
            href="#notify"
            onClick={handleEarlyAccessClick}
            className="rounded-full bg-gradient-to-r from-aqua-500 to-ocean-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,163,204,0.28)] transition hover:-translate-y-0.5 hover:brightness-105"
          >
            Get early access
          </a>
        </div>
      </header>

      <main>
        <ScrollJourney />

        <JourneyTimeline />

        <Chapter03Countdown />

        <section
          id="notify"
          aria-labelledby="notify-heading"
          className="relative isolate overflow-hidden border-t border-border bg-[#f6fbfd] px-6 py-14 text-center md:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute top-24 -left-40 h-96 w-96 rounded-full bg-aqua-400/15 blur-3xl" />
            <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-ocean-400/15 blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,51,77,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(0,51,77,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
          </div>

          <div className="mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 flex justify-center"
            >
              <SectionBadge surface="light">Opening soon</SectionBadge>
            </motion.div>

            <motion.h2
              id="notify-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="font-display text-4xl text-ocean-950 md:text-6xl"
            >
              Be first in <span className="text-gradient">the water</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mx-auto mt-4 max-w-xl font-medium text-ocean-800/65"
            >
              Opening 15 March 2027 beside Narmada Canal, Gujarat. Leave your
              details and we&apos;ll tell you before anyone else.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="mt-6 flex justify-center"
            >
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="cursor-pointer rounded-full bg-gradient-to-r from-aqua-500 to-ocean-600 px-8 py-3.5 font-semibold text-white shadow-[0_14px_30px_rgba(0,163,204,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_35px_rgba(0,163,204,0.38)]"
              >
                Notify me 💧
              </button>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-[#f6fbfd] px-6 py-5 text-xs text-muted-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Aqua Town. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={PARK_LOCATION.telephoneHref}
              className="font-medium text-ocean-700 underline-offset-4 hover:underline"
            >
              {PARK_LOCATION.telephone}
            </a>
            <a
              href={`mailto:${PARK_LOCATION.email}`}
              className="font-medium text-ocean-700 underline-offset-4 hover:underline"
            >
              {PARK_LOCATION.email}
            </a>
          </div>
        </div>
      </footer>

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

function Index() {
  return (
    <SmoothScrollProvider>
      <HomePage />
    </SmoothScrollProvider>
  );
}
