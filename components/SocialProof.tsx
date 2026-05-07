import React from "react";
import type { Audience } from "../data/audiences";

const logos = ["ACME", "Globex", "Initech", "Umbrella", "Soylent", "Vandelay"];

export function SocialProof({ audience }: { audience: Audience }) {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-32 py-[96px]">
        <p className="text-center text-[14px] font-semibold uppercase tracking-[0.7px] text-[#90A1B9] mb-10">
          Trusted by training teams worldwide
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-x-6 gap-y-4 items-center mb-16 opacity-50">
          {logos.map((l) => (
            <div
              key={l}
              className="text-center text-[16px] font-bold tracking-[2px] text-[#90A1B9] select-none"
            >
              {l}
            </div>
          ))}
        </div>

        <div
          className="max-w-[860px] mx-auto rounded-[24px] p-10 lg:p-14 border border-[#DFE5EE]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 0%, rgba(25,162,168,0.08) 0%, rgba(255,255,255,0) 60%), linear-gradient(180deg, #FAFCFD 0%, #FFFFFF 100%)",
          }}
        >
          <svg
            className="w-12 h-12 text-[#19A2A8] mb-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M9.5 4C5.4 4 2 7.4 2 11.5V20h7.5v-7.5H5c0-2.5 2-4.5 4.5-4.5V4zm12 0C17.4 4 14 7.4 14 11.5V20h7.5v-7.5H17c0-2.5 2-4.5 4.5-4.5V4z" />
          </svg>
          <p className="text-[#252A3C] text-[20px] lg:text-[24px] font-medium leading-[1.4] tracking-[0.18px]">
            “{audience.socialProofQuote}”
          </p>
          <div className="mt-8 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#19A2A8] to-[#0D6B70]" />
            <div>
              <div className="text-[14px] font-semibold text-[#252A3C]">
                {audience.socialProofAuthor}
              </div>
              <div className="text-[12px] text-[#8189A2]">{audience.socialProofTitle}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
