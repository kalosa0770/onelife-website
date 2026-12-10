"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroInstitutional } from "@/components/HeroInstitutional";
import { WhoWeAre } from "@/components/WhoWeAre";
import { Capabilities } from "@/components/Capabilities";
import { Leadership } from "@/components/Leadership";
import { ContactModal } from "@/components/site/ContactModal";
import { Platforms } from "@/components/site/Platforms";
import { FeaturedCards } from "@/components/FeaturedCards";
import { TrackRecord } from "@/components/TrackRecord";
import { Partners } from "@/components/site/Partners";
import {
  HOME_CONTENT,
  INSTITUTIONAL_HERO_CONTENT,
  SITE_SETTINGS,
  TRACK_RECORD_CONTENT,
} from "@/lib/site/content-data";

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);

  const featured =
    HOME_CONTENT.staff.find((s) => s.isFeatured === "true") ?? HOME_CONTENT.staff[0];
  const leaderFirstName = featured?.name.split(" ")[0];

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#contact") {
        setContactOpen(true);
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest('a[href$="#contact"]');
      if (link) {
        e.preventDefault();
        setContactOpen(true);
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    document.addEventListener("click", handleAnchorClick);

    return () => {
      window.removeEventListener("hashchange", syncHash);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  return (

     <>
     <Navbar />
      <main className="min-h-screen overflow-x-clip bg-warm-white text-charcoal">
        {/* Pinned hero: stays put while the content below scrolls over it */}
        <div className="sticky top-0 z-0">
          <HeroInstitutional {...INSTITUTIONAL_HERO_CONTENT} />
        </div>

        {/* Cover layer */}
        <div className="relative z-10 bg-warm-white shadow-[0_-24px_48px_-16px_rgba(0,0,0,0.3)]">
          <Partners />
          <WhoWeAre content={HOME_CONTENT.whoWeAre} />
          <Capabilities intro={HOME_CONTENT.capabilitiesIntro} cards={HOME_CONTENT.capabilityCards} />
          <Platforms />
          <FeaturedCards featureCards={HOME_CONTENT.featureCards} />
          {/* <TrackRecord content={TRACK_RECORD_CONTENT.intro} stats={TRACK_RECORD_CONTENT.stats} /> */}
          <Leadership
            intro={HOME_CONTENT.leadershipIntro}
            staff={HOME_CONTENT.staff}
            onOpenContact={() => setContactOpen(true)}
          />
        </div>

        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
          settings={SITE_SETTINGS}
          formId="contact"
          accent="#ED1C24"
          eyebrow="Contact"
          title="Let’s talk"
          intro="Use the form or contact us directly."
          recipientName={leaderFirstName}
        />
      </main>
      <Footer />
    </>
  );
}