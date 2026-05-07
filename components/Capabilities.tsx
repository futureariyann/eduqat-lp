import React from "react";
import type { Audience } from "../data/audiences";
import { capabilityIconMap } from "./icons";

export function Capabilities({ audience }: { audience: Audience }) {
  return (
    <section className="bg-[#F8F9FB]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-32 py-[96px]">
        <div className="flex flex-col items-center gap-14">
          <div className="flex flex-col items-center gap-4 text-center max-w-[720px]">
            <p className="text-[14px] font-semibold uppercase tracking-[0.7px] text-[#19A2A8]">
              Capabilities
            </p>
            <h2 className="text-[#252A3C] text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.1] tracking-[0.432px] font-semibold">
              {audience.capabilityHeading}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
            {audience.capabilities.map((cap, i) => {
              const Icon = capabilityIconMap[cap.iconKey];
              return (
                <div
                  key={i}
                  className="group rounded-[16px] bg-white border border-[#DFE5EE] p-7 hover:border-[#19A2A8] hover:shadow-lg transition"
                >
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-[12px] bg-[#EDF8F9] text-[#19A2A8] group-hover:bg-[#19A2A8] group-hover:text-white transition">
                    <Icon className="w-6 h-6" />
                  </span>
                  <h3 className="mt-5 text-[18px] font-semibold text-[#252A3C] leading-[1.3]">
                    {cap.name}
                  </h3>
                  <p className="mt-2 text-[15px] text-[#5D5F61] leading-[1.5]">
                    {cap.blurb}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
