import React from "react";
import type { Audience } from "../data/audiences";

const cardThemes = [
  { tagBg: "bg-[#EDF8F9]", tagText: "text-[#19A2A8]", border: "border-[#DFE5EE]" },
  { tagBg: "bg-[#FFF4E5]", tagText: "text-[#B45309]", border: "border-[#DFE5EE]" },
  { tagBg: "bg-[#F4EAFF]", tagText: "text-[#7C3AED]", border: "border-[#DFE5EE]" },
];

export function UseCases({ audience }: { audience: Audience }) {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-32 py-[96px]">
        <div className="flex flex-col items-center gap-14">
          <div className="flex flex-col items-center gap-4 text-center max-w-[760px]">
            <p className="text-[14px] font-semibold uppercase tracking-[0.7px] text-[#19A2A8]">
              Use cases
            </p>
            <h2 className="text-[#252A3C] text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.1] tracking-[0.432px] font-semibold">
              {audience.useCaseHeading}
            </h2>
            <p className="text-[#5D5F61] text-[18px] lg:text-[20px] leading-[1.4] tracking-[0.18px]">
              {audience.useCaseSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
            {audience.useCases.map((uc, i) => {
              const theme = cardThemes[i % cardThemes.length];
              return (
                <div
                  key={i}
                  className={`rounded-[16px] bg-white border ${theme.border} p-7 hover:border-[#19A2A8] hover:shadow-lg transition`}
                >
                  <span
                    className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-[1.5px] uppercase ${theme.tagBg} ${theme.tagText}`}
                  >
                    Scenario {i + 1}
                  </span>
                  <h3 className="mt-5 text-[20px] font-semibold text-[#252A3C] leading-[1.3]">
                    {uc.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-[#5D5F61] leading-[1.5]">
                    {uc.description}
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
