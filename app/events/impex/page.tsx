import type { Metadata } from "next";
import { ButtonLink, Card, Section, SectionHeading } from "@/components/site/ui";
import { GREEN, facts, impexContact, otiLink } from "./data";
import { Mail, MapPin, Phone } from "lucide-react";
import { HeroSlideshow } from "./_sections/HeroSlideshow";
import { HowImpexOperates } from "./_sections/HowImpexOperates";
import { WhyPartnerWithImpex } from "./_sections/WhyPartnerWithImpex";
import { Explore } from "./_sections/Explore";
import { PartnershipsShowcase } from "./_sections/PartnershipsShowcase";
import { PartnershipOptionsCarousel } from "./_sections/PartnershipOptionsCarousel";
import { SectorLeadershipInsights } from "./_sections/SectorLeadershipInsights";
import { SixSectors } from "./_sections/SixSectors";
import { Register } from "./_sections/Register";
import { HowToJoinBanner } from "./_sections/HowToJoinBanner";
import { ImpexNavbar } from "./_sections/ImpexNavbar";
import { ImpexFooter } from "./_sections/ImpexFooter";

export const metadata: Metadata = {
  title: "IMPEX 2027 | Year-Round Business Platform & Deal Room | OneLife",
  description:
    "IMPEX 2027 is a year-round business platform and Q4 Lusaka deal-making gathering by OneLife Communications & Events—connecting African businesses with capital and markets across six corridors.",
};

export default function ImpexPage() {
  return (
    <>
      <ImpexNavbar />

      <HeroSlideshow />
      <HowImpexOperates />
      <SixSectors />
      <WhyPartnerWithImpex />
      <PartnershipOptionsCarousel />
      <SectorLeadershipInsights />
      <HowToJoinBanner />
      <ImpexFooter />
    </>
  );
}