import React from "react";
import type { Audience } from "../data/audiences";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { PainPoints } from "./PainPoints";
import { UseCases } from "./UseCases";
import { Capabilities } from "./Capabilities";
import { SocialProof } from "./SocialProof";
import { CTABanner } from "./CTABanner";

export function SolutionPage({ audience }: { audience: Audience }) {
  return (
    <>
      <Header activeSlug={audience.slug} />
      <main>
        <Hero audience={audience} />
        <PainPoints audience={audience} />
        <UseCases audience={audience} />
        <Capabilities audience={audience} />
        <SocialProof audience={audience} />
        <CTABanner audience={audience} />
      </main>
      <Footer />
    </>
  );
}
