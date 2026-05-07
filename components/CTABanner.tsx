import React from "react";
import type { Audience } from "../data/audiences";

export function CTABanner({ audience }: { audience: Audience }) {
  return (
    <section className="relative overflow-hidden">
      <div
        className="relative px-6 lg:px-32 py-[100px] lg:py-[148px]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 75% 30%, rgba(25,162,168,0.10) 0%, rgba(0,0,0,0) 55%), radial-gradient(ellipse at 45% 50%, rgba(25,162,168,0.18) 0%, rgba(0,0,0,0) 60%), linear-gradient(90deg, rgb(10,20,21) 0%, rgb(10,20,21) 100%)",
        }}
      >
        <GridOverlay />
        <div className="relative max-w-[896px] mx-auto flex flex-col items-center gap-10 text-center">
          <h2 className="text-white text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.1] tracking-[0.432px]">
            <span className="block font-normal">{audience.finalCtaHeadingLead}</span>
            <span className="block font-medium">
              {audience.finalCtaHeadingHighlight}
            </span>
            <span className="block font-normal">{audience.finalCtaHeadingTail}</span>
          </h2>
          <p className="text-[#C4C4C4] text-[18px] lg:text-[20px] leading-[1.4] tracking-[0.18px] max-w-[522px]">
            {audience.finalCtaSub}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href={audience.primaryCta.href}
              className="inline-flex items-center justify-center bg-[#19A2A8] text-white rounded-[8px] h-[60px] px-[23px] text-[20px] font-medium tracking-[0.18px] hover:bg-[#148a8f] transition"
              style={{
                boxShadow:
                  "0 20px 12.5px rgba(25,162,168,0.25), 0 8px 5px rgba(25,162,168,0.25)",
              }}
            >
              {audience.primaryCta.label}
            </a>
            <a
              href={audience.secondaryCta.href}
              className="inline-flex items-center justify-center bg-transparent border-2 border-white/20 text-white rounded-[8px] h-[60px] px-[23px] text-[20px] font-medium tracking-[0.18px] hover:bg-white/10 hover:border-white/40 transition"
            >
              {audience.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function GridOverlay() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none opacity-30"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(25,162,168,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(25,162,168,0.10) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    />
  );
}
